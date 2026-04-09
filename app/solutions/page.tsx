import { Building2 } from "lucide-react";
import { Reveal } from "../../components/reveal";
import { solutionSegments } from "../../lib/constants";

export default function SolutionsPage() {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto w-full max-w-6xl">
                <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">Solutions</p>
                    <h1 className="text-balance mt-3 text-4xl font-semibold text-ink sm:text-5xl">
                        Flexible for universities, institutes, and certification ecosystems.
                    </h1>
                    <p className="mt-4 max-w-2xl text-base text-muted">
                        Adopt one operating layer that adapts to different delivery models and governance needs.
                    </p>
                </Reveal>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {solutionSegments.map((item, index) => (
                        <Reveal key={item.title} delay={index * 0.05}>
                            <article className="h-full rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1">
                                <div className="inline-flex rounded-xl bg-paper p-2.5 text-accent-600">
                                    <Building2 className="h-4 w-4" />
                                </div>
                                <h2 className="mt-4 text-2xl font-semibold text-ink">{item.title}</h2>
                                <p className="mt-2 text-sm text-muted">{item.description}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
