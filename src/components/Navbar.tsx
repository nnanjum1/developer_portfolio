"use client";

import Link from "next/link";
import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navItems = [
    {
        name: "Home",
        href: "#home",
    },
    {
        name: "About",
        href: "#about",
    },
    {
        name: "Skills",
        href: "#skills",
    },
    {
        name: "Education",
        href: "#education",
    },

    {
        name: "Projects",
        href: "#projects",
    },
    {
        name: "Contact",
        href: "#contact",
    },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
            <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">

                {/* Logo */}

                <Link
                    href="/"
                    className="text-2xl font-bold text-cyan-400"
                >
                    Anjum.dev
                </Link>

                {/* Desktop Menu */}

                <nav className="hidden md:flex items-center gap-8">

                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-slate-300 hover:text-cyan-400 transition"
                        >
                            {item.name}
                        </a>
                    ))}

                </nav>

                {/* Mobile */}

                <button
                    onClick={() => setOpen(!open)}
                    className="text-white text-3xl md:hidden"
                >
                    {open ? <HiX /> : <HiMenuAlt3 />}
                </button>

            </div>

            {/* Mobile Menu */}

            {open && (

                <div className="md:hidden bg-slate-900 border-t border-slate-800">

                    {navItems.map((item) => (

                        <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition"
                        >
                            {item.name}
                        </a>

                    ))}

                </div>

            )}

        </header>
    );
}