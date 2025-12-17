// --- DATA PROJECT PORTOFOLIO ---
const projects = [
    {
        id: 1,
        title: "E-Commerce Microservices",
        category: "Backend System",
        thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Backend e-commerce system designed with microservices architecture using Node.js and gRPC. Capable of handling thousands of transactions per second.",
        features: ["Microservices Architecture", "gRPC Communication", "Redis Caching", "Dockerized"],
        tags: ["Node.js", "Docker", "Kubernetes", "Redis"],
        gallery: [
            "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2,
        title: "SaaS Management Dashboard",
        category: "Fullstack Web",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "All-in-one SaaS management dashboard. Provides real-time analytics, user management, and automated billing integration.",
        features: ["Role-based Access Control", "Stripe Subscription", "Real-time Charts", "Data Export"],
        tags: ["React", "NestJS", "PostgreSQL", "AWS"],
        gallery: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 3,
        title: "AI Image Generator App",
        category: "AI Integration",
        thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Web application allowing users to generate unique images using AI. Utilizes Stable Diffusion API with a user-friendly interface.",
        features: ["Text-to-Image", "Image Variation", "Gallery Sharing", "Credits System"],
        tags: ["Next.js", "Python", "FastAPI", "TensorFlow"],
        gallery: [
            "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 4,
        title: "Real-time Chat App",
        category: "Fullstack",
        thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Real-time chatting application similar to WhatsApp Web.",
        features: ["E2E Encryption", "Group Chat", "File Sharing"],
        tags: ["Socket.io", "React", "MongoDB"],
        gallery: ["https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
    },
    {
        id: 5,
        title: "Hospital Management",
        category: "Enterprise System",
        thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Integrated hospital management information system.",
        features: ["Patient Records", "Doctor Scheduling", "Pharmacy Inventory"],
        tags: ["Java Spring Boot", "Angular", "MySQL"],
        gallery: ["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
    }
];

// --- DATA PENGALAMAN KERJA ---
const experiences = [
    {
        role: "Backend Developer",
        company: "PT Berca Kawan Sejati & PT Sinar Mahkota Mas",
        period: "2023 - Present",
        description: "Developing efficient APIs, managing database integrations, and ensuring backend system scalability to support business needs."
    },
    {
        role: "Fullstack Developer (Internship)",
        company: "PT Terminal Teluk Lamong",
        period: "2022 - 2023",
        description: "Contributed to internal web application development, performed debugging, and collaborated with senior teams for new feature implementation."
    },
    {
        role: "Information Technology Student",
        company: "State Polytechnic of Malang",
        period: "2019 - 2023",
        description: "Studied software engineering fundamentals, data structures, and IT project management during academic tenure."
    }
];

// --- DATA PENCAPAIAN & ORGANISASI ---
const certificates = [
    {
        title: "Gemastik Participant (2019)",
        issuer: "National Programming Competition (Indonesia)",
        date: "2019",
        logo: "https://ui-avatars.com/api/?name=G&background=6366f1&color=fff&rounded=true&bold=true"
    },
    {
        title: "2nd Place - KMIPN Internal",
        issuer: "Politeknik Negeri Malang • Programming Category",
        date: "2019",
        logo: "https://ui-avatars.com/api/?name=P&background=a855f7&color=fff&rounded=true&bold=true"
    },
    {
        title: "IT Student Association",
        issuer: "Web Design, Poster & Video Design",
        date: "2019 – 2020",
        logo: "https://ui-avatars.com/api/?name=I&background=3b82f6&color=fff&rounded=true&bold=true"
    },
     {
        title: "Informatics Research Workshop",
        issuer: "Mentor of Mobile Development Miniclass",
        date: "2020 – 2021",
        logo: "https://ui-avatars.com/api/?name=M&background=10b981&color=fff&rounded=true&bold=true"
    }
];