import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

export const navList = [
  { title: "Home", sectionId: "home" },
  { title: "Experience", sectionId: "experience" },
  { title: "Skills", sectionId: "skills" },
  { title: "Achievements", sectionId: "achievement" },
  { title: "Certifications", sectionId: "certification" },
];

export const socialMedia = [
  {
    icon: IconBrandGithub,
    title: "Github",
    url: "https://github.com/yebology",
  },
  {
    icon: IconBrandLinkedin,
    title: "Linkedin",
    url: "https://linkedin.com/in/yobelnathanielfilipus",
  },
  {
    icon: IconMail,
    title: "Email",
    url: "https://mail.google.com/mail/?view=cm&to=yobelnathaniel12@gmail.com",
  },
  {
    icon: IconBrandInstagram,
    title: "Instagram",
    url: "https://instagram.com/yobelnathaniel01",
  },
];

export const experienceList = [
  {
    role: "Machine Learning Engineer",
    type: "Internship",
    location: "Remote",
    color: "border-green-600",
    company: "FlyRank.ai",
    country: "USA",
    period: "Jul 2026 - Sept 2026",
    reportUrl: "https://yebology.github.io/flyrank-ml-internship",
    jobdesc: [
      "Built and validated a content-decline ranking pipeline on a real search-performance warehouse (817 pages, 5 clients, 4 months of daily data), benchmarking a rule-based baseline against 4 ML models (Logistic Regression, Decision Tree, Random Forest, Gradient Boosting).",
      "Caught a validation flaw where random train/test splits leaked client-specific patterns; redesigned with leave-one-client-out cross-validation, revealing the baseline actually outperformed every ML model (Precision@50 of 0.92 vs. 23.7% base rate).",
      "Ran a leakage audit — including injecting a label-derived feature to confirm the test harness detects leakage (AUC jumped ~0.79 to ~0.92) — before finalizing a leakage-free feature set.",
      "Authored and deployed a public research report (GitHub Pages) with full methodology, honest validation results, and a human-reviewed action playbook.",
    ],
    skills: [
      "Python",
      "scikit-learn",
      "Pandas",
      "Cross-Validation & Leakage Auditing",
    ],
  },
  {
    role: "Backend Engineer (FDE)",
    type: "Full-Time",
    location: "Remote",
    color: "border-indigo-600",
    company: "axrail.ai",
    country: "Malaysia",
    period: "Apr 2026 - Mar 2027",
    jobdesc: [
      "Shipped Account Payable modules on KIP.ai, a multi-tenant AWS finance product, including dynamic and flexible document matching.",
      "Delivered 2 Account Payable PoCs and 1 production client, running sales demos and client sessions to gather requirements and feedback.",
      "Sped up AI-powered document matching by 79–84% (220s to under 47s), cutting redundant AI scoring cycles by 43% with zero model throttling in tests.",
      "Fixed bulk-upload bottlenecks, cutting a 253-row CSV from 39 to 1.6 minutes (96%) and 244 PDFs from 20+ to 6 minutes (70%).",
      "Launched a WikiLLM-powered knowledge chatbot on AWS, cutting new-hire onboarding time by letting them ask questions instead of searching docs.",
      "Built an AI-driven mobile test automation tool for Android and iOS using Kiro CLI, running tests in parallel across multiple emulators and removing the need for manual test scripts on every QA session.",
    ],
    skills: [
      "Python",
      "React",
      "AWS Compute & Integration (Lambda, API Gateway, SQS, EventBridge, Bedrock)",
      "AWS Storage & Delivery (DynamoDB, S3, CloudFront)",
      "AWS Infra & CI/CD (CloudFormation/CDK, CodePipeline)",
      "AWS Security & Monitoring (Cognito, CloudWatch)",
      "WikiLLM Method",
    ],
  },
  {
    role: "Fullstack Engineer",
    type: "Internship",
    location: "Remote",
    color: "border-green-600",
    company: "Vallidge Consulting",
    country: "Singapore",
    period: "Mar 2026 - Sept 2026",
    jobdesc: [
      "Shipped 6 trading bots with REST control APIs, so the team starts, stops, and monitors strategies without manual execution.",
    ],
    skills: ["FastAPI", "Django", "MariaDB", "React", "Docker"],
  },
  {
    role: "Web3 Engineer",
    type: "Internship",
    location: "Remote",
    color: "border-green-600",
    company: "Vallidge Consulting",
    country: "Singapore",
    period: "Sept 2026 - Feb 2027",
    jobdesc: [
      "Launched a Web3 wallet on Arc mainnet with token bridging across 6 networks and cash-out through 3 exchanges.",
      "Handled production deployment setup and integrated GitHub Actions CI/CD to automate releases.",
    ],
    // TODO(owner): add the rest of the tech used for this role (wallet libraries, etc.).
    skills: ["TypeScript", "React", "Docker", "GitHub Actions", "CI/CD"],
  },
  {
    role: "Software Engineer",
    type: "Contract",
    location: "Remote",
    color: "border-indigo-600",
    company: "Liberty Tech",
    country: "USA",
    period: "Dec 2025 - Sept 2026",
    jobdesc: [
      "Delivered an AI-assisted IoT platform with real-time monitoring and multi-tenant RBAC, giving clients prompt-based dashboard generation instead of manual config.",
      "Built an AWS-based service to ingest and process satellite telemetry data from Globalstar for IoT devices.",
      "Shipped a GitHub Actions CI/CD pipeline that auto-deploys to VPS on every push to main, eliminating all manual deployment steps and reducing release friction to zero for the engineering team.",
    ],
    skills: [
      "Next.js (TypeScript)",
      "Golang (Fiber)",
      "GORM",
      "PostgreSQL",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "VPS",
      "Amazon Web Services (AWS)",
    ],
  },
  {
    role: "Backend Engineer Trainee",
    type: "Contract",
    location: "Remote",
    color: "border-indigo-600",
    company: "axrail.ai",
    country: "Malaysia",
    period: "Jan 2026 - Apr 2026",
    jobdesc: [
      "Provisioned serverless infrastructure across 10+ AWS services via CloudFormation, eliminating manual setup and making environment spin-up fully repeatable.",
      "Ran full-spectrum performance tests (smoke, load, stress, volume) with k6, surfacing bottlenecks that directly shaped backend optimization priorities.",
      "Scaled test coverage to 180+ scenarios using AI-assisted testing, multiplying QA output without adding manual testing headcount.",
    ],
    skills: [
      "Python",
      "AWS Compute & Integration (Lambda, API Gateway, SQS, EventBridge, Bedrock)",
      "AWS Storage & Delivery (DynamoDB, S3, CloudFront)",
      "AWS Infra & CI/CD (CloudFormation/CDK, CodePipeline)",
      "AWS Security & Monitoring (Cognito, CloudWatch)",
      "AWS Certified Developer – Associate (DVA-C02)",
      "React",
    ],
  },
  {
    role: "Fullstack Developer",
    type: "Freelance",
    location: "Remote",
    color: "border-pink-600",
    company: "Ciputra Golf Club & Hotel Surabaya",
    country: "Indonesia",
    period: "Dec 2025 - Apr 2026",
    jobdesc: [
      "Replaced paper-based daily and weekly field reporting with a PWA, eliminating manual recap and physical audit storage, now used daily by foremen and supervisors at one of East Java's largest golf courses.",
    ],
    skills: [
      "Next.js (TypeScript)",
      "Golang (Fiber)",
      "GORM",
      "PostgreSQL",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "VPS",
    ],
  },
  {
    role: "Backend Developer",
    type: "Freelance",
    location: "Remote",
    color: "border-pink-600",
    company: "Tokpin",
    country: "Indonesia",
    period: "Dec 2025 - Mar 2026",
    jobdesc: [
      "Delivered a containerized POS backend handling auth, attendance, and transactions, powering daily store operations for a supermarket.",
    ],
    skills: ["Golang (Fiber)", "GORM", "PostgreSQL", "Docker"],
  },
  {
    role: "Project Manager & Backend Developer",
    type: "Internship",
    location: "On-site",
    color: "border-green-600",
    company: "Apple Developer Academy @UC",
    country: "Indonesia",
    period: "Mar 2025 - Dec 2025",
    jobdesc: [
      "Led a 5-person team to ship a physiotherapy adherence app in 3 months, keeping sprints on track and unblocking delivery end-to-end.",
      "Single-handedly built the entire backend, from API and schema to business logic and deployment, enabling the team to hit launch without a dedicated backend hire.",
    ],
    skills: [
      "Golang (Fiber)",
      "GORM",
      "PostgreSQL",
      "GitHub Projects",
      "Project Management",
    ],
  },
];

