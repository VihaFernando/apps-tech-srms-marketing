"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navLinks } from "../lib/constants";
import { useState } from "react";

export function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
                <Link href="/" className="flex items-center" aria-label="Apps Technologies home">
                    <Image
                        src="/apps-technologies-logo-with-slogan.png"
                        alt="Apps Technologies"
                        width={260}
                        height={70}
                        priority
                        className="h-10 w-auto md:h-12"
                    />
                </Link>

                <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink md:hidden"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Toggle menu"
                >
                    <Menu className="h-4 w-4" />
                </button>

                <nav className="hidden items-center gap-2 md:flex">
                    {navLinks.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`rounded-full px-4 py-2 text-sm transition ${active ? "bg-ink text-white" : "text-muted hover:bg-paper hover:text-ink"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Theme toggle removed for now */}
            </div>

            {open ? (
                <div className="border-t border-line bg-white px-4 pb-4 pt-2 md:hidden">
                    <div className="space-y-2">
                        {navLinks.map((item) => {
                            const active = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className={`block rounded-xl px-4 py-2 text-sm ${active ? "bg-ink text-white" : "bg-paper text-ink"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                    {/* Theme toggle removed for now */}
                </div>
            ) : null}
        </header>
    );
}
