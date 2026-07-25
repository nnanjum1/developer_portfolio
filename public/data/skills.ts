import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiTypescript,
    SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiGit,
    SiGithub,
    SiPostman,
    SiVercel,
    SiFigma,
    SiRender,
} from "react-icons/si";

import { RiShieldKeyholeFill } from "react-icons/ri";

export const skillCategories = [
    {
        title: "Frontend",
        skills: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "React.js", icon: SiReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "JavaScript (ES6+)", icon: SiJavascript },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss },],
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express.js", icon: SiExpress },
            { name: "REST API", icon: SiExpress },
        ],
    },
    {
        title: "Database & Authentication",
        skills: [
            { name: "MongoDB", icon: SiMongodb },
            { name: "Better Auth", icon: RiShieldKeyholeFill },
        ],
    },
    {
        title: "Tools & Deployment",
        skills: [
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGithub },
            { name: "Postman", icon: SiPostman },
            { name: "Vercel", icon: SiVercel },
            { name: "Render", icon: SiRender },
            { name: "Figma", icon: SiFigma },
        ],
    },
];