import type { MyWork } from "../types/my-work"

export const MYWORK: MyWork[] = [
  {
    id: "webcraft-utils",
    name: "WebCraft Utils",
    tagline: "A modular TypeScript toolkit for browser APIs and everyday utilities",
    icon: "code",
    githubUrl: "https://github.com/cosmicsuyog/webcraft-utils",
    websiteUrl: "https://webcraft-utils.vercel.app/",
    details: [
      {
        id: "1",
        title: "Core idea",
        icon: "code",
        description:
          "- Provides focused, typed helpers for browser APIs in a zero-runtime-dependency TypeScript package.\n- Covers clipboard, storage, geolocation, notifications, visibility, and battery APIs.\n- Adds performance helpers such as debounce and throttle, plus general utilities like OTP generation.",
        skills: [
          "TypeScript",
          "JavaScript",
          "Web APIs",
          "ES Modules",
          "npm",
          "Next.js",
          "React",
        ],
        isExpanded: false,
      },
    ],
  },
  {
    id: "nexlance",
    name: "Nexlance",
    tagline: "A freelance marketplace for clients, freelancers, and agencies",
    icon: "fullstack",
    githubUrl: "https://github.com/cosmicsuyog/Nexlance",
    websiteUrl: "https://nexlance-nine.vercel.app/",
    isFeatured: true,
    details: [
      {
        id: "1",
        title: "Core idea",
        icon: "fullstack",
        description:
          "- Brings clients, freelancers, and agencies together through five dedicated apps for public discovery, client work, freelancer work, agencies, and administration.\n- Supports the full project workflow: job discovery, proposals, contracts, milestones, real-time messaging, and video meetings.\n- Connects the apps to a shared Express API with PostgreSQL, Clerk authentication, Redis, NATS, and Stripe.",
        skills: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Express 5",
          "PostgreSQL",
          "Drizzle ORM",
          "Redis",
          "NATS",
          "Stripe",
        ],
        isExpanded: true,
      },
    ],
  },
  {
    id: "eshop",
    name: "EShop",
    tagline: "A multi-vendor storefront with separate customer and seller apps",
    icon: "fullstack",
    githubUrl: "https://github.com/cosmicsuyog/EShop",
    details: [
      {
        id: "1",
        title: "What makes it special",
        icon: "fullstack",
        description:
          "- Keeps the customer storefront and seller workspace in one Nx monorepo, backed by an API gateway and dedicated services.\n- Customers can browse products, manage a cart, and check out; sellers can set up shops and manage products, discounts, and orders.\n- Uses MongoDB and Prisma, with Redis-backed sessions, ImageKit uploads, and Stripe checkout and Connect onboarding.",
        skills: [
          "Nx",
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Node.js",
          "Express",
          "MongoDB",
          "Prisma",
          "Stripe",
        ],
        isExpanded: false,
      },
    ],
  },
  {
    id: "cosmic-ui",
    name: "Cosmic UI",
    tagline: "An AI-assisted component platform, React library, and utility toolkit",
    icon: "design",
    githubUrl: "https://github.com/cosmicsuyog/cosmic-ui",
    details: [
      {
        id: "1",
        title: "What I built",
        icon: "design",
        description:
          "- Created a workspace to generate React components with AI, preview them, save them, and publish them.\n- Paired a Vite and React client with an Express API and a reusable component library.\n- Added Firebase sign-in and plans, with server APIs for authentication, component generation, and payments.",
        skills: [
          "React",
          "TypeScript",
          "Vite",
          "Express",
          "MongoDB",
          "Firebase",
          "OpenRouter",
          "Razorpay",
        ],
        isExpanded: false,
      },
    ],
  },
]
