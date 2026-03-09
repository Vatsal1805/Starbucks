"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
    { icon: "✦", num: "01", title: "THE SCENT FIND", body: "Each scent was developed alongside Starbucks master blenders using real beverage ingredients. Barista-crafted formulas born from decades of flavor expertise." },
    { icon: "◆", num: "02", title: "LIMITED EDITION", body: "Only 10,000 bottles of each fragrance produced globally. Once gone, they're gone forever. Each bottle individually numbered." },
    { icon: "❋", num: "03", title: "SUSTAINABLY SOURCED", body: "Every ingredient is ethically sourced from Starbucks farmer partnership communities across 30+ origins worldwide." },
    { icon: "∞", num: "04", title: "LONG-LASTING", body: "Eau de Parfum concentration. 12+ hours of evolving scent that deepens throughout the day. Morning to midnight." },
];

export default function ValueProps() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            ref={ref}
            className="relative overflow-hidden"
            style={{
                backgroundColor: "#F5EDD6",
                paddingTop: "clamp(80px, 10vw, 140px)",
                paddingBottom: "clamp(80px, 10vw, 140px)",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06, color: "#0D1F1B" }}
            >
                08
            </span>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-left">
                {/* Header Block */}
                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                >
                    <span
                        className="block font-body uppercase mb-4"
                        style={{
                            fontSize: "0.8rem",
                            letterSpacing: "0.2em",
                            color: "#CBA135",
                        }}
                    >
                        THE DIFFERENCE
                    </span>
                    <h2
                        className="font-display leading-tight mb-4"
                        style={{
                            fontSize: "clamp(2.5rem, 4vw, 4rem)",
                            fontWeight: 600,
                            color: "#0D1F1B",
                        }}
                    >
                        Why Starbucks Senses
                    </h2>
                    <p
                        className="font-accent italic"
                        style={{
                            fontSize: "1.2rem",
                            color: "rgba(13,31,27,0.6)",
                            marginBottom: "0",
                        }}
                    >
                        Crafted differently. Worn unforgettably.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "32px" }}>
                    {cards.map((card, i) => (
                        <motion.div
                            key={card.num}
                            className="relative"
                            style={{
                                background: "rgba(13,31,27,0.08)",
                                border: "1px solid rgba(203,161,53,0.25)",
                                borderRadius: "16px",
                                padding: "48px 40px",
                                minHeight: "220px",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                transition: "border-color 0.4s, background-color 0.4s, transform 0.4s, box-shadow 0.4s",
                            }}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                delay: i * 0.12,
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                            }}
                            whileHover={{
                                borderColor: "#CBA135",
                                backgroundColor: "rgba(13,31,27,0.12)",
                                y: -4,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                            }}
                        >
                            {/* Gold Number */}
                            <span
                                className="absolute top-6 right-8 font-display font-light leading-none select-none pointer-events-none"
                                style={{ fontSize: "3rem", opacity: 0.3, color: "#CBA135" }}
                            >
                                {card.num}
                            </span>

                            {/* Gold Icon */}
                            <span className="block mb-5" style={{ fontSize: "1.6rem", color: "#CBA135" }}>
                                {card.icon}
                            </span>

                            <h3
                                className="font-display mb-4"
                                style={{
                                    fontSize: "1.4rem",
                                    fontWeight: 500,
                                    color: "#0D1F1B",
                                    letterSpacing: "0.06em",
                                }}
                            >
                                {card.title}
                            </h3>
                            <p
                                className="font-body"
                                style={{
                                    fontSize: "0.95rem",
                                    fontWeight: 300,
                                    color: "#2A3A35",
                                    lineHeight: "1.7",
                                    maxWidth: "340px",
                                }}
                            >
                                {card.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
