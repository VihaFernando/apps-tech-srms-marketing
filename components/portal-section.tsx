"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";

type PortalCard = {
    title: string;
    description: string;
    badge: string;
};

type PortalSectionProps = {
    title: string;
    subtitle: string;
    portals: PortalCard[];
};

export function PortalSection({ title, subtitle, portals }: PortalSectionProps) {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-8">
                <Reveal>
                    <h2 className="text-balance text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
                    <p className="mt-3 max-w-2xl text-base text-muted">{subtitle}</p>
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
                    className="mt-8 grid gap-4 lg:grid-cols-5"
                >
                    {portals.map((portal) => (
                        <motion.article
                            key={portal.title}
                            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.45 }}
                            whileHover={{ y: -4 }}
                            className="rounded-2xl border border-line bg-paper p-4"
                        >
                            <span className="rounded-full bg-white px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-accent-600">
                                {portal.badge}
                            </span>
                            <h3 className="mt-3 text-base font-semibold text-ink">{portal.title}</h3>
                            <p className="mt-2 text-sm text-muted">{portal.description}</p>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
