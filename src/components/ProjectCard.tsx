"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { SiGithub } from "react-icons/si";

interface Project {
    id: string;
    title: string;
    image: string;
    shortDescription: string;
    technologies: string[];
    live: string;
    github: string;
}

export default function ProjectCard({
    project,
}: {
    project: Project;
}) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-400 transition-all duration-300"
        >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-2xl font-bold">
                    {project.title}
                </h3>

                <p className="mt-3 text-slate-400 leading-7">
                    {project.shortDescription}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-sm bg-cyan-500/10 text-cyan-400"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 mt-6">
                    <Link
                        href={`/projects/${project.id}`}
                        className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition"
                    >
                        View Details
                    </Link>

                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-lg border border-cyan-400 hover:bg-cyan-500/10 transition flex items-center gap-2"
                    >
                        <ExternalLink size={18} />
                        Live
                    </a>

                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-lg border border-cyan-400 hover:bg-cyan-500/10 transition flex items-center gap-2"
                    >
                        <SiGithub size={18} />
                        GitHub
                    </a>
                </div>
            </div>
        </motion.div>
    );
}