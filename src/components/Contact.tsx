"use client";

import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageCircle,
} from "lucide-react";

import { useState } from "react";
import { toast } from "react-hot-toast";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (data.success) {
                toast.success(data.message || "Message sent successfully!");

                setForm({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                });
            } else {
                toast.error(data.message || "Failed to send message.");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong.");
        }

        setLoading(false);
    };

    return (
        <section
            id="contact"
            className="py-24 bg-slate-900"
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold">
                        Get In <span className="text-cyan-400">Touch</span>
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
                        I'm always open to discussing new opportunities,
                        collaborations, or innovative project ideas.
                        Feel free to contact me anytime.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Info */}

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex gap-5 items-start">
                            <div className="bg-cyan-500/10 p-4 rounded-xl">
                                <Mail className="text-cyan-400" />
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold">Email</h3>

                                <a
                                    href="mailto:najmunnanjum121@gmail.com"
                                    className="text-slate-400 mt-1 block hover:text-cyan-400 transition"
                                >
                                    najmunnanjum121@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-5 items-start">
                            <div className="bg-cyan-500/10 p-4 rounded-xl">
                                <Phone className="text-cyan-400" />
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold">Phone</h3>

                                <a
                                    href="tel:+8801746710577"
                                    className="text-slate-400 mt-1 block hover:text-cyan-400 transition"
                                >
                                    +880 1746-710577
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-5 items-start">
                            <div className="bg-cyan-500/10 p-4 rounded-xl">
                                <MessageCircle className="text-cyan-400" />
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold">WhatsApp</h3>

                                <a
                                    href="https://wa.me/8801746710577"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-slate-400 mt-1 block hover:text-cyan-400 transition"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-5 items-start">
                            <div className="bg-cyan-500/10 p-4 rounded-xl">
                                <MapPin className="text-cyan-400" />
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold">Location</h3>

                                <p className="text-slate-400 mt-1">
                                    Sylhet, Bangladesh
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}

                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-slate-800 p-8 rounded-2xl border border-slate-700 space-y-6"
                    >
                        <input
                            type="text"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={(e) =>
                                setForm({ ...form, subject: e.target.value })
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                        />

                        <textarea
                            rows={6}
                            placeholder="Write your message..."
                            value={form.message}
                            onChange={(e) =>
                                setForm({ ...form, message: e.target.value })
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 resize-none"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:opacity-70 disabled:cursor-not-allowed transition py-4 rounded-xl font-semibold flex justify-center items-center gap-2"
                        >
                            <Send size={20} />

                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}