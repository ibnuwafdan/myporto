import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding projects...');
  
  // Clear existing projects to avoid duplicates if run multiple times
  await prisma.project.deleteMany();

  const projects = [
    {
      title: "E-Commerce Microservices",
      category: "Fullstack",
      short_description: "A highly scalable e-commerce backend utilizing microservices architecture.",
      full_description: "Built with Node.js, RabbitMQ, and PostgreSQL, this system handles thousands of concurrent transactions with distributed tracing and resilient fault tolerance. Includes a responsive frontend.",
      tech_stack: ["Node.js", "RabbitMQ", "PostgreSQL", "Next.js", "Tailwind CSS"],
      github_url: "https://github.com/example/ecommerce-microservices",
      live_demo_url: "https://demo-ecommerce.example.com",
      image_url: "/projects/ecommerce_microservices.jpg"
    },
    {
      title: "FinTech Dashboard",
      category: "Frontend",
      short_description: "Interactive analytics dashboard for financial data visualization.",
      full_description: "A comprehensive dashboard for real-time tracking of crypto and stock assets, featuring advanced charting, dark mode, and seamless API integrations.",
      tech_stack: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Redux"],
      github_url: "https://github.com/example/fintech-dashboard",
      live_demo_url: "https://demo-fintech.example.com",
      image_url: "/projects/fintech_dashboard.jpg"
    },
    {
      title: "Cloud Storage Manager",
      category: "Backend",
      short_description: "A robust API for managing cloud-based files securely.",
      full_description: "Provides end-to-end encryption for file storage, utilizing AWS S3 buckets and a PostgreSQL indexing system. Features include chunked uploads and role-based access control.",
      tech_stack: ["Go", "AWS S3", "PostgreSQL", "Redis"],
      github_url: "https://github.com/example/cloud-storage",
      live_demo_url: null,
      image_url: "/projects/cloud_storage.jpg"
    },
    {
      title: "Enterprise Resource Planning (ERP) Core Module",
      category: "Fullstack",
      short_description: "Core module for an enterprise-grade ERP system.",
      full_description: "Manages HR, Inventory, and Payroll with complex permission structures. Features a highly customizable dynamic reporting tool built with SSR in Next.js.",
      tech_stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
      github_url: "https://github.com/example/erp-core",
      live_demo_url: "https://demo-erp.example.com",
      image_url: "/projects/erp_core.jpg"
    },
    {
      title: "Real-time Team Workspace (WebSockets/Redis)",
      category: "Fullstack",
      short_description: "Collaborative workspace featuring real-time messaging and document editing.",
      full_description: "A Slack-like communication platform integrated with live document editing, powered by WebSockets, Redis Pub/Sub, and a resilient message queue system.",
      tech_stack: ["Node.js", "Socket.io", "Redis", "React", "MongoDB"],
      github_url: "https://github.com/example/team-workspace",
      live_demo_url: "https://demo-workspace.example.com",
      image_url: "/projects/team_workspace.jpg"
    },
    {
      title: "IoT Smart Fleet Dashboard",
      category: "Frontend",
      short_description: "Live tracking dashboard for IoT-connected logistics fleets.",
      full_description: "Visualizes live GPS data, fuel consumption, and vehicle diagnostics on interactive maps using Mapbox and WebGL for high-performance rendering.",
      tech_stack: ["React", "Mapbox GL", "WebSockets", "Zustand"],
      github_url: "https://github.com/example/iot-fleet",
      live_demo_url: "https://demo-fleet.example.com",
      image_url: "/projects/iot_fleet.jpg"
    },
    {
      title: "Automated CI/CD Tracker",
      category: "Cloud",
      short_description: "A cloud-native application monitoring CI/CD pipeline metrics.",
      full_description: "Integrates with GitHub Actions and GitLab CI to provide unified visibility into build times, deployment frequencies, and test success rates across multiple organizations.",
      tech_stack: ["Kubernetes", "Docker", "Node.js", "Prometheus", "Grafana"],
      github_url: "https://github.com/example/cicd-tracker",
      live_demo_url: null,
      image_url: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Secure Telemedicine Portal",
      category: "Fullstack",
      short_description: "HIPAA-compliant portal for patient-doctor video consultations.",
      full_description: "Features secure WebRTC video streaming, encrypted patient records management, and automated appointment scheduling with payment gateway integration.",
      tech_stack: ["Next.js", "WebRTC", "Stripe API", "PostgreSQL", "Prisma"],
      github_url: "https://github.com/example/telemedicine-portal",
      live_demo_url: null,
      image_url: "https://images.unsplash.com/photo-1576091160550-2173ff94031d?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Decentralized Identity System (Web3)",
      category: "Backend",
      short_description: "Blockchain-based identity verification API.",
      full_description: "Allows users to verify their identity without centralized authorities using Ethereum smart contracts and zero-knowledge proofs.",
      tech_stack: ["Solidity", "Node.js", "ethers.js", "IPFS"],
      github_url: "https://github.com/example/decentralized-identity",
      live_demo_url: null,
      image_url: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  for (const project of projects) {
    await prisma.project.create({
      data: project
    });
  }
  
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
