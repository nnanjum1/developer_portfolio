"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Lightbulb,
    Laptop,
    Palette,
} from "lucide-react";

const cards = [
    {
        icon: <Code2 size={28} />,
        title: "Programming Journey",
        description:
            "Started my programming journey with C and C++, then explored JavaScript and finally fell in love with the MERN Stack. I enjoy learning new technologies and continuously improving my development skills.",
    },
    {
        icon: <Laptop size={28} />,
        title: "What I Enjoy",
        description:
            "I enjoy building responsive, user-friendly, and scalable web applications. Solving real-world problems and creating meaningful digital products motivates me every day.",
    },
    {
        icon: <Lightbulb size={28} />,
        title: "Learning Mindset",
        description:
            "Technology evolves quickly, so I believe in continuous learning. I regularly explore modern frameworks, development tools, and best practices to become a better developer.",
    },
    {
        icon: <Palette size={28} />,
        title: "Beyond Coding",
        description:
            "Outside programming, I enjoy exploring UI inspiration, watching tech content, and learning about modern software development trends.",
    },
];

export default function About() {
    return (
        <section
            id="about"
            className="py-24 bg-slate-900"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold">
                        About <span className="text-cyan-400">Me</span>
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-3xl mx-auto leading-8">
                        I am a passionate MERN Stack Developer who loves turning ideas
                        into real-world web applications. I enjoy solving problems,
                        learning modern technologies, and creating clean, responsive,
                        and user-friendly digital experiences.
                    </p>
                </motion.div>

                {/* Main */}

                <div className="grid lg:grid-cols-2 gap-14 mt-20">

                    {/* Left */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .7 }}
                        viewport={{ once: true }}
                    >

                        <h3 className="text-3xl font-bold mb-6">
                            Who am I?
                        </h3>

                        <div className="space-y-5 text-slate-300 leading-8">

                            <p>
                                Hello! I'm <span className="text-cyan-400 font-semibold">
                                    Najmun Nahar Anjum</span>, a passionate MERN Stack Developer
                                who enjoys building modern web applications using React,
                                Next.js, Node.js, Express.js, and MongoDB.
                            </p>

                            <p>
                                My programming journey began during my undergraduate studies,
                                where curiosity led me from basic programming to full-stack
                                web development. Since then, I have built several academic
                                and personal projects that strengthened both my frontend and
                                backend development skills.
                            </p>

                            <p>
                                I enjoy transforming ideas into responsive, scalable, and
                                user-friendly applications. Clean code, performance, and
                                great user experience are always my priorities.
                            </p>

                            <p>
                                Apart from programming, I enjoy exploring
                                modern UI inspiration, watching technology-related content,
                                and continuously learning new technologies.
                            </p>

                        </div>

                    </motion.div>

                    {/* Right */}

                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .7 }}
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 gap-6"
                    >

                        {cards.map((card, index) => (
                            <div
                                key={index}
                                className="bg-slate-800 rounded-2xl p-7 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
                            >

                                <div className="text-cyan-400 mb-5">
                                    {card.icon}
                                </div>

                                <h4 className="text-xl font-semibold mb-3">
                                    {card.title}
                                </h4>

                                <p className="text-slate-400 leading-7">
                                    {card.description}
                                </p>

                            </div>
                        ))}

                    </motion.div>

                </div>

            </div>
        </section>
    );
}