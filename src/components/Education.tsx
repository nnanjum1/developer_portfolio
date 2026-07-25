"use client";

import { motion } from "framer-motion";
import { educationData } from "../../public/data/edocation";

export default function Education() {
    return (
        <section
            id="education"
            className="py-24 bg-slate-900"
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold">
                        Educational <span className="text-cyan-400">Qualification</span>
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-3xl mx-auto">
                        My academic journey that shaped my passion for technology,
                        software development, and continuous learning.
                    </p>
                </motion.div>

                {/* Timeline */}

                <div className="relative border-l-2 border-cyan-500 ml-4">

                    {educationData.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 60 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: .5,
                                    delay: index * .2,
                                }}
                                viewport={{ once: true }}
                                className="relative mb-14 pl-10"
                            >

                                {/* Timeline Circle */}

                                <div className="absolute -left-5 top-1 bg-cyan-500 p-2 rounded-full border-4 border-slate-900">

                                    <Icon size={18} />

                                </div>

                                {/* Card */}

                                <div className="bg-slate-800 rounded-2xl p-7 border border-slate-700 hover:border-cyan-400 transition-all duration-300">

                                    <span className="text-cyan-400 text-sm font-semibold">
                                        {item.duration}
                                    </span>

                                    <h3 className="text-2xl font-bold mt-2">
                                        {item.degree}
                                    </h3>

                                    <h4 className="text-lg text-slate-300 mt-2">
                                        {item.institution}
                                    </h4>

                                    <p className="text-cyan-400 font-medium mt-3">
                                        {item.result}
                                    </p>

                                    <p className="text-slate-400 mt-4 leading-7">
                                        {item.description}
                                    </p>

                                </div>

                            </motion.div>

                        );

                    })}

                </div>

            </div>
        </section>
    );
}