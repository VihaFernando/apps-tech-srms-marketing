import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { ThemeProvider } from "../providers/theme-provider";
import "../styles/globals.css";

const heading = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-heading",
    display: "swap"
});

const body = Poppins({
    subsets: ["latin"],
    variable: "--font-body",
    weight: ["400", "500", "600", "700"],
    display: "swap"
});

export const metadata: Metadata = {
    title: "Unified Academic Operations Platform | Apps Technologies",
    description:
        "A modern SaaS platform for academic operations, exam control, finance visibility, and institutional governance."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${heading.variable} ${body.variable} page-shell`}>
                <ThemeProvider>
                    <div className="min-h-screen">
                        <Navbar />
                        <main>{children}</main>
                        <Footer />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
