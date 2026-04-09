"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { homeHero, stats } from "../lib/constants";

export function Hero() {
    return (
        <section className="relative overflow-hidden px-4 pb-16 pt-14 md:px-6 md:pb-24 md:pt-20">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5"
                    >
                        <span className="h-2 w-2 rounded-full bg-accent-500" />
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                            Built for complex institutions
                        </p>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.1 }}
                        className="text-balance mt-4 text-4xl font-semibold leading-[1.03] text-ink sm:text-5xl lg:text-6xl"
                    >
                        {homeHero.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.2 }}
                        className="mt-5 max-w-xl text-base text-muted sm:text-lg"
                    >
                        {homeHero.subtitle}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.28 }}
                        className="mt-8 flex flex-wrap items-center gap-3"
                    >
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-black"
                        >
                            Book Demo
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/features"
                            className="inline-flex items-center rounded-full border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition hover:scale-[1.02] hover:bg-paper"
                        >
                            Learn More
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="mt-7 flex flex-wrap gap-3 text-xs text-muted"
                    >
                        {stats.map((item) => (
                            <span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1">
                                <Check className="h-3.5 w-3.5 text-accent-500" />
                                <strong className="font-semibold text-ink">{item.value}</strong> {item.label}
                            </span>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.22 }}
                    className="relative"
                >
                    <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-[#fff1cd] blur-2xl" />
                    <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[#d9eeff] blur-2xl" />

                    <div className="relative rounded-[28px] border border-line bg-white p-4 shadow-soft sm:p-5">
                        <div className="rounded-2xl border border-line bg-paper p-4">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">Institution Control Panel</span>
                                <span className="rounded-full bg-white px-2 py-1 text-[10px] font-medium text-accent-600">Live</span>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                {["Admissions", "Exam Queue", "Collections"].map((label, idx) => (
                                    <motion.div
                                        key={label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.35 + idx * 0.12 }}
                                        className="rounded-xl border border-line bg-white p-3"
                                    >
                                        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{label}</p>
                                        <p className="mt-2 text-xl font-semibold text-ink">
                                            {idx === 0 ? "1,284" : idx === 1 ? "326" : "$248k"}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-3 rounded-xl border border-line bg-white p-3">
                                <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Workflow Status</p>
                                <div className="mt-2 grid gap-2">
                                    {[
                                        { label: "Student Registration", value: 94 },
                                        { label: "Exam Publishing", value: 88 },
                                        { label: "Payment Reconciliation", value: 91 }
                                    ].map((item) => (
                                        <div key={item.label}>
                                            <div className="mb-1 flex items-center justify-between text-xs">
                                                <span className="text-muted">{item.label}</span>
                                                <span className="font-medium text-ink">{item.value}%</span>
                                            </div>
                                            <div className="h-1.5 rounded-full bg-paper">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.value}%` }}
                                                    transition={{ duration: 0.85, delay: 0.45 }}
                                                    className="h-full rounded-full bg-accent-500"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
