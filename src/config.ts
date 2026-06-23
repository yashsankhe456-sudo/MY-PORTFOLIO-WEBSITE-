import { PortfolioConfig } from './types';
// @ts-ignore
import profilePhoto from './assets/images/avatar_cartoon_male_1782233724368.jpg';

export const portfolioConfig: PortfolioConfig = {
  personalInfo: {
    name: "Yash Sankhe",
    tagline: "Artificial Intelligence and Machine Learning Enthusiast",
    subTagline: "Aspiring AI & Full-Stack Engineer specializing in responsive web design, database architectures, and SaaS development.",
    bio: "I am passionate about Artificial Intelligence, Machine Learning, and modern software development. I enjoy building projects that solve real-world problems and continuously exploring new technologies. My interests include AI applications, web development, automation, and emerging tech trends. My goal is to build impactful products that combine innovation, scalability, and user-centric design while growing into a skilled software engineer and entrepreneur.",
    location: "Mumbai, India",
    email: "yashsankhe456@gmail.com",
    github: "https://github.com/yashsankhe456-sudo",
    linkedin: "https://linkedin.com", // Placeholder - ready for custom link
    twitter: "https://twitter.com",   // Placeholder - ready for custom link
    resumeUrl: "#",
    profilePhotoUrl: profilePhoto
  },
  projects: [
    {
      id: "lumina-ecommerce",
      title: "Lumina: Fine Essentials",
      description: "A premium e-commerce platform built with React that delivers a modern and luxury online shopping experience.",
      longDescription: "Lumina is a premium, luxury-focused online shopping platform designed for high performance and seamless client-side interactions. Built using React and styled with clean responsive CSS, it features a custom interactive hero carousel with autoplay, comprehensive client-side product filtering, and instant search. It integrates a dynamic shopping cart system alongside a wishlist state engine persisted directly to browser local storage.",
      tags: ["React.js", "JavaScript", "CSS3", "Vercel", "Supabase", "Local Storage"],
      category: "Frontend",
      imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://ecommerce-fkjbp8j85-yashsankhe456-sudos-projects.vercel.app/",
      githubUrl: "https://github.com/yashsankhe456-sudo/ecommerce-",
      keyFeatures: [
        "Interactive hero carousel with autoplay, touch gestures, and manual controls",
        "Advanced real-time search, category filtering, and product sorting features",
        "Dynamic cart engine with instant price calculations, shipping, and order summaries",
        "Persistent user wishlist system fully stored on client-side local storage"
      ],
      metrics: { label: "E-Commerce Features", value: "10+" }
    }
  ],
  skills: [
    { name: "JavaScript", level: 85, category: "Languages", iconName: "Code", yearsOfExperience: 2 },
    { name: "React.js", level: 80, category: "Frontend", iconName: "React", yearsOfExperience: 2 },
    { name: "Node.js", level: 75, category: "Backend", iconName: "Server", yearsOfExperience: 2 },
    { name: "Express.js", level: 75, category: "Backend", iconName: "Server", yearsOfExperience: 2 },
    { name: "Supabase", level: 85, category: "Tools & Cloud", iconName: "Cloud", yearsOfExperience: 2 },
    { name: "PostgreSQL", level: 70, category: "Backend", iconName: "Database", yearsOfExperience: 2 },
    { name: "Git & GitHub", level: 75, category: "Tools & Cloud", iconName: "Cpu", yearsOfExperience: 2 },
    { name: "AI & ML", level: 70, category: "Languages", iconName: "Terminal", yearsOfExperience: 2 },
    { name: "HTML5", level: 90, category: "Frontend", iconName: "Layers", yearsOfExperience: 3 },
    { name: "CSS3 & Responsive Design", level: 90, category: "Frontend", iconName: "Layers", yearsOfExperience: 3 },
    { name: "SaaS Architecture", level: 75, category: "Design & Other", iconName: "Palette", yearsOfExperience: 2 },
    { name: "REST APIs", level: 80, category: "Backend", iconName: "Compass", yearsOfExperience: 2 }
  ],
  timeline: [
    {
      id: "edu-1",
      role: "Diploma in Computer Science",
      company: "Bhausaheb Vartak Polytechnic, Vasai",
      period: "Pursuing - Present",
      description: [
        "Studying core computer science fundamentals, algorithm paradigms, and relational database schemas.",
        "Actively developing hands-on full-stack capabilities with modern JavaScript and SaaS frameworks.",
        "Gaining comprehensive knowledge in object-oriented structures, software lifecycles, and interactive interface design."
      ],
      type: "education"
    },
    {
      id: "exp-1",
      role: "Aspiring AI & Full-Stack Engineer",
      company: "Hands-on Development Sandbox",
      period: "Ongoing",
      description: [
        "Crafting responsive e-commerce platforms and cloud applications leveraging client-side persistence and cloud infrastructure.",
        "Exploring machine learning, predictive automation frameworks, and modern API routing models.",
        "Synthesizing scalable database solutions utilizing PostgreSQL, Supabase, and lightweight web environments."
      ],
      type: "experience"
    }
  ],
  funStats: [
    { label: "Git Commits", value: "500", suffix: "+" },
    { label: "Lines Written", value: "50", suffix: "k+" },
    { label: "Coffee Consumed", value: "120", suffix: " L" },
    { label: "Accuracy Rate", value: "100", suffix: "%" }
  ]
};
