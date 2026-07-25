"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
    FaGithub,
    FaLinkedin,
    FaFacebook,
} from "react-icons/fa";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center bg-slate-950 pt-24"
        >
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT */}

                <motion.div
                    initial={{ opacity: 0, x: -70 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >

                    <p className="text-cyan-400 text-xl font-semibold mb-3">
                        👋 Hello, I'm
                    </p>

                    <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
                        Najmun Nahar
                        <br />
                        Anjum
                    </h1>

                    <div className="text-3xl font-bold mt-6 text-cyan-400">

                        <TypeAnimation
                            sequence={[
                                "MERN Stack Developer",
                                2000,
                                "Frontend Developer",
                                2000,
                                "React Developer",
                                2000,
                            ]}
                            speed={50}
                            repeat={Infinity}
                        />

                    </div>

                    <p className="mt-8 text-lg text-slate-300 leading-8 max-w-xl">
                        Passionate MERN Stack Developer who enjoys
                        building scalable, responsive and modern web
                        applications using MongoDB, Express.js,
                        React, Next.js and Node.js.
                    </p>

                    {/* BUTTON */}

                    <div className="flex flex-wrap gap-5 mt-10">

                        <a
                            href="/resume.pdf"
                            download
                            className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition font-semibold"
                        >
                            Download Resume
                        </a>

                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-xl border border-cyan-500 hover:bg-cyan-500 transition"
                        >
                            View Projects
                        </a>

                    </div>

                    {/* SOCIAL */}

                    <div className="flex gap-7 mt-10 text-3xl">

                        <a
                            href="https://github.com/nnanjum1"
                            target="_blank"
                        >
                            <FaGithub className="hover:text-cyan-400 duration-300" />
                        </a>

                        <a
                            href="www.linkedin.com/in/najmunnaharanjum

"
                            target="_blank"
                        >
                            <FaLinkedin className="hover:text-cyan-400 duration-300" />
                        </a>

                        <a
                            href="https://www.facebook.com/share/14gb9hTUaQj/"
                            target="_blank"
                        >
                            <FaFacebook className="hover:text-cyan-400 duration-300" />
                        </a>

                    </div>

                </motion.div>

                {/* RIGHT */}

                <motion.div
                    initial={{ opacity: 0, x: 70 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <div className="relative w-72 h-72 lg:w-96 lg:h-96">

                        {/* Glow */}
                        <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-25"></div>

                        {/* Border */}
                        <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-br from-cyan-400 to-cyan-600">

                            {/* Image */}
                            <div className="relative w-full h-full overflow-hidden rounded-full bg-slate-900">
                                <Image
                                    src="/profile.png"
                                    alt="Najmun Nahar Anjum"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}