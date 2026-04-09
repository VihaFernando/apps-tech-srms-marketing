"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type CTASectionProps = {
    title: string;
    description: string;
    primary: string;
    secondary: string;
};

export function CTASection({ title, description, primary, secondary }: CTASectionProps) {
    return (
        <section className="px-4 py-14 md:px-6 md:py-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
                className="mx-auto w-full max-w-6xl overflow-hidden rounded-[30px] border border-line bg-haze p-8 shadow-soft md:p-12"
            >
                <div className="max-w-3xl">
                    <h2 className="text-balance text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
                    <p className="mt-4 text-base text-muted md:text-lg">{description}</p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                        href="/contact"
                        className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02]"
                    >
                        {primary}
                    </Link>
                    <Link
                        href="/features"
                        className="inline-flex items-center rounded-full border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition hover:scale-[1.02]"
                    >
                        {secondary}
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