import certifate from "../assets/certificate.jpeg";
import finalis from "../assets/finalis.jpeg";
import codefest_ig from "../assets/codefest_ig.png";
import photo_with_lecturer from "../assets/photo_with_lecturer.png";
import photo_with_lecturer_2 from "../assets/photo_with_lecturer_2.png";
import winner_photo_wsu from "../assets/winner_photo_wsu.jpeg";
import photo_with_judges_3 from "../assets/photo_with_judges_3.jpeg";
import terserah_team_photos from "../assets/terserah_team_photos.jpeg";
import scholarship_certificate from "../assets/scholarship_certificate.jpeg";

export const achievementList = [
  {
    title: "BlocTenderID - Top 7 Finalist of GarudaHacks 6.0 Hackathon",
    role: "Smart Contract & Web3 Integration Developer",
    contributions: [
      "Built DAO-governed ERC-721 smart contracts on Optimism (Ethereum L2) for an anti-nepotism blockchain-based public tender platform using Foundry (Solidity).",
      "Enabled secure wallet access and frontend interaction with on-chain smart contracts using Xellar & Wagmi.",
    ],
    references: [{ label: "Finalist Announcement", url: "#" }],
    images: [{ src: finalis, alt: "Finalist Announcement" }],
  },
  {
    title: "2nd Place in Codefest ICP Hub Indonesia Hackathon 7.0 (2024)",
    role: "Web3 Developer",
    contributions: [
      "Enhanced UX by seamlessly connected IDLs with the frontend via Agent.js.",
      "Secure transactions and streamlined asset management with Plug Wallet and Pinata IPFS.",
    ],
    references: [
      {
        label: "Instagram Post From Universitas Ciputra (Slide 2)",
        url: "https://www.instagram.com/p/DDWSw-bybzJ/",
      },
      {
        label: "Instagram Post From Codefest Indonesia (Slide 2)",
        url: "https://www.instagram.com/p/DCYu6fMzAoI/",
      },
      {
        label: "Winner Certificate",
        url: "https://drive.google.com/file/d/1fgkQQEl2YKP7gZ1k4PLUiSzHU0tn_dyU/view",
      },
    ],
    images: [
      { src: certifate, alt: "Certificate" },
      { src: photo_with_lecturer, alt: "Photo with lecturer" },
      { src: codefest_ig, alt: "Codefest IG" },
    ],
  },
  {
    title: "1st Place in AI For Impact Innovation Challenge Competition (2023)",
    role: "App Designer",
    contributions: [
      "Crafted an exceptional user experience through creative and innovative app design on A3 paper.",
    ],
    references: [
      {
        label: "Article on Kompas.com",
        url: "https://www.kompas.com/edu/read/2023/11/13/094059871/wsu-hadirkan-launch-pad-dorong-inovasi-pelajar-dan-mahasiswa-di-surabaya",
      },
      {
        label: "Instagram Post From Universitas Ciputra (Slide 1)",
        url: "https://www.instagram.com/p/C2EGCYFht-c/",
      },
      {
        label: "Winner Certificate",
        url: "https://drive.google.com/file/d/1h7alWPpnG8YCevk7t-HIwhk9ScdwRQ7I/view",
      },
    ],
    images: [
      { src: winner_photo_wsu, alt: "Winner photo" },
      { src: photo_with_lecturer_2, alt: "Photo with lecturer" },
    ],
  },
  {
    title: "3rd Place in UC Venture Startup Games Competition (2022)",
    role: "App Designer",
    contributions: [
      "Crafted an exceptional user experience through creative and innovative app design on A3 paper.",
    ],
    references: [
      {
        label: "Winner Certificate",
        url: "https://drive.google.com/file/d/1Vd7nJvJRUzimlYEQB0bLNKkizn-xyyzA/view",
      },
    ],
    images: [
      { src: terserah_team_photos, alt: "Team photo" },
      { src: photo_with_judges_3, alt: "Photo with judges" },
    ],
  },
  {
    title: "Fully Funded 'Star' Scholarship Recipient (2022)",
    role: "",
    contributions: [
      "Awarded a full-tuition scholarship for a four-year undergraduate program at Universitas Ciputra Surabaya and consistently maintained a GPA above 3.5.",
    ],
    references: [
      {
        label: "Recipient Statement Letter",
        url: "https://drive.google.com/file/d/19BwmV4WZB6zzz6uM-VKDr9tyMBfn-knU/view",
      },
    ],
    images: [{ src: scholarship_certificate, alt: "Scholarship certificate" }],
  },
];

