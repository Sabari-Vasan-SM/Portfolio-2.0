import { motion, useInView } from "framer-motion";
import { useMemo, useRef, useState, useEffect } from "react";
import Folder from "@/components/Folder";
import ProjectPreviewModal, { ProjectData } from "@/components/ProjectPreviewModal";
import BlurText from "@/components/BlurText";

const projects: ProjectData[] = [
  {
    title: "Fridayy — Zero-Rewrite MCP Bridge",
    description:
      "Local-first, zero-rewrite bridge that turns REST APIs, OpenAPI specs, and Node.js backends into secure AI-ready MCP tools for Claude, Cursor, ChatGPT, and Gemini.",
    fullDescription:
      "Fridayy is a local-first, zero-rewrite bridge that converts REST APIs, OpenAPI 3.0/3.1 & Swagger 2.0 specs, and Node.js backends into secure, AI-ready Model Context Protocol (MCP) tools. It features a 5-stage pipeline covering automated capability discovery, JSON Schema Draft-7 normalization, a 3-tier zero-trust risk engine (READ/WRITE/DESTRUCTIVE), zero-leak secret isolation, human-in-the-loop CLI review, and dual Stdio/SSE MCP transport with tamper-evident JSONL audit logging.",
    image: "/fridayy_banner.png",
    link: "https://fridayy.sabari.me/",
    github: "https://github.com/Sabari-Vasan-SM/fridayy",
    technologies: ["TypeScript", "Node.js", "MCP", "OpenAPI", "JSON Schema", "Stdio & SSE"],
    features: [
      "5-stage pipeline: Discovery → Schema Normalizer → Zero-Trust Security → CLI Review → MCP Server",
      "Automated capability discovery from OpenAPI 3.0/3.1, Swagger 2.0, and Node.js route ASTs",
      "3-tier zero-trust risk engine (READ, WRITE, DESTRUCTIVE) with human-in-the-loop approval",
      "Zero-leak secret isolation via runtime environment variables",
      "Dual transport MCP engine: local Stdio & remote SSE over HTTP",
      "Sliding-window rate limiting and tamper-evident JSONL audit logs",
    ],
    category: "AI Integration / MCP Tooling",
  },
  {
    title: "Athena — Project Intelligence for AI Coding",
    description:
      "Local-first, open-source project intelligence that turns any codebase into clear, evidence-backed knowledge and MCP tools for AI coding agents.",
    fullDescription:
      "Athena turns any codebase into honest, evidence-backed knowledge for AI coding agents like Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI, and Antigravity. Every finding is tagged with a certainty tier (FACT, DETECTED, INFERRED, UNKNOWN) and file/line receipts—never guessing. It generates modular .athena/ knowledge docs, runs a local AST & context engine across 10 language ecosystems, and serves a 12-tool read-only stdio MCP server with drift detection, diff review, and secret redaction.",
    image: "/athena_banner.png",
    link: "https://athena.sabari.me/",
    github: "https://github.com/Sabari-Vasan-SM/athena",
    technologies: ["TypeScript", "Node.js", "MCP", "AST Analysis", "AGENTS.md", "Local Web UI"],
    features: [
      "Evidence-backed findings with certainty tiers (FACT, DETECTED, INFERRED, UNKNOWN) & file/line receipts",
      "Modular .athena/ knowledge base (12 docs) preserving manual developer rules",
      "Local AST & task-aware context engine across 10 language ecosystems",
      "Read-only stdio MCP server exposing 12 specialized tools for coding agents",
      "100% local & privacy-first web UI (127.0.0.1) with automatic secret redaction",
      "Drift detection, git-diff review, security audit dispatch, and GitHub Action CI",
    ],
    category: "AI Coding / Developer Tools",
  },
  {
    title: "DuoKit — Fold-Ready iPhone Duo AI Skills",
    description:
      "AI agent skills & code samples for building and retrofitting Swift, Flutter, and React Native apps for iPhone Duo (iOS 27.1 SDK) with zero hallucinated APIs.",
    fullDescription:
      "DuoKit provides fold-ready iPhone Duo skill guides for AI coding agents (Claude Code, Cursor, Codex, Antigravity) — zero guesswork and zero hallucinated APIs. It ships two standalone playbooks: build-app-for-iphone-duo for greenfield apps (size classes, vertical bars, reserved regions, arrangement views, Liquid Glass, hinge, camera, media) and adopt-to-iphone-duo for surgical, 6-phase retrofits of existing Swift, Flutter, and React Native apps.",
    image: "/duokit_banner.jpg",
    link: "https://github.com/Sabari-Vasan-SM/DuoKit",
    github: "https://github.com/Sabari-Vasan-SM/DuoKit",
    technologies: ["iOS 27.1 SDK", "Swift", "Flutter", "React Native", "Claude Code Skills", "Liquid Glass"],
    features: [
      "Two standalone AI skill playbooks: build-app-for-iphone-duo & adopt-to-iphone-duo",
      "Zero invented APIs — grounded in iOS 27.1 & Xcode 27.1 foldable SDKs",
      "Covers size classes, vertical bars, reserved regions, arrangement views & hinge APIs",
      "6-phase read-only investigation & minimal-diff adaptation workflow for live apps",
      "Installable directly as Claude Code plugin marketplace skills",
    ],
    category: "AI Coding / Mobile SDK Tooling",
  },
  {
    title: "Aither Share — Serverless WebRTC P2P Transfer",
    description:
      "LocalSend-inspired serverless web app for fast, private P2P file transfers over local Wi-Fi using WebRTC DataChannels and off-main-thread OPFS disk streaming.",
    fullDescription:
      "Aither Share is a serverless, LocalSend-inspired web application for private peer-to-peer file transfers across Windows, macOS, Linux, Android, and iOS on the same Wi-Fi network. Built with a Monochrome Stitch UI, WebRTC RTCDataChannel (DTLS/SCTP encrypted with TURN completely disabled), and off-main-thread disk streaming via File System Access API and OPFS Web Workers.",
    image: "/aither_banner.png",
    link: "https://aither.sabari.me/",
    github: "https://github.com/Sabari-Vasan-SM/aither",
    technologies: ["TypeScript", "React", "Vite", "WebRTC", "OPFS", "Vercel Serverless"],
    features: [
      "Direct LAN P2P transfers over WebRTC DataChannels with TURN relays disabled",
      "Same-Wi-Fi discovery via hashed IPv4/IPv6 /64 prefix or custom Room Codes",
      "Large file streaming without full-RAM buffering using File System Access API & OPFS Workers",
      "Zero-server fallback with Direct QR / Invite Code compressed SDP pairing",
      "Monochrome Stitch UI with light & dark themes",
    ],
    category: "WebRTC / P2P Networking",
  },
  {
    title: "KuralBot — Thirukkural Companion App",
    description:
      "Offline-first Flutter & Riverpod Thirukkural app featuring daily Kural reminders, full-text search, bookmarks, curated exploration, and reading streak tracking.",
    fullDescription:
      "KuralBot is an offline-first Flutter application built with Riverpod, SQLite (sqflite), Hive, and GoRouter for exploring and studying Thirukkural. It provides onboarding, curated discovery, detailed Kural breakdowns, fast local search, bookmarking, reading progress & daily visit streak tracking, and scheduled daily Kural local notifications.",
    image: "/kuralbot_banner.jpg",
    link: "https://github.com/Sabari-Vasan-SM/kuralbot",
    github: "https://github.com/Sabari-Vasan-SM/kuralbot",
    technologies: ["Flutter", "Dart", "Riverpod", "SQLite", "Hive", "GoRouter"],
    features: [
      "Offline-first local SQLite & Hive storage for instant Kural lookup",
      "Explore, Search, Bookmarks, and detailed Kural reading views",
      "Daily Kural scheduled local notifications with custom reminder times",
      "User profile with read-Kural counters and daily visit streak tracking",
      "Clean declarative navigation powered by GoRouter & Riverpod",
    ],
    category: "Mobile App (Flutter)",
  },
  {
    title: "Project ECLIPSE — Wireless Android Desktop",
    description:
      "Serverless, wireless Android desktop experience for macOS & Windows — low-latency P2P screen mirroring & remote control over Wi-Fi using Rust (QUIC/TLS 1.3), Kotlin & Flutter.",
    fullDescription:
      "Project ECLIPSE lets you mirror and control your Android smartphone from macOS or Windows over local Wi-Fi or hotspot with no cloud backend, no accounts, and no root access. Powered by a Rust core (Tokio, Quinn QUIC, Rustls TLS 1.3, mDNS/DNS-SD, Ed25519 SAS pairing, SQLite trust store), Android MediaProjection/MediaCodec H.264/H.265 hardware encoding, AccessibilityService input control, and a Flutter desktop client with Apple VideoToolbox decoding.",
    image: "/eclipse_banner.svg",
    link: "https://github.com/Sabari-Vasan-SM/ECLIPSE",
    github: "https://github.com/Sabari-Vasan-SM/ECLIPSE",
    technologies: ["Rust", "QUIC / TLS 1.3", "Kotlin", "Jetpack Compose", "Flutter", "VideoToolbox"],
    features: [
      "Strictly serverless P2P discovery (mDNS) & encrypted QUIC + TLS 1.3 transport",
      "Explicit Ed25519 device pairing with 6-digit SAS verification & SQLite trust store",
      "Hardware-accelerated H.264/H.265 mirroring via MediaCodec & Apple VideoToolbox",
      "Full remote mouse, keyboard, and Android navigation via AccessibilityService",
      "App launcher, chunked P2P file transfer, bidirectional clipboard & notification sync",
    ],
    category: "Systems / Cross-Platform P2P",
  },
  {
    title: "Gloss Salon Management System",
    description:
      "Appointments, Billing, CRM, Inventory, Staff & Analytics — all in one beautifully simple platform for solo studios and multi-location salon chains.",
    fullDescription:
      "Gloss is an all-in-one salon management platform spanning Appointments, Billing, CRM, Inventory, Staff Scheduling & Analytics. Designed to replace slow and clunky legacy salon software, Gloss runs natively on iOS, Android, and Web browsers with modern speed and simplicity. It scales seamlessly from solo studios up to 50-location enterprise chains.",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEg6PWDOjEzAI43I-ophPjPS2uAW7oJasb8yYtdzmfQZ1xEcEmWYt349Pnhk0PXcqraABj2GP5qmE05KeTTz5NMVKQYp6Pf3TK54U_eNQKuD7rm5tqS7r9gC7lH11LNj6e6nAOXUe0I1LH88k42bnaMYJycCE--yyUnMveNoLzMcoAz1of878uzbJtb0XFOS",
    link: "https://gloss.propelbees.com/",
    appLink: "https://admingloss.propelbees.com/",
    technologies: ["MERN Stack", "Ionic Framework", "MongoDB", "Express", "React", "Node.js"],
    features: [
      "Appointments & Smart Calendar Scheduling",
      "Point-of-Sale Billing & Transaction Management",
      "Customer Relationship Management (CRM) & Loyalty",
      "Inventory & Retail Product Stock Tracking",
      "Staff Scheduling, Attendance & Commission Tracking",
      "Real-time Analytics & Business Performance Metrics",
      "Cross-Platform Support (Native iOS, Android & Web browsers)",
    ],
    category: "Cross-Platform Platform (iOS, Android & Web)",
  },
  {
    title: "E-Commerce Customer Retention CRM",
    description:
      "A client CRM platform designed to help e-commerce store owners regain churned customers through journey analytics and behavioral tracking across Web & Android.",
    fullDescription:
      "An end-to-end client CRM suite for Android & Web built to help e-commerce store owners regain lost customers. Features include store owner and admin authentication, multi-store overview dashboards, revenue and sales timeline analysis, customer segmentation, sales funnels, user behavior tracking, interactive session journey flowcharts, and granular role-based access control.",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEjYg-DHiaCIr8odEquukdWGM-Y5m2BDMmRfC4tnQHDquqGWQcjr4RWGAXA7BvwEYyF36weKffhFVhVinC5ui_4pNxOTFPpxJH6jIPnlCSR2Aft32qC7hK98N6W9kYw6lKMcflI9L-G2OScTYUxvyyG8e2S7MhK_EXPlAHMy8jK2W1w6dZ60GqVGE_CRKPDA",
    link: "https://iq.propelbees.com/",
    technologies: ["React", "PHP", "MySQL", "Flutter"],
    features: [
      "auth/ - Store owner & admin authentication portal",
      "admin/ - Admin portal for multi-store management",
      "dashboard/ - Overview KPIs, revenue, visitor trends & location breakdown",
      "sales/ - Revenue timeline, product performance & category analysis",
      "customers/ - Customer segments, device breakdown & activity logs",
      "funnel/ & behavior/ - Sales funnel conversion & user behavior patterns",
      "journey/ - Interactive user journey flowchart with session timelines",
      "settings/ & users/ - Store configuration & role-based permissions (RBAC)",
    ],
    category: "Client Project (Web & Android)",
  },
  {
    title: "vasX UI",
    description:
      "A comprehensive collection of beautiful, reusable Flutter widgets built for production-grade applications.",
    fullDescription:
      "vasX UI is an extensively crafted UI library for Flutter. Instead of rewriting common complex UI components like multi-step wizards, searchable dropdowns, and customizable tables, vasx_ui provides highly polished, fully customizable, and deeply integrated widgets that you can plug directly into your production apps. It follows modern design principles out of the box with fluid animations, adaptive layouts, and a cohesive color system.",
    image: "/vasx_ui_banner.webp",
    link: "https://pub.dev/packages/vasx_ui",
    github: "https://github.com/Sabari-Vasan-SM/vasX-UI.git",
    technologies: ["Flutter", "Dart", "Pub.dev", "UI Library", "Widgets"],
    features: [
      "AppPopupMenu - Modern contextual popup menus",
      "CustomTable - Advanced data table with sorting & styling",
      "Vertical & Scrollable WizardShell - Multi-step process flows",
      "SearchableDropdown & MultiSelectSearchableDropdown",
      "CreatableDropdown - Dynamic option addition",
      "DropdownDatePicker & CustomDateRangePickerDialog",
      "Fluid animations and adaptive layout system",
    ],
    category: "Flutter Package",
  },
  {
    title: "Bike Buddy",
    description:
      "A comprehensive bike service management platform that connects customers with service providers, enabling easy booking, tracking, and management of bike services.",
    fullDescription:
      "A comprehensive bike service management platform that connects customers with service providers, enabling easy booking, tracking, and management of bike services.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEiEFN58SIYnhmUikihfqiHk0YXN7WIhMLDG8YqT717374dasIArE5vTkxuDNnNa9kbNmUBDxVrg2QwAUTRd28NKw6TFLlBp1rUCpb13j6CxHZTdDYYQIEyXscHWzNhSYj6YChBqeQm3jcPxFr2USeubFDWmky9iOIRcdpZmURXnd_NWrdRb5LljU92tLRVq",
    link: "https://cartrabbit-alpha.vercel.app/",
    github: "https://github.com/Sabari-Vasan-SM/Bike-Buddy.git",
    technologies: ["React", "Node.js", "MongoDB Atlas", "Express", "Nodemailer"],
    features: [
      "Customer booking flow (select service, date/time, pickup or drop-off option)",
      "Service provider onboarding and profile management",
      "Real-time booking status & progress tracking",
      "Technician assignment and schedule management",
      "In-app messaging between customer and provider",
      "Push & email notifications (booking confirmations, reminders, status updates)",
    ],
    category: "Web",
  },
  {
    title: "Password Saver",
    description:
      "A secure and user-friendly React Native application for storing and managing all your passwords with ease.",
    fullDescription:
      "Password Saver is a mobile app built with React Native and Expo, designed to simplify password management while ensuring strong security. It provides secure authentication, PIN protection, and user-specific data isolation. Users can add, manage, and search their saved credentials, copy passwords to the clipboard with a single tap, and delete entries when no longer needed.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEiH79fRiTQuxfmc_wJKqPuP1sIVE8LqaxEzd1RU-_z724BilPItz0eU2EUCVUWmFwzLkACnT4lfPCYYypppIi3yCCQAUqbZqqjy7F_N_WIptzft6dm91zN9HjGrEC0MF6mEubHKzRkqiebd1Haavh08Z8Yli-7tqt0BSf3pTmsdRldNob7JKZ-7w9OdEBay",
    link: "https://github.com/Sabari-Vasan-SM/PasswordSaver",
    github: "https://github.com/Sabari-Vasan-SM/PasswordSaver.git",
    technologies: ["React Native", "Expo", "React Navigation", "AsyncStorage", "expo-clipboard", "@expo/vector-icons"],
    features: [
      "Secure user authentication (sign-up & login)",
      "PIN-based quick access with added security",
      "User-specific data isolation (auto wipe on logout)",
      "Add, view, search, and manage saved credentials",
      "One-tap password copy to clipboard",
      "Delete individual or all saved passwords",
      "Modern minimal UI/UX with smooth navigation",
      "Cross-platform support (Android & iOS)",
    ],
    category: "Mobile App",
  },
  {
    title: "Air-Quality-Monitor-With-NODE-MCU",
    description:
      "An IoT-based air quality monitoring system using ESP32 and real-time dashboards built with React and TailwindCSS.",
    fullDescription:
      "An advanced air quality monitoring system leveraging ESP32 microcontroller and multiple sensors (MQ-6, MQ-135, DHT11) to detect gas concentrations, temperature, and humidity. Real-time data is visualized through a dynamic dashboard built in React with TailwindCSS, while alerts are sent via Twilio SMS when thresholds are crossed.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEjpTHAvwiWZJqFFsG1sh3RvTkswRq3a7vE0KO_9UhuallyZzdZahPiu50EEvhmqhHuJcRVG_ma2M3AC8I73BFgtaAFAvrqof6X-YnVxXqE-UstKUSH25rcDT9YDgxA4j9sJ3_U9vhIij5DSxc8hNhzkw4HgrAwSMFOH5t-H9JVcIqmsTMUsuKit1IsPob1x",
    link: "https://airqualitymonitor1.netlify.app/",
    github: "https://github.com/Sabari-Vasan-SM/Air-Quality-Monitor-With-NODE-MCU.git",
    technologies: ["ESP32", "MQ-6", "MQ-135", "DHT11", "React", "TailwindCSS", "Twilio", "ThingSpeak"],
    features: [
      "Real-time sensor data updates",
      "Gas, temperature, and humidity monitoring",
      "Dynamic React + TailwindCSS dashboard",
      "Twilio SMS alert system",
      "ThingSpeak cloud data logging",
      "Responsive UI for desktop and mobile",
    ],
    category: "IoT & Web",
  },
  {
    title: "Billventory",
    description:
      "An all-in-one digital solution that streamlines the retail experience by integrating inventory control, billing, and sales management into a single platform.",
    fullDescription:
      "An all-in-one digital solution that streamlines the retail experience by integrating inventory control, billing, and sales management into a single platform.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEhKRda2HFZa7Yrx4eh5zykeFT8lItcpot7XfApvo5VHgdHjKtUULEI3FqvHx8nIAHYfKDC_z5Z2jDbLjGsTIdjOXnqlYmffrj7_BcXRE2BarBQ0CpvDD0jDjVwaU-rxfZFuJA17Rr8DZtKzWs1EJLksHJX70-i2pJfseRS3B8wKF-y41PHf84bZcRzjmA33",
    link: "https://billventory.vasan.tech/",
    github: "https://github.com/Sabari-Vasan-SM/Billventory.git",
    technologies: ["React", "Node.js", "SupaBase", "PDF Generation"],
    features: [
      "Real-time inventory tracking",
      "Automated billing and invoicing",
      "Sales analytics and reporting",
      "Multi-location support",
      "Barcode scanning integration",
      "Customer and supplier management",
    ],
    category: "Web",
  },
  {
    title: "E-Learning Platform",
    description:
      "A comprehensive online learning platform with course management, video streaming, and progress tracking.",
    fullDescription:
      "A full-featured e-learning platform built with modern web technologies. Features include user authentication, course creation and management, video streaming, progress tracking, quizzes, and certificates. The platform supports multiple user roles including students, instructors, and administrators.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEhsYfdOfo0jMiCfm8_nap0hQ34TcC-1WX5oNnwHy1RapXuI9o5jZqhusjMJG7h_YtBPYJEA7PuCX0KwODBQKdHy6Wn59-jonbJ9Yg-2I3bXMW2At680inPPO77vZplzTuqI5r76eeVMH5VE-_48s9_djmxr2QGPKMYiPe-pZ5EMmyo3J4AHsOD1ox4DMznz",
    link: "https://github.com/Sabari-Vasan-SM/E-learning-Platform",
    github: "https://github.com/Sabari-Vasan-SM/E-learning-Platform.git",
    technologies: ["React", "Node.js", "MongoDB", "Express", "JWT", "Video.js"],
    features: [
      "User authentication and authorization",
      "Course creation and management",
      "Video streaming and playback",
      "Progress tracking and analytics",
      "Quiz and assessment system",
      "Certificate generation",
    ],
    category: "Web",
  },
  {
    title: "Sport-Connect",
    description:
      "A social platform connecting sports enthusiasts, organizing events, and building communities around sports.",
    fullDescription:
      "Sport-Connect is a comprehensive social platform designed to bring sports enthusiasts together. Users can create profiles, join sports communities, organize events, find playing partners, and track their sports activities.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEjeS-5K7mj-AKhlX3nqXZXUdvbgZOz9mESOPz2sGrD2-gIOQSdegdHHHqpyIdZQvJKyH1pIFStddUKFs2bTdp5vVAXl90T_hpkPMq_OLwR07Y-ML-zHqSTWi9I-8_V6_7dlicXodvSXEfbSvgbZQMYKWxSMXUcpL9QadTCE6dAy_JjCPghkOrweLHdVY8uv",
    link: "https://github.com/Sabari-Vasan-SM/Sport-Connect-SIH-",
    github: "https://github.com/Sabari-Vasan-SM/Sport-Connect-SIH-.git",
    technologies: ["HTML", "CSS", "JavaScript", "MongoDB"],
    features: [
      "User profiles and social networking",
      "Event creation and management",
      "Real-time messaging",
      "Sports activity tracking",
    ],
    category: "Web",
  },
  {
    title: "Gear Fault Detection System",
    description:
      "An intelligent computer vision system for detecting and localizing gear defects using YOLOv8 Oriented Object Detection (OBB).",
    fullDescription:
      "A deep learning–based gear fault detection system that uses YOLOv8 with oriented bounding boxes to accurately identify, localize, and visualize multiple types of gear defects. The system supports rotated defect detection, real-time inference, and performance analysis.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEgKmFwmaA9c6OsRvYIp8Bo6wdK9XYMeNaCT4q1fmbvBHwVSocYXkayYi7bfnVzUG_XjUaZE0yuFsURNP7DIsQXydBSV3qdCCBe6u333xWg-V6JS8BnRoqCmljnKu9EMrXQjCSpzaX2GdGpN1AqvrViGa52MooQRf30oi5Eg0vYoVKK2BrLQmWIdsajbsFp0",
    link: "https://github.com/Final-Year-Projects-KEC/Final-Code-With-Accuray-And-Graph-Metrics",
    github: "https://github.com/Final-Year-Projects-KEC/Final-Code-With-Accuray-And-Graph-Metrics",
    technologies: ["Python", "YOLOv8", "Ultralytics", "OpenCV", "Deep Learning", "Computer Vision"],
    features: [
      "Oriented object detection using YOLOv8-OBB",
      "Detection of multiple gear defect types (hp_cd, hp_cm, kp)",
      "Rotated bounding box and polygon-based visualization",
      "Real-time defect prediction on test images",
      "Training and validation with precision, recall, and mAP analysis",
    ],
    category: "Computer Vision / Deep Learning",
  },
  {
    title: "Admission Management System",
    description: "A comprehensive system for managing student admissions, applications, and enrollment processes.",
    fullDescription:
      "A complete admission management system designed for educational institutions. The system handles the entire admission lifecycle from application submission to enrollment. Features include online applications, document management, payment processing, and administrative dashboards.",
    image:
      "https://blogger.googleusercontent.com/img/a/AVvXsEjtwp3qDUzFmk7FxCk22es1XudU5gXTfo83pE-roIOFeOAkaNpPwGxXcK8bj3CCDuxu_VUJAXV61SPxIeqD2wnHgWNapuVDT1Oktqv8hYZYO6--zgmpOG1i_W2SD7rPVAFh5DEgVeJOzVrL1i3hDPznz-S-C0d9x-015t73uoHN3_jPXAQMhDgCzfClEYc6",
    link: "https://admissionmanagement.netlify.app/",
    github: "https://github.com/Sabari-Vasan-SM/Admisssion-management.git",
    technologies: ["React", "Node.js", "Express", "Payment Gateway", "PDF Generation"],
    features: [
      "Online application forms",
      "Document upload and verification",
      "Payment processing integration",
      "Application status tracking",
      "Administrative dashboards",
    ],
    category: "Web",
  },
];

const ProjectsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const folderItems = useMemo(
    () =>
      projects.map((project) => ({
        image: project.image,
        title: project.title,
        category: project.category,
        projectData: project,
      })),
    [],
  );

  const handleItemClick = (item: any, _index: number) => {
    const proj = item?.projectData || item;
    if (proj && proj.title) {
      setSelectedProject(proj);
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden" ref={ref}>
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] pointer-events-none -z-10 rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--terminal-green) / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center sm:text-left"
        >
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 font-mono section-tag cursor-target inline-block"
            data-cursor-label="SECTION: PROJECTS"
          >
            <span className="text-terminal-green">~/</span>projects
          </p>
          <BlurText
            text="My Works"
            as="h2"
            effect="blur"
            animateBy="words"
            direction="top"
            delay={120}
            stepDuration={0.35}
            blur={10}
            distance={40}
            className="text-3xl md:text-5xl font-bold mb-3 text-foreground tracking-tight justify-center sm:justify-start"
          />
          <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
            Interactive 3D project folder —{" "}
            <span className="text-terminal-green font-medium">click the folder</span> to spread papers,{" "}
            <span className="text-foreground font-medium">drag documents</span> across the desk, and{" "}
            <span className="text-terminal-green font-medium">click any paper</span> to launch the full-screen view.
          </p>
        </motion.div>

        {/* 3D Folder Desk Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative min-h-[460px] md:min-h-[520px] flex flex-col items-center justify-center my-8 py-8 px-4 rounded-3xl border border-border/30 bg-gradient-to-b from-muted/20 via-background/85 to-muted/25 overflow-visible"
        >
          {/* Interactive 3D Folder Component */}
          <div className="my-auto py-10 flex items-center justify-center relative z-10 w-full overflow-visible">
            <Folder
              label="Projects"
              items={folderItems}
              onItemClick={handleItemClick}
              mode="flap"
              variant="solid"
              layout="spread"
              color="#3d8bff"
              paperColor="#ffffff"
              tabPosition="right"
              openOn="click"
              size={isMobile ? 1.05 : 1.3}
              frost={0.25}
              tilt={0.5}
              speed={1}
              bounce={0.4}
              peek
              intro
              draggable
              zoomOnClick={false}
              theme="dark"
            />
          </div>

          {/* User Hint / Instruction */}
          <div className="absolute bottom-4 flex items-center gap-2 text-xs font-mono text-muted-foreground/75 px-4 py-1.5 rounded-full bg-background/60 border border-border/30 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-ping" />
            <span>Click folder to open • Click any paper to view full card • Drag papers onto desk</span>
          </div>
        </motion.div>
      </div>

      {/* Full Screen Card Modal with Close Button */}
      <ProjectPreviewModal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  );
};

export default ProjectsSection;
