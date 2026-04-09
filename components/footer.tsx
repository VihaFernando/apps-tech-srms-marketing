import Link from "next/link";
import Image from "next/image";

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-line bg-white">
            <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 md:grid-cols-2 md:px-6">
                <div>
                    <Image
                        src="/apps-technologies-logo-with-slogan.png"
                        alt="Apps Technologies"
                        width={260}
                        height={70}
                        className="h-12 w-auto"
                    />
                    <p className="mt-3 max-w-md text-sm text-muted">
                        Unified Academic Operations Platform for high-performing education teams.
                    </p>
                    <div className="mt-4 space-y-1 text-sm text-muted">
                        <p>+94 77 728 9814</p>
                        <p>support@appstechnologies.lk</p>
                    </div>
                </div>

                <div className="flex items-start gap-5 text-sm text-muted md:justify-end">
                    <Link href="/features" className="transition hover:text-ink">
                        Features
                    </Link>
                    <Link href="/solutions" className="transition hover:text-ink">
                        Solutions
                    </Link>
                    <Link href="/security" className="transition hover:text-ink">
                        Security
                    </Link>
                    <Link href="/contact" className="transition hover:text-ink">
                        Contact
                    </Link>
                </div>
            </div>

            <div className="border-t border-line">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 text-xs text-muted md:px-6">
                    <span>© {year} Apps Technologies (PVT) LTD</span>
                    <span>All rights reserved.</span>
                </div>
            </div>
        </footer>
    );
}