export const projectList = [
  {
    name: "Tuskbase",
    description:
      "AI research agent with verifiable reports — searches up to 20 real sources, generates a PDF, and records proof on Sui so anyone can verify.",
    type: "Personal Project",
    network: {
      name: "Sui",
      color: "bg-sky-500",
    },
    url: "https://github.com/yebology/tuskbase",
    job: [
      "Built a research pipeline: searches up to 20 sources, extracts key facts with trust scoring, and generates a PDF report.",
      "Stored reports on decentralized storage and recorded the hash on-chain — anyone can verify authenticity.",
      "Integrated blockchain data queries so the agent can answer both research and on-chain questions.",
    ],
    skills: [
      "Hono (TypeScript)",
      "Move (Sui)",
      "Next.js (TypeScript)",
      "OpenAI",
      "Walrus",
      "MemWal",
      "Tatum RPC",
      "Tatum MCP",
      "Tavily API",
      "PDFKit",
      "PostgreSQL",
    ],
  },
  {
    name: "Killswitch",
    description:
      "The emergency stop button DeFi is missing — detects exploits in real-time and auto-pauses protocols before funds are drained.",
    type: "Personal Project",
    network: {
      name: "Solana",
      color: "bg-purple-600",
    },
    url: "https://github.com/yebology/killswitch",
    job: [
      "Built a real-time monitoring service that evaluates every transaction against configurable rules with sub-second detection latency.",
      "Developed a smart contract circuit breaker that auto-pauses protocols when the Sentinel flags danger.",
      "Implemented multi-signal escalation — 2+ rules triggering simultaneously auto-escalates to CRITICAL with instant Telegram alerts.",
    ],
    skills: [
      "Python (FastAPI)",
      "Anchor (Rust)",
      "Next.js (TypeScript)",
      "PostgreSQL",
      "Solana",
      "Docker",
      "WebSocket",
      "Telegram Bot API",
    ],
  },
  {
    name: "Miora AI",
    description:
      "On-chain trading reputation that scores wallets and lets AI bots copy-trade the best performers autonomously.",
    type: "Personal Project",
    network: {
      name: "Base",
      color: "bg-blue-500",
    },
    url: "https://github.com/yebology/miora-ai",
    job: [
      "Built a scoring engine that analyzes wallet trade history using FIFO PnL matching and publishes reputation scores on-chain.",
      "Developed two AI trading bots: one mirrors a top wallet, one aggregates consensus from multiple high-scorers before executing trades.",
    ],
    skills: [
      "Next.js (TypeScript)",
      "Golang (Fiber)",
      "Python (FastAPI)",
      "Coinbase AgentKit",
      "EAS",
      "PostgreSQL",
      "Docker",
      "Google Gemini",
    ],
  },
  {
    name: "NusaHub",
    description:
      "Crowdfunding for Indonesian game devs where investors vote on milestones — funds only release when the team delivers.",
    type: "Team Project",
    network: {
      name: "Ethereum",
      color: "bg-yellow-600",
    },
    url: "https://github.com/NusaHub",
    job: [
      "Designed upgradeable smart contracts where funds release only after investors vote a milestone is complete — preventing rug pulls.",
      "Integrated embedded wallet so users interact with contracts without managing private keys.",
    ],
    skills: ["Foundry (Solidity)", "Layer-2", "TypeScript", "Wagmi", "Xellar"],
  },
  {
    name: "BlocEstate",
    description:
      "Decentralized real estate auction platform — bringing transparency to Indonesia's property market through on-chain bidding.",
    type: "Team Project",
    network: {
      name: "ICP",
      color: "bg-green-600",
    },
    url: "https://github.com/yebology/blocestate-summary.git",
    job: [
      "🏆 Won 2nd Place at Codefest ICP Hub Indonesia 7.0.",
      "Connected smart contracts to the frontend — enabling real-time bidding, auction creation, and ownership transfer without page reloads.",
      "Integrated one-click wallet authentication and decentralized storage for property images with on-chain references.",
    ],
    skills: ["JavaScript", "React", "Agent.js", "Pinata", "Plug Wallet"],
  },
  {
    name: "BlocTenderID",
    description:
      "Anti-nepotism government procurement — DAO voting ensures contracts go to the best bidder, not the best connection.",
    type: "Team Project",
    network: {
      name: "Optimism",
      color: "bg-red-600",
    },
    url: "https://github.com/garuda-hacks-6-ucs",
    job: [
      "🏆 Top 7 Finalist at GarudaHacks 6.0 (500+ participants).",
      "Built ERC-721 smart contracts where each tender proposal is a unique NFT — DAO members vote on-chain, making selection auditable.",
      "Integrated embedded wallet so government officials can participate without crypto expertise.",
    ],
    skills: ["Foundry (Solidity)", "Layer-2", "TypeScript", "Wagmi", "Xellar"],
  },
  {
    name: "NusaQuest",
    description:
      "Clean rivers, earn rewards — AI verifies cleanup actions and rewards participants with tokens redeemable for NFT concert tickets.",
    type: "Personal Project",
    network: {
      name: "Lisk",
      color: "bg-gray-600",
    },
    url: "https://github.com/NusaQuest",
    job: [
      "Built the full stack solo: smart contracts for token rewards, REST API with AI for verifying cleanup photos, and frontend.",
      "Designed a DAO governance model where token holders vote on which cleanup events qualify — preventing fake submissions.",
    ],
    skills: [
      "Foundry (Solidity)",
      "Layer-2",
      "Golang",
      "OpenAI API",
      "Xellar",
      "Wagmi",
    ],
  },

  {
    name: "Roomie",
    description:
      "AI-powered accommodation booking with tokenized room access — book, pay, and check-in entirely on-chain.",
    type: "Team Project",
    network: {
      name: "Manta Pacific",
      color: "bg-blue-600",
    },
    url: "https://github.com/LouisFernando1204/roomie-dapp",
    job: [
      "Designed contracts where each room type is a token — booking = minting, check-in = burning, trustless access without intermediaries.",
      "Connected smart contracts to the frontend with real-time availability updates and seamless wallet connection across devices.",
    ],
    skills: [
      "Foundry (Solidity)",
      "Layer-2",
      "TypeScript",
      "Ethers.js",
      "Reown",
    ],
  },

  {
    name: "Book-Verse",
    description:
      "Direct author-to-reader publishing — writers mint books as digital assets, readers truly own what they buy.",
    type: "Team Project",
    network: {
      name: "ICP",
      color: "bg-green-600",
    },
    url: "https://github.com/yebology/bookverse-dapp.git",
    job: [
      "Wrote smart contracts for book minting, ownership transfer, and royalty distribution — authors earn automatically on every resale.",
      "Integrated passwordless auth and decentralized storage for book content with on-chain ownership records.",
    ],
    skills: ["Motoko", "TypeScript", "Internet Identity"],
  },
];

