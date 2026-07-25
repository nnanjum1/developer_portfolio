"use client";

import Link from "next/link";
import { ChevronUp } from "lucide-react";
import {
    SiGithub,

    SiFacebook,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid md:grid-cols-3 gap-10">

                    {/* Brand */}

                    <div className="text-center md:text-left">                        <h2 className="text-2xl font-bold">
                        Najmun Nahar{" "}
                        <span className="text-cyan-400">
                            Anjum
                        </span>
                    </h2>

                        <p className="mt-4 text-slate-400 leading-7">
                            MERN Stack Developer passionate about building
                            modern, scalable, and user-friendly web
                            applications with clean UI and efficient backend
                            solutions.
                        </p>
                    </div>

                    {/* Quick Links */}

                    <div className="text-center md:text-left">                        <h3 className="text-lg font-semibold mb-4">
                        Quick Links
                    </h3>

                        <ul className="space-y-3 text-slate-400 flex flex-col items-center md:items-start">
                            <li>
                                <Link href="#about" className="hover:text-cyan-400 transition">
                                    About
                                </Link>
                            </li>

                            <li>
                                <Link href="#skills" className="hover:text-cyan-400 transition">
                                    Skills
                                </Link>
                            </li>

                            <li>
                                <Link href="#education" className="hover:text-cyan-400 transition">
                                    Education
                                </Link>
                            </li>

                            <li>
                                <Link href="#projects" className="hover:text-cyan-400 transition">
                                    Projects
                                </Link>
                            </li>

                            <li>
                                <Link href="#contact" className="hover:text-cyan-400 transition">
                                    Contact
                                </Link>
                            </li>

                        </ul>
                    </div>

                    {/* Connect */}

                    <div className="text-center md:text-left">                        <h3 className="text-lg font-semibold mb-4">
                        Connect
                    </h3>

                        <div className="flex justify-center md:justify-start gap-4">
                            <a
                                href="https://github.com/nnanjum1"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-900 p-3 rounded-full hover:bg-cyan-500 hover:text-white transition"
                            >
                                <SiGithub size={20} />
                            </a>

                            <a
                                href="www.linkedin.com/in/najmunnaharanjum"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-900 p-3 rounded-full hover:bg-cyan-500 hover:text-white transition"
                            >
                                <FaLinkedin size={20} />
                            </a>

                            <a
                                href="https://www.facebook.com/share/14gb9hTUaQj/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-900 p-3 rounded-full hover:bg-cyan-500 hover:text-white transition"
                            >
                                <SiFacebook size={20} />
                            </a>

                        </div>

                        <p className="mt-6 text-slate-400">
                            Email
                        </p>

                        <a
                            href="mailto:najmunnanjum121@gmail.com"
                            className="text-cyan-400 hover:underline"
                        >
                            najmunnanjum121@gmail.com
                        </a>

                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-slate-500 text-sm text-center md:text-left">
                        © {currentYear} Najmun Nahar Anjum. All Rights Reserved.
                    </p>

                    <a
                        href="#home"
                        className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-full transition"
                    >
                        <ChevronUp size={18} />
                        Back to Top
                    </a>

                </div>

            </div>
        </footer>
    );
}