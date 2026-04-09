"use client";

import { motion } from "framer-motion";
import {
    Building2,
    CircleDollarSign,
    FileCheck2,
    Fingerprint,
    GraduationCap,
    Landmark,
    LibraryBig,
    Users
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const iconMap = {
    Building2,
    CircleDollarSign,
    FileCheck2,
    Fingerprint,
    GraduationCap,
    Landmark,
    LibraryBig,
    Users
} as const;

type ModuleItem = {
    title: string;
    description: string;
    iconKey: keyof typeof iconMap;
};

type ModuleGridProps = {
    title: string;
    subtitle: string;
    modules: readonly ModuleItem[];
};

export function ModuleGrid({ title, subtitle, modules }: ModuleGridProps) {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto w-full max-w-6xl">
                <Reveal>
                    <div className="max-w-3xl">
                        <h2 className="text-balance text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
                        <p className="mt-3 text-base text-muted">{subtitle}</p>
                    </div>
                </Reveal>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {modules.map((item, index) => {
                        const Icon = iconMap[item.iconKey];
                        return (
                            <Reveal key={item.title} delay={index * 0.03}>
                                <motion.article
                                    whileHover={{ y: -6, scale: 1.01 }}
                                    transition={{ duration: 0.26 }}
                                    className="h-full rounded-2xl border border-line bg-white p-5 shadow-card"
                                >
                                    <div className="inline-flex rounded-xl bg-paper p-2.5 text-accent-600">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
                                    <p className="mt-2 text-sm text-muted">{item.description}</p>
                                </motion.article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
