"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../../public/data/projects";

export default function Projects() {
    return (
        <section
            id="projects"
            className="py-24 bg-slate-950"
        >
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold">
                        Featured <span className="text-cyan-400">Projects</span>
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-3xl mx-auto">
                        Here are some of my featured full-stack projects that demonstrate
                        my skills in frontend, backend, database design, authentication,
                        and responsive UI development.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}