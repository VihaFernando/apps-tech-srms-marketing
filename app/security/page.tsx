import { Lock } from "lucide-react";
import { Reveal } from "../../components/reveal";
import { securityPillars } from "../../lib/constants";

export default function SecurityPage() {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto w-full max-w-6xl">
                <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">Security And Governance</p>
                    <h1 className="text-balance mt-3 max-w-4xl text-4xl font-semibold text-ink sm:text-5xl">
                        Enterprise-grade control, visibility, and traceability across institutional workflows.
                    </h1>
                    <p className="mt-4 max-w-2xl text-base text-muted">
                        Protect sensitive operations with role-aware access, clear activity records, and resilient admin controls.
                    </p>
                </Reveal>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {securityPillars.map((pillar, index) => (
                        <Reveal key={pillar} delay={index * 0.05}>
                            <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
                                <div className="inline-flex rounded-xl bg-paper p-2.5 text-accent-600">
                                    <Lock className="h-4 w-4" />
                                </div>
                                <p className="mt-3 text-base font-medium text-ink">{pillar}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
