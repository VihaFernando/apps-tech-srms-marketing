import { FeatureCards } from "../../components/feature-cards";
import { ModuleGrid } from "../../components/module-grid";
import { Reveal } from "../../components/reveal";
import { coreModules, featureSections } from "../../lib/constants";

export default function FeaturesPage() {
    return (
        <>
            <section className="px-4 py-14 md:px-6 md:py-20">
                <div className="mx-auto w-full max-w-6xl">
                    <Reveal>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">Features</p>
                        <h1 className="text-balance mt-3 max-w-4xl text-4xl font-semibold text-ink sm:text-5xl">
                            Purpose-built tools for every critical academic and administrative workflow.
                        </h1>
                        <p className="mt-4 max-w-2xl text-base text-muted">
                            Explore high-impact modules designed to reduce manual overhead while improving institutional control.
                        </p>
                    </Reveal>
                </div>
            </section>

            <FeatureCards
                heading="Where teams gain speed"
                subheading="Focused capabilities for operations, quality control, finance, and governance."
                items={featureSections}
            />

            <ModuleGrid
                title="Module ecosystem"
                subtitle="Mix and scale components based on your institution structure and operational priorities."
                modules={coreModules}
            />
        </>
    );
}
