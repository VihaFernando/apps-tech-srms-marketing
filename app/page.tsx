import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Hero } from "../components/hero";
import { FeatureCards } from "../components/feature-cards";
import { ModuleGrid } from "../components/module-grid";
import { PortalSection } from "../components/portal-section";
import { CTASection } from "../components/cta-section";
import { Reveal } from "../components/reveal";
import {
    coreModules,
    ctaContent,
    differentiators,
    painPoints,
    portalCards,
    solutionFlow,
    trustLine
} from "../lib/constants";

export default function HomePage() {
    return (
        <>
            <Hero />

            <FeatureCards
                heading="Why institutions outgrow legacy systems"
                subheading="Critical workflows become fragile when data, teams, and decisions live in separate tools."
                items={painPoints}
            />

            <section className="px-4 py-14 md:px-6 md:py-20">
                <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-10">
                    <Reveal>
                        <p className="text-xs font-semibold uppercase tracking-[0.17em] text-accent-600">Solution Flow</p>
                        <h2 className="mt-3 text-balance text-3xl font-semibold text-ink sm:text-4xl">
                            One platform. Total academic and operational control.
                        </h2>
                    </Reveal>

                    <div className="mt-8 grid gap-3 md:grid-cols-5">
                        {solutionFlow.map((step, index) => (
                            <Reveal key={step} delay={index * 0.05}>
                                <div className="group flex h-full items-center justify-between rounded-2xl border border-line bg-paper px-4 py-4 transition hover:bg-white">
                                    <span className="text-sm font-medium text-ink">{step}</span>
                                    <ArrowRight className="h-4 w-4 text-muted transition group-hover:text-accent-600" />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <ModuleGrid
                title="Core modules built for operational depth"
                subtitle="High-frequency academic workflows, payment tracking, and governance controls in one modular layer."
                modules={coreModules}
            />

            <PortalSection
                title="Five dedicated portals. One connected ecosystem."
                subtitle="Every user group gets a focused interface with the exact workflows and visibility they need."
                portals={portalCards}
            />

            <section className="px-4 py-14 md:px-6 md:py-20">
                <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-8">
                    <Reveal>
                        <h2 className="text-balance text-3xl font-semibold text-ink sm:text-4xl">What makes it different</h2>
                        <p className="mt-3 max-w-2xl text-base text-muted">
                            Built for institutions that run complex exam operations, finance workflows, and compliance-heavy processes.
                        </p>
                    </Reveal>

                    <div className="mt-6 grid gap-3 md:grid-cols-2">
                        {differentiators.map((item, index) => (
                            <Reveal key={item} delay={index * 0.04}>
                                <div className="rounded-2xl border border-line bg-paper p-4 text-sm text-ink">{item}</div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title={ctaContent.title}
                description={ctaContent.description}
                primary={ctaContent.primary}
                secondary={ctaContent.secondary}
            />

            <section className="px-4 pb-16 md:px-6 md:pb-24">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 text-sm text-muted shadow-card">
                    <span>{trustLine}</span>
                    <Link href="/contact" className="font-medium text-accent-600 transition hover:text-accent-500">
                        Talk to our team
                    </Link>
                </div>
            </section>
        </>
    );
}
