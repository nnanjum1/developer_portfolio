"use client";

import { motion } from "framer-motion";
import { skillCategories } from "../../public/data/skills";

export default function Skills() {
    return (
        <section
            id="skills"
            className="py-24 bg-slate-950"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold">
                        My <span className="text-cyan-400">Skills</span>
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-3xl mx-auto">
                        I work with modern web technologies to build fast,
                        scalable, and responsive applications.
                    </p>
                </motion.div>

                {/* Categories */}

                <div className="space-y-14">

                    {skillCategories.map((category, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: .5 }}
                            viewport={{ once: true }}
                        >

                            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
                                {category.title}
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

                                {category.skills.map((skill, i) => {

                                    const Icon = skill.icon;

                                    return (

                                        <motion.div
                                            key={i}
                                            whileHover={{
                                                scale: 1.06,
                                                y: -5,
                                            }}
                                            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-cyan-400 transition-all duration-300"
                                        >

                                            <Icon
                                                size={42}
                                                className="text-cyan-400"
                                            />

                                            <h4 className="font-semibold">
                                                {skill.name}
                                            </h4>

                                        </motion.div>

                                    );
                                })}

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>
        </section>
    );
}