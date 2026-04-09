"use client";

import { motion } from "framer-motion";
import {
    BookOpen,
    BriefcaseBusiness,
    ChartColumnBig,
    CircleDollarSign,
    FileCheck2,
    GraduationCap,
    ScanSearch,
    ShieldCheck
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const iconMap = {
    BookOpen,
    BriefcaseBusiness,
    ChartColumnBig,
    CircleDollarSign,
    FileCheck2,
    GraduationCap,
    ScanSearch,
    ShieldCheck
} as const;

type CardItem = {
    title: string;
    description: string;
    iconKey: keyof typeof iconMap;
};

type FeatureCardsProps = {
    heading: string;
    subheading: string;
    items: readonly CardItem[];
};

export function FeatureCards({ heading, subheading, items }: FeatureCardsProps) {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto w-full max-w-6xl">
                <Reveal>
                    <div className="max-w-3xl">
                        <h2 className="text-balance text-3xl font-semibold text-ink sm:text-4xl">{heading}</h2>
                        <p className="mt-3 text-base text-muted">{subheading}</p>
                    </div>
                </Reveal>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.08
                            }
                        }
                    }}
                    className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
                >
                    {items.map((item) => {
                        const Icon = iconMap[item.iconKey];
                        return (
                            <motion.article
                                key={item.title}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    show: { opacity: 1, y: 0 }
                                }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: -4, scale: 1.01 }}
                                className="rounded-2xl border border-line bg-white p-5 shadow-card"
                            >
                                <div className="inline-flex rounded-xl bg-accent-50 p-2.5 text-accent-600">
                                    <Icon className="h-4 w-4" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
                                <p className="mt-2 text-sm text-muted">{item.description}</p>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
