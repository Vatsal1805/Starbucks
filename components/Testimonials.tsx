"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const quotes = [
    {
        text: "The most daring scent I've ever worn. It turns every morning into a ritual. I can't imagine starting my day without it.",
        name: "Priya M.",
        role: "Mindful Living",
    },
    {
        text: "I wore Espresso Noir to a meeting and three people asked what perfume I was wearing. It's confidence in a bottle.",
        name: "Sarah K.",
        role: "Coffee Enthusiast",
    },
    {
        text: "Vanilla Cloud smells exactly like the moment you walk into a Starbucks on a cold morning. Pure nostalgia, pure luxury.",
        name: "James L.",
        role: "Daily Ritual",
    },
];

export default function Testimonials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            ref={ref}
            id="testimonials"
            className="overflow-hidden"
            style={{
                backgroundColor: "#0D1F1B",
                paddingTop: "clamp(80px, 10vw, 140px)",
                paddingBottom: "clamp(80px, 10vw, 140px)",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06, color: "#F5EDD6", marginTop: "-20px" }}
            >
                09
            </span>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <span
                        className="block font-body uppercase mb-3"
                        style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#CBA135" }}
                    >
                        WHAT THEY SAY
                    </span>
                    <h2
                        className="font-display"
                        style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#F5EDD6", fontWeight: 400 }}
                    >
                        Voices of the Ritual
                    </h2>
                </motion.div>

                {/* 3-column grid */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    style={{ gap: "32px" }}
                >
                    {quotes.map((q, i) => (
                        <motion.blockquote
                            key={q.name}
                            className="relative"
                            style={{
                                background: "rgba(13,31,27,0.8)",
                                border: "1px solid rgba(203,161,53,0.2)",
                                borderRadius: "16px",
                                padding: "48px",
                            }}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                delay: 0.15 + i * 0.15,
                                duration: 0.7,
                                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                            }}
                        >
                            {/* Decorative Quote Mark */}
                            <span
                                className="absolute font-display"
                                style={{
                                    top: "20px",
                                    left: "30px",
                                    fontSize: "8rem",
                                    color: "#CBA135",
                                    opacity: 0.25,
                                    lineHeight: "1",
                                    pointerEvents: "none",
                                    userSelect: "none",
                                }}
                            >
                                &ldquo;
                            </span>

                            {/* Quote Text */}
                            <p
                                className="font-accent italic relative"
                                style={{
                                    fontSize: "1.1rem",
                                    lineHeight: "1.9",
                                    color: "#F5EDD6",
                                    marginTop: "40px",
                                }}
                            >
                                &ldquo;{q.text}&rdquo;
                            </p>

                            {/* Attribution */}
                            <footer style={{ marginTop: "24px" }}>
                                <span
                                    className="font-body block"
                                    style={{
                                        fontWeight: 500,
                                        color: "#CBA135",
                                        fontSize: "0.85rem",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {q.name}
                                </span>
                                <span
                                    className="font-body block mt-1"
                                    style={{ fontSize: "0.75rem", color: "rgba(245,237,214,0.3)", letterSpacing: "0.08em", textTransform: "uppercase" }}
                                >
                                    {q.role}
                                </span>
                            </footer>
                        </motion.blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}
