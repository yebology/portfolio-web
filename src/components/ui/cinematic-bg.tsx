import React, {
  useRef,
  useMemo,
  useEffect,
  useState,
  useCallback,
  Component,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ══════════════════════════════════════════════════════════════════════════════
// TUNABLE CONSTANTS — owner can adjust these to tweak the visual
// ══════════════════════════════════════════════════════════════════════════════

/** Viewport width below which mobile optimizations activate */
export const MOBILE_BREAKPOINT = 768;

/** Max device pixel ratio caps */
const DESKTOP_DPR_CAP = 1.5;
const MOBILE_DPR_CAP = 1.0;

/** Nebula time multiplier — lower = slower drift (old: 1.0) */
const NEBULA_TIME_SCALE = 0.1;

/** Number of floating dust particles (desktop only, 0 on mobile) */
const DUST_PARTICLE_COUNT = 35;

/** Dust particle visual tuning */
const DUST_SIZE_MIN = 0.02;
const DUST_SIZE_MAX = 0.06;
const DUST_OPACITY_DARK = 0.12;
const DUST_OPACITY_LIGHT = 0.02;

/** Dust organic drift speed & amplitude (very slow) */
const DUST_DRIFT_SPEED_X = 0.02;
const DUST_DRIFT_SPEED_Y = 0.015;
const DUST_DRIFT_AMP_X = 0.008;
const DUST_DRIFT_AMP_Y = 0.006;

/** Dust spread volume (world units) */
const DUST_SPREAD_X = 14;
const DUST_SPREAD_Y = 12;
const DUST_SPREAD_Z = 4;

/** Canvas fade-in duration after first frame renders (ms) */
const FADE_IN_DURATION_MS = 800;

/** Section IDs — drives the scroll-based mood system */
const SECTION_IDS = [
  "home",
  "experience",
  "skills",
  "achievement",
  "certification",
] as const;

/**
 * Hero nebula intensity — separated so the owner can tweak the hero
 * independently of other sections. Lower = fainter glow.
 */
const HERO_NEBULA_INTENSITY = 0.4;

/**
 * Per-section nebula intensity — hero uses its own constant, dense content dimmer.
 * Order: [home, experience, skills, achievement, certification]
 * Values restored to rich atmospheric levels (motion calm-down kept).
 */
const SECTION_INTENSITIES = [HERO_NEBULA_INTENSITY, 0.3, 0.4, 0.45, 0.3] as const;

/** Noise octaves in the nebula shader (4 = rich detail, bounded) */
const NOISE_OCTAVES = 4;

// ══════════════════════════════════════════════════════════════════════════════
// SHADER SOURCE
// Nebula vertex: fullscreen clip-space quad (bypasses camera projection)
// Nebula fragment: domain-warped FBM noise with section colour interpolation
// Octave count: 4 in FBM + 3×FBM calls in domain warp = bounded cost
// ══════════════════════════════════════════════════════════════════════════════

const NEBULA_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const NEBULA_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2  uResolution;
uniform float uSectionProgress;
uniform float uIsDark;
uniform float uIntensity;

/* ── Simplex 2D noise (Ashima Arts) ── */
vec3 mod289v3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x)  { return mod289v3(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187, 0.366025403784439,
   -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289v2(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                            + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                           dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
  vec3 h  = abs(x_) - 0.5;
  vec3 ox = floor(x_ + 0.5);
  vec3 a0 = x_ - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x  + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

/* ── FBM — ${NOISE_OCTAVES} octaves ── */
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < ${NOISE_OCTAVES}; i++) {
    v += a * snoise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

/* ── Domain-warped FBM for liquid-light look ── */
float warpedNoise(vec2 p, float t) {
  vec2 q = vec2(fbm(p), fbm(p + vec2(5.2, 1.3)));
  vec2 r = vec2(
    fbm(p + 4.0 * q + vec2(1.7, 9.2) + 0.15 * t),
    fbm(p + 4.0 * q + vec2(8.3, 2.8) + 0.126 * t)
  );
  return fbm(p + 4.0 * r);
}

/* ── Section colour palette — rich violet/indigo/fuchsia per section ── */
/*
  home:          violet         rgb(139,92,246)  → (0.545,0.361,0.965)
  experience:    indigo         rgb(99,102,241)  → (0.388,0.400,0.945)
  skills:        purple         rgb(124,58,237)  → (0.486,0.227,0.929)
  achievement:   fuchsia        rgb(192,38,211)  → (0.753,0.149,0.827)
  certification: blue-violet    rgb(79,70,229)   → (0.310,0.275,0.898)
*/
vec3 getPrimary(float t) {
  vec3 c0 = vec3(0.545, 0.361, 0.965);  /* violet */
  vec3 c1 = vec3(0.388, 0.400, 0.945);  /* indigo */
  vec3 c2 = vec3(0.486, 0.227, 0.929);  /* purple */
  vec3 c3 = vec3(0.753, 0.149, 0.827);  /* fuchsia */
  vec3 c4 = vec3(0.310, 0.275, 0.898);  /* blue-violet */
  t = clamp(t, 0.0, 4.0);
  vec3 col = mix(c0, c1, clamp(t, 0.0, 1.0));
  col = mix(col, c2, clamp(t - 1.0, 0.0, 1.0));
  col = mix(col, c3, clamp(t - 2.0, 0.0, 1.0));
  col = mix(col, c4, clamp(t - 3.0, 0.0, 1.0));
  return col;
}

vec3 getAccent(float t) {
  vec3 c0 = vec3(0.655, 0.545, 0.980);  /* lighter violet */
  vec3 c1 = vec3(0.506, 0.549, 0.969);  /* lighter indigo */
  vec3 c2 = vec3(0.576, 0.200, 0.918);  /* lighter purple */
  vec3 c3 = vec3(0.851, 0.275, 0.937);  /* lighter fuchsia */
  vec3 c4 = vec3(0.388, 0.400, 0.945);  /* lighter blue-violet */
  t = clamp(t, 0.0, 4.0);
  vec3 col = mix(c0, c1, clamp(t, 0.0, 1.0));
  col = mix(col, c2, clamp(t - 1.0, 0.0, 1.0));
  col = mix(col, c3, clamp(t - 2.0, 0.0, 1.0));
  col = mix(col, c4, clamp(t - 3.0, 0.0, 1.0));
  return col;
}

/* ── Main ── */
void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  vec2 st = (uv - 0.5) * vec2(aspect, 1.0);

  /* Scale only — no scroll-travel offset, no cursor ripple */
  vec2 p = st * 1.2;

  /* Domain-warped noise field */
  float n = warpedNoise(p, uTime);
  n = n * 0.5 + 0.5;              /* remap to 0–1 */

  /* Section colours */
  vec3 primary = getPrimary(uSectionProgress);
  vec3 accent  = getAccent(uSectionProgress);

  vec3 color = mix(primary * 0.5, accent, smoothstep(0.3, 0.7, n));
  color += primary * smoothstep(0.6, 0.9, n) * 0.15;

  /* Light theme: wash toward pale neutral-violet */
  color = mix(
    mix(vec3(0.96, 0.95, 0.98), color, 0.10),
    color,
    uIsDark
  );

  /* Alpha — dark is subtle glow, light is barely-there */
  float baseA = smoothstep(0.15, 0.75, n);
  float darkA  = baseA * uIntensity * 0.4;
  float lightA = baseA * uIntensity * 0.07;
  float alpha = mix(lightA, darkA, uIsDark);

  /* Vignette — soften edges */
  alpha *= 1.0 - smoothstep(0.3, 0.85, length(uv - 0.5));

  gl_FragColor = vec4(color, alpha);
}
`;

// ══════════════════════════════════════════════════════════════════════════════
// UTILITY HELPERS
// ══════════════════════════════════════════════════════════════════════════════

/** Check WebGL support without mounting a full context */
const hasWebGL = (): boolean => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/** Respects OS / browser reduced-motion preference */
const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Viewport narrower than the mobile breakpoint */
const isMobileViewport = (): boolean =>
  typeof window !== "undefined" && window.innerWidth < MOBILE_BREAKPOINT;

/** Create a soft round gradient texture for dust particles (no file needed) */
const createDustTexture = (): THREE.Texture => {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(255,255,255,0.35)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
};

/**
 * Compute continuous section progress (0.0 → 4.0) from scroll position.
 * Uses getBoundingClientRect on the 5 section elements.
 */
const computeSectionProgress = (): number => {
  const threshold = 120; // match Navbar active-section detection
  for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
    const el = document.getElementById(SECTION_IDS[i]);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= threshold) {
      const scrolledInto = threshold - rect.top;
      const frac = Math.max(0, Math.min(1, scrolledInto / el.offsetHeight));
      return i + frac;
    }
  }
  return 0;
};

/**
 * Linearly interpolate section intensities the same way the shader
 * interpolates colours — cascading clamp-mix.
 */
const interpolateIntensity = (progress: number): number => {
  const t = Math.max(0, Math.min(4, progress));
  let val = SECTION_INTENSITIES[0];
  for (let i = 1; i < SECTION_INTENSITIES.length; i++) {
    const mix = Math.max(0, Math.min(1, t - (i - 1)));
    val = val + (SECTION_INTENSITIES[i] - val) * mix;
  }
  return val;
};

// ══════════════════════════════════════════════════════════════════════════════
// INNER R3F COMPONENTS (live inside <Canvas>)
// ══════════════════════════════════════════════════════════════════════════════

// ── Types for ref-based input passing (avoids per-frame React state) ──

interface InputRefs {
  scrollProgress: React.RefObject<number>;
  isDark: React.RefObject<boolean>;
}

// ── Nebula Plane ──────────────────────────────────────────────────────────

interface NebulaPlaneProps {
  inputs: InputRefs;
}

const NebulaPlane: React.FC<NebulaPlaneProps> = ({ inputs }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Smoothed values — lerped each frame to avoid snapping
  const smoothSection = useRef(0);
  const smoothIntensity = useRef(SECTION_INTENSITIES[0]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 as number },
      uResolution: { value: new THREE.Vector2(1920, 1080) },
      uSectionProgress: { value: 0 as number },
      uIsDark: { value: 1.0 as number },
      uIntensity: { value: SECTION_INTENSITIES[0] as number },
    }),
    [],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05); // cap for tab-switch spikes
    const lerpSpeed = 1 - Math.pow(0.03, dt);

    // Time — scaled down for a barely-drifting nebula
    uniforms.uTime.value = state.clock.elapsedTime * NEBULA_TIME_SCALE;

    // Resolution
    uniforms.uResolution.value.set(state.size.width, state.size.height);

    // Section progress — smooth lerp
    const targetSection = inputs.scrollProgress.current;
    smoothSection.current += (targetSection - smoothSection.current) * lerpSpeed;
    uniforms.uSectionProgress.value = smoothSection.current;

    // Intensity — smooth lerp
    const targetIntensity = interpolateIntensity(targetSection);
    smoothIntensity.current +=
      (targetIntensity - smoothIntensity.current) * lerpSpeed;
    uniforms.uIntensity.value = smoothIntensity.current;

    // Theme
    uniforms.uIsDark.value = inputs.isDark.current ? 1.0 : 0.0;
  });

  return (
    <mesh ref={meshRef} renderOrder={0} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={NEBULA_VERTEX}
        fragmentShader={NEBULA_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};

// ── Dust Particles ───────────────────────────────────────────────────────

interface DustParticlesProps {
  inputs: InputRefs;
}

const DustParticles: React.FC<DustParticlesProps> = ({ inputs }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const dustTexture = useMemo(() => createDustTexture(), []);

  // Pre-generate particle data
  const { positions, basePositions } = useMemo(() => {
    const pos = new Float32Array(DUST_PARTICLE_COUNT * 3);
    const base = new Float32Array(DUST_PARTICLE_COUNT * 3);
    for (let i = 0; i < DUST_PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * DUST_SPREAD_X;
      const y = (Math.random() - 0.5) * DUST_SPREAD_Y;
      const z = (Math.random() - 0.5) * DUST_SPREAD_Z;
      base[i3] = x;
      base[i3 + 1] = y;
      base[i3 + 2] = z;
      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;
    }
    return { positions: pos, basePositions: base };
  }, []);

  // Sizes — varied per particle
  const sizes = useMemo(() => {
    const s = new Float32Array(DUST_PARTICLE_COUNT);
    for (let i = 0; i < DUST_PARTICLE_COUNT; i++) {
      s[i] = DUST_SIZE_MIN + Math.random() * (DUST_SIZE_MAX - DUST_SIZE_MIN);
    }
    return s;
  }, []);

  // Dispose texture on unmount
  useEffect(() => {
    return () => {
      dustTexture.dispose();
    };
  }, [dustTexture]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;

    for (let i = 0; i < DUST_PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Extremely slow organic drift only — no scroll parallax
      const x =
        basePositions[i3] +
        Math.sin(time * DUST_DRIFT_SPEED_X + basePositions[i3 + 1] * 0.5) * DUST_DRIFT_AMP_X;
      const y =
        basePositions[i3 + 1] +
        Math.cos(time * DUST_DRIFT_SPEED_Y + basePositions[i3] * 0.3) * DUST_DRIFT_AMP_Y;

      posArr[i3] = x;
      posArr[i3 + 1] = y;
      posArr[i3 + 2] = basePositions[i3 + 2];
    }
    posAttr.needsUpdate = true;

    // Update opacity for theme
    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity = inputs.isDark.current ? DUST_OPACITY_DARK : DUST_OPACITY_LIGHT;
  });

  return (
    <points ref={pointsRef} renderOrder={1}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={DUST_PARTICLE_COUNT}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={DUST_PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        map={dustTexture}
        size={DUST_SIZE_MAX}
        color={new THREE.Color(0.65, 0.5, 0.95)}
        transparent
        opacity={DUST_OPACITY_DARK}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ── Scene Controller (cleanup + frame loop gating) ───────────────────────

interface SceneControllerProps {
  isActive: boolean;
}

const SceneController: React.FC<SceneControllerProps> = ({ isActive }) => {
  const { gl, invalidate } = useThree();

  // Kick one render when resuming from paused
  useEffect(() => {
    if (isActive) invalidate();
  }, [isActive, invalidate]);

  // Dispose renderer on unmount
  useEffect(() => {
    return () => {
      gl.dispose();
    };
  }, [gl]);

  return null;
};

// ══════════════════════════════════════════════════════════════════════════════
// ERROR BOUNDARY — catches WebGL initialisation failures
// ══════════════════════════════════════════════════════════════════════════════

interface EBProps {
  children: React.ReactNode;
  onError: () => void;
}
interface EBState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<EBProps, EBState> {
  constructor(props: EBProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): EBState {
    return { hasError: true };
  }
  componentDidCatch(): void {
    this.props.onError();
  }
  render(): React.ReactNode {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// EXPORTED COMPONENT
// Default-exported so App.tsx can `lazy(() => import(…))` it.
// ══════════════════════════════════════════════════════════════════════════════

interface CinematicBackgroundProps {
  isDarkTheme: boolean;
  /** Called once the first WebGL frame has rendered */
  onReady?: () => void;
}

const CinematicBackground: React.FC<CinematicBackgroundProps> = ({
  isDarkTheme,
  onReady,
}) => {
  // ── Capability checks (run once on mount) ──
  const [shouldRender, setShouldRender] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isContextLost, setIsContextLost] = useState(false);

  // Tab visibility
  const [isTabVisible, setIsTabVisible] = useState(true);

  const isActive = shouldRender && isTabVisible && !isContextLost;

  // ── Ref-based inputs (read in useFrame, no React re-renders) ──
  const scrollProgressRef = useRef(0);
  const isDarkRef = useRef(isDarkTheme);

  // Keep isDarkRef in sync
  useEffect(() => {
    isDarkRef.current = isDarkTheme;
  }, [isDarkTheme]);

  const inputRefs: InputRefs = useMemo(
    () => ({
      scrollProgress: scrollProgressRef,
      isDark: isDarkRef,
    }),
    [],
  );

  // ── Mount-time capability detection ──
  useEffect(() => {
    const canRender = hasWebGL() && !prefersReducedMotion();
    setShouldRender(canRender);
    setIsMobile(isMobileViewport());
  }, []);

  // ── Passive scroll listener → updates sectionProgress ref ──
  useEffect(() => {
    if (!shouldRender) return;
    const onScroll = () => {
      scrollProgressRef.current = computeSectionProgress();
    };
    // Compute initial value
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [shouldRender]);

  // ── Passive pointer listener removed — cursor ripple was disabled ──

  // ── Tab visibility ──
  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // ── Canvas created callback ──
  const handleCreated = useCallback(
    (state: { gl: THREE.WebGLRenderer }) => {
      const canvas = state.gl.domElement;

      // Context loss / restore
      const onLost = (e: Event) => {
        e.preventDefault();
        setIsContextLost(true);
      };
      const onRestored = () => setIsContextLost(false);
      canvas.addEventListener("webglcontextlost", onLost);
      canvas.addEventListener("webglcontextrestored", onRestored);

      // Fade in after first frame
      requestAnimationFrame(() => {
        setIsReady(true);
        onReady?.();
      });
    },
    [onReady],
  );

  // ── Error fallback ──
  const handleWebGLError = useCallback(() => {
    setShouldRender(false);
  }, []);

  // Don't render anything if capabilities aren't met
  if (!shouldRender) return null;

  const dprCap = isMobile ? MOBILE_DPR_CAP : DESKTOP_DPR_CAP;

  return (
    <div
      className="fixed inset-0 -z-[1] pointer-events-none"
      aria-hidden="true"
      style={{
        opacity: isReady ? 1 : 0,
        transition: `opacity ${FADE_IN_DURATION_MS}ms ease-out`,
      }}
    >
      <WebGLErrorBoundary onError={handleWebGLError}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          dpr={[1, dprCap]}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "low-power",
            failIfMajorPerformanceCaveat: false,
          }}
          style={{ background: "transparent" }}
          frameloop={isActive ? "always" : "never"}
          onCreated={handleCreated}
        >
          <NebulaPlane inputs={inputRefs} />
          {!isMobile && <DustParticles inputs={inputRefs} />}
          <SceneController isActive={isActive} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default CinematicBackground;
