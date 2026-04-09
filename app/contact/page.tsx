import { Mail, PhoneCall } from "lucide-react";
import { Reveal } from "../../components/reveal";
import { contactHighlights } from "../../lib/constants";

export default function ContactPage() {
    return (
        <section className="px-4 py-14 md:px-6 md:py-20">
            <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1fr_1.05fr]">
                <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">Book A Demo</p>
                    <h1 className="text-balance mt-3 text-4xl font-semibold text-ink sm:text-5xl">
                        Let us map your institution workflow in one session.
                    </h1>
                    <p className="mt-4 max-w-xl text-base text-muted">
                        Share your current process and we will show a practical rollout path for operations, exams, finance, and governance.
                    </p>

                    <div className="mt-7 space-y-3">
                        {contactHighlights.map((item, index) => (
                            <Reveal key={item} delay={index * 0.04}>
                                <div className="rounded-2xl border border-line bg-white px-4 py-3 text-sm text-ink shadow-card">{item}</div>
                            </Reveal>
                        ))}
                    </div>

                    <div className="mt-7 space-y-2 text-sm text-muted">
                        <p className="inline-flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            support@appstechnologies.lk
                        </p>
                        <p className="inline-flex items-center gap-2">
                            <PhoneCall className="h-4 w-4" />
                            +94 77 728 9814
                        </p>
                    </div>
                </Reveal>

                <Reveal>
                    <form className="rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-8">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="text-sm text-muted">
                                First Name
                                <input
                                    type="text"
                                    className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent-500"
                                    placeholder="Alex"
                                />
                            </label>
                            <label className="text-sm text-muted">
                                Last Name
                                <input
                                    type="text"
                                    className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent-500"
                                    placeholder="Perera"
                                />
                            </label>
                        </div>

                        <label className="mt-4 block text-sm text-muted">
                            Work Email
                            <input
                                type="email"
                                className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent-500"
                                placeholder="you@institution.edu"
                            />
                        </label>

                        <label className="mt-4 block text-sm text-muted">
                            Institution Name
                            <input
                                type="text"
                                className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent-500"
                                placeholder="Global Institute"
                            />
                        </label>

                        <label className="mt-4 block text-sm text-muted">
                            Message
                            <textarea
                                rows={4}
                                className="mt-2 w-full resize-none rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent-500"
                                placeholder="Tell us your biggest operations challenge."
                            />
                        </label>

                        <button
                            type="submit"
                            className="mt-6 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02]"
                        >
                            Request Demo
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