export const skillsList = [
  {
    category: "Backend",
    items: [
      {
        name: "Golang (Fiber)",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg",
      },
      {
        name: "Python (FastAPI, Django)",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
    ],
  },
  {
    category: "AI/ML",
    items: [
      {
        name: "LLM Integration",
        logo: "/llm-integration.svg",
        logoLight: "/llm-integration-light.svg",
      },
      { name: "WikiLLM Method", logo: "/wikillm.svg" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      {
        name: "AWS",
        logo: "/aws.svg",
        logoLight: "/aws-light.svg",
      },
      {
        name: "Docker",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      { name: "CodePipeline", logo: "/codepipeline.png" },
      {
        name: "GitHub Actions",
        logo: "/github-dark.svg",
        logoLight: "/github-light.svg",
      },
    ],
  },
  {
    category: "Database",
    items: [
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "DynamoDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dynamodb/dynamodb-original.svg",
      },
      {
        name: "MariaDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg",
      },
    ],
  },
  {
    category: "Frontend",
    items: [
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
    ],
  },
];

export const certificationList = [
  {
    name: "AWS Certified Developer – Associate (DVA-C02)",
    issuer: "Amazon Web Services (AWS)",
    issued: "Feb 2026",
    expires: "Feb 2029",
    credentialId: "b7e7a145-4d18-4964-afff-785fa1d5a7f5",
    url: "https://www.credly.com/badges/b7e7a145-4d18-4964-afff-785fa1d5a7f5/public_url",
    badge:
      "https://images.credly.com/size/680x680/images/b9feab85-1a43-4f6c-99a5-631b88d5461b/image.png",
  },
];
