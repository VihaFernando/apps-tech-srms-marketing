import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./providers/**/*.{ts,tsx}",
        "./lib/**/*.{ts,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                paper: "#f7f8fa",
                ink: "#14171f",
                muted: "#5f6776",
                line: "#e9ecf2",
                glow: "#dff2ff",
                accent: {
                    50: "#f2f9ff",
                    100: "#d7edff",
                    500: "#0f6fff",
                    600: "#005be5"
                }
            },
            boxShadow: {
                soft: "0 10px 35px -18px rgba(19, 35, 62, 0.22)",
                card: "0 10px 28px -20px rgba(19, 35, 62, 0.2)"
            },
            borderRadius: {
                xl: "1rem",
                "2xl": "1.3rem"
            },
            backgroundImage: {
                haze: "radial-gradient(80% 80% at 15% 10%, #fff4d7 0%, rgba(255, 244, 215, 0) 60%), radial-gradient(80% 80% at 90% 20%, #dff3ff 0%, rgba(223, 243, 255, 0) 58%), linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)"
            }
        }
    },
    plugins: []
};

export default config;
