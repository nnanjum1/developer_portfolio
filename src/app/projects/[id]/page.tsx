import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects } from "../../../../public/data/projects";

export default async function ProjectDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const project = projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">
                {/* Back Button */}

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition mb-10"
                >
                    <ArrowLeft size={18} />
                    Back to Portfolio
                </Link>

                {/* Image */}

                <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={700}
                    className="rounded-2xl border border-slate-800"
                />

                {/* Title */}

                <h1 className="text-4xl md:text-5xl font-bold mt-10">
                    {project.title}
                </h1>

                {/* Description */}

                <p className="text-slate-300 mt-6 leading-8 text-lg">
                    {project.shortDescription}
                </p>

                {/* Technologies */}

                <section className="mt-14">
                    <h2 className="text-3xl font-bold mb-6">
                        Technologies Used
                    </h2>

                    <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Features */}

                <section className="mt-14">
                    <h2 className="text-3xl font-bold mb-6">
                        Key Features
                    </h2>

                    <ul className="space-y-4">
                        {project.features.map((feature) => (
                            <li
                                key={feature}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                            >
                                • {feature}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Challenges */}

                <section className="mt-14">
                    <h2 className="text-3xl font-bold mb-6">
                        Challenges Faced
                    </h2>

                    <ul className="space-y-4">
                        {project.challenges.map((challenge) => (
                            <li
                                key={challenge}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                            >
                                • {challenge}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Future */}

                <section className="mt-14">
                    <h2 className="text-3xl font-bold mb-6">
                        Future Improvements
                    </h2>

                    <ul className="space-y-4">
                        {project.future.map((item) => (
                            <li
                                key={item}
                                className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                            >
                                • {item}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Buttons */}

                <div className="flex flex-wrap gap-5 mt-16">
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-7 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition flex items-center gap-2"
                    >
                        <ExternalLink size={20} />
                        Live Demo
                    </a>

                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-7 py-3 rounded-xl border border-cyan-400 hover:bg-cyan-500/10 transition flex items-center gap-2"
                    >
                        <SiGithub size={20} />
                        GitHub Repository
                    </a>
                </div>
            </div>
        </main>
    );
}