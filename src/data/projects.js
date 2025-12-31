export const projects = [
  {
    id: 1,
    title: "AI-Powered Social Media Management Platform",
    category: "Full Stack • Microservices • AI",
    description: "A comprehensive microservices-based social media management platform with AI-driven trend analysis, content generation, and multi-platform posting capabilities.",
    fullDescription: "Enterprise-grade social media platform built with microservices architecture, featuring real-time trend identification using AI/ML models, automated content scheduling, user management with role-based access control, and analytics dashboard.",
    tech: ["Spring Boot", "FastAPI", ".NET Core", "React", "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "GPT-4 API", "WebSockets"],
    features: [
      "Microservices architecture with API Gateway",
      "AI-powered trend analysis and content suggestions",
      "Real-time social media data aggregation",
      "User authentication and role management",
      "Automated post scheduling across platforms",
      "Analytics dashboard with engagement metrics",
      "RESTful API design with Feign Client integration"
    ],
    image: "/images/projects/social-media.png",
    github: "https://gitlab.com/kavinduh/social-media-platform",
    demo: "#",
    status: "In Development",
    duration: "Dec 2024 - Present"
  },
  {
    id: 2,
    title: "Central Repository System - Axiata Digital Labs",
    category: "Enterprise • Microservices • Backend",
    description: "Production-grade microservices system for API BOT collection, processing, and management with TMF standards compliance.",
    fullDescription: "Developed during industrial training at Axiata Digital Labs. Built a scalable microservices-based system handling API collection, classification, and management for telco operations.",
    tech: ["Spring Boot", "PostgreSQL", "Docker", "Vector DB", "Feign Client", "REST Template", "API Gateway", "GitLab CI/CD"],
    features: [
      "API Bot Service for automated API collection",
      "AMS (API Management Service) for metadata handling",
      "OMS (Operator Management Service)",
      "Vector DB integration for API classification",
      "TMF 634, 639, 622 standards implementation",
      "Inter-microservice communication via Feign Client",
      "Docker containerization and deployment",
      "Vulnerability scanning and security compliance"
    ],
    image: "/images/projects/central-repo.png",
    github: "https://gitlab.com/axiata-projects/central-repository",
    demo: "#",
    status: "Production",
    duration: "Jan 2025 - Apr 2025",
    company: "Axiata Digital Labs"
  },
  {
    id: 3,
    title: "EV Charging Management System",
    category: "Full Stack • Mobile • Cloud",
    description: "Comprehensive EV charging station management platform with web and mobile applications supporting real-time booking and payment processing.",
    fullDescription: "Client-server based system enabling EV owners to locate, book, and pay for charging stations. Features user management, station owner dashboard, and Android mobile app.",
    tech: ["ASP.NET Core", "React", "Android (Java)", "SQL Server", "Azure", "REST API", "JWT Authentication"],
    features: [
      "User registration and authentication",
      "EV owner and charging station management",
      "Real-time booking system",
      "Payment gateway integration",
      "Mobile app for Android users",
      "Admin dashboard for station owners",
      "Location-based search and navigation"
    ],
    image: "/images/projects/ev-charging.png",
    github: "https://github.com/kavinduh/ev-charging-system",
    demo: "#",
    status: "Completed",
    duration: "Aug 2024 - Oct 2024"
  },
  {
    id: 4,
    title: "Online Virtual Dressing Room",
    category: "AI Integration • Full Stack",
    description: "AI-powered virtual try-on application using Segmind AI API for realistic clothing visualization on user-uploaded images.",
    fullDescription: "Revolutionary online shopping experience allowing users to virtually try on clothes before purchasing. Integrated with Segmind AI for accurate clothing overlay.",
    tech: ["Spring Boot", "React.js", "Segmind AI API", "MySQL", "REST API", "Image Processing"],
    features: [
      "User image upload and processing",
      "AI-powered virtual clothing try-on",
      "Product catalog management",
      "Wishlist and cart functionality",
      "Responsive web design",
      "Image manipulation and overlay"
    ],
    image: "/images/projects/dressing-room.png",
    github: "https://github.com/kavinduh/virtual-dressing-room",
    demo: "#",
    status: "Completed",
    duration: "Jul 2024 - Oct 2024"
  },
  {
    id: 5,
    title: "Vaccine Management Mobile App",
    category: "Mobile • Healthcare • API Integration",
    description: "Flutter-based mobile application for vaccine tracking, health news, and emergency medical services.",
    fullDescription: "Comprehensive healthcare mobile app helping users track vaccination schedules, access health news, and connect with emergency medical services.",
    tech: ["Flutter", "Dart", "Firebase", "REST API", "News API", "Google Maps API"],
    features: [
      "Vaccination schedule tracking",
      "Health news integration via API",
      "Emergency call functionality",
      "User profile management",
      "Push notifications for vaccine reminders",
      "Location-based hospital search"
    ],
    image: "/images/projects/vaccine-app.png",
    github: "https://github.com/kavinduh/vaccine-management-app",
    demo: "#",
    status: "Completed",
    duration: "Jul 2024 - Oct 2024"
  },
  {
    id: 6,
    title: "Surf School Management System",
    category: "MERN Stack • Full Stack",
    description: "Complete surf school management platform handling bookings, instructors, equipment, and student progress tracking.",
    fullDescription: "End-to-end solution for surf schools to manage classes, instructors, equipment rental, student registrations, and payment processing.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Stripe API", "JWT", "Redux"],
    features: [
      "Student registration and authentication",
      "Class booking and scheduling",
      "Instructor management",
      "Equipment rental system",
      "Payment processing with Stripe",
      "Admin dashboard with analytics",
      "Progress tracking for students"
    ],
    image: "/images/projects/surf-school.png",
    github: "https://github.com/kavinduh/surf-school-system",
    demo: "#",
    status: "Completed",
    duration: "Mar 2024 - Jun 2024"
  }
];

export const projectCategories = [
  "All",
  "Microservices",
  "Full Stack",
  "Mobile",
  "AI Integration",
  "Enterprise"
];