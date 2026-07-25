export const projects = [
    {
        id: "recipegenie-ai",

        title: "RecipeGenie AI",

        image: "/projects/recipegenie.png",

        shortDescription:
            "An AI-powered recipe generation platform where users can create, manage, and explore recipes with personalized AI assistance.",

        description:
            "RecipeGenie AI is a full-stack MERN application that leverages AI to generate complete recipes from user prompts. Users can create, edit, delete, and save recipes, explore recipes shared by the community, leave reviews, and manage their personal recipe collection through a secure authentication system.",

        technologies: [
            "Next.js",
            "JavaScript",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Better Auth",
            "Groq AI",
            "TanStack Query",
            "React Hook Form",
        ],

        features: [
            "AI-powered recipe generation using Groq AI.",
            "Secure user authentication with Better Auth.",
            "Create, update, and delete personal recipes.",
            "Browse community recipes with detailed information.",
            "Save favorite recipes for quick access.",
            "Add ratings and reviews to recipes.",
            "Responsive design for desktop, tablet, and mobile devices.",
            "Fast data fetching and caching using TanStack Query.",
        ],

        challenges: [
            "Integrating Groq AI and converting AI responses into structured JSON.",
            "Implementing secure authentication and session management using Better Auth.",
            "Managing complex CRUD operations with MongoDB.",
            "Synchronizing favorites and reviews without affecting application performance.",
            "Handling asynchronous API requests and maintaining a smooth user experience.",
        ],

        future: [
            "AI-powered meal planning based on dietary preferences.",
            "Automatic grocery shopping list generation.",
            "Nutrition and calorie analysis for recipes.",
            "Voice-based recipe generation and search.",
            "Personalized recipe recommendations using user preferences.",
            "Recipe sharing and following favorite chefs.",
        ],

        live: "https://recipe-genie-ai-one.vercel.app",

        github: "https://github.com/nnanjum1/RecipeGenie-AI",
    },

    {
        id: "learnsphere",

        title: "LearnSphere",

        image: "/projects/learnsphere.png",

        shortDescription:
            "A modern e-learning platform that enables users to discover, manage, and track educational courses through an intuitive interface.",

        description:
            "LearnSphere is a full-stack learning management platform designed to simplify online education. It provides secure authentication, course management, personalized learning paths, and an interactive dashboard for users to organize their learning journey.",

        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Better Auth",
            "Recharts",
            "TanStack Query",
        ],

        features: [
            "Secure authentication with Better Auth.",
            "Browse and manage educational courses.",
            "Personalized learning path management.",
            "Interactive dashboard with learning statistics.",
            "Responsive design for all devices.",
            "Course categorization and search functionality.",
            "Modern UI with smooth user experience.",
        ],

        challenges: [
            "Designing reusable components using TypeScript.",
            "Implementing responsive charts and dashboards with Recharts.",
            "Managing protected routes and user sessions.",
            "Building scalable course management features.",
            "Optimizing performance with efficient API handling.",
        ],

        future: [
            "Video lesson integration.",
            "Course enrollment and progress tracking.",
            "Quiz and assessment system.",
            "Certificate generation after course completion.",
            "Instructor dashboard for managing courses.",
            "Discussion forum and real-time notifications.",
        ],

        live: "https://learnsphere-client.vercel.app",

        github: "https://github.com/nnanjum1/learnsphere_client",
    },

    {
        id: "arthub",

        title: "ArtHub",

        image: "/projects/arthub.png",

        shortDescription:
            "An online artwork marketplace where artists can showcase, manage, and explore creative artworks in a secure environment.",

        description:
            "ArtHub is a MERN-based artwork management platform that allows artists to upload and manage their artworks while enabling visitors to browse creative collections. The platform provides secure authentication, artwork management, and a responsive user experience.",

        technologies: [
            "Next.js",
            "JavaScript",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Better Auth",
            "TanStack Query",
        ],

        features: [
            "Secure user authentication.",
            "Add, edit, and delete artworks.",
            "Browse all artworks with detailed information.",
            "Manage personal artwork collection.",
            "Search and filter artworks.",
            "Responsive user interface across all devices.",
            "Clean dashboard for artwork management.",
        ],

        challenges: [
            "Implementing secure CRUD operations for artworks.",
            "Managing image uploads and rendering efficiently.",
            "Protecting private routes with authentication.",
            "Maintaining responsive layouts for different screen sizes.",
            "Handling database updates while keeping the UI synchronized.",
        ],

        future: [
            "Artwork purchasing and payment integration.",
            "Wishlist and favorite artworks.",
            "Artist profile and portfolio pages.",
            "Artwork commenting and rating system.",
            "Real-time messaging between artists and buyers.",
            "Advanced search with category and price filters.",
        ],

        live: "https://arthub-client-hzjp.vercel.app",

        github: "https://github.com/nnanjum1/arthub_client",
    },
];