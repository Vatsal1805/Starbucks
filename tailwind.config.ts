import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                midnight: "#0D1F1B",
                forest: "#1E3932",
                gold: "#CBA135",
                mist: "#D4E9E2",
                parchment: "#F5EDD6",
                amber: "#E8C97E",
                black: "#060F0D",
            },
            fontFamily: {
                display: ["var(--font-cormorant)", "Georgia", "serif"],
                body: ["var(--font-dm-sans)", "-apple-system", "sans-serif"],
                accent: ["var(--font-playfair)", "Georgia", "serif"],
            },
            animation: {
                "gradient-flow": "gradientFlow 8s ease infinite",
                "antigravity": "antigravity 4s ease-in-out infinite",
                "marquee": "marqueeScroll 25s linear infinite",
                "particle-float": "particleFloat 3s ease-in-out infinite alternate",
                "steam-rise": "steamRise 3s ease-in-out infinite",
                "scroll-pulse": "scrollPulse 2s ease-in-out infinite",
            },
            keyframes: {
                gradientFlow: {
                    "0%, 100%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                },
                antigravity: {
                    "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
                    "33%": { transform: "translateY(-18px) rotate(1.5deg)" },
                    "66%": { transform: "translateY(-8px) rotate(-1deg)" },
                },
                marqueeScroll: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-50%)" },
                },
                particleFloat: {
                    "0%": { transform: "translate(var(--x), var(--y))", opacity: "0.4" },
                    "100%": { transform: "translate(calc(var(--x) + 12px), calc(var(--y) - 18px))", opacity: "0.8" },
                },
                steamRise: {
                    "0%": { strokeDashoffset: "400", opacity: "0" },
                    "30%": { opacity: "1" },
                    "100%": { strokeDashoffset: "0", opacity: "0" },
                },
                scrollPulse: {
                    "0%, 100%": { opacity: "0.3", transform: "scaleY(1)" },
                    "50%": { opacity: "1", transform: "scaleY(1.3)" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
