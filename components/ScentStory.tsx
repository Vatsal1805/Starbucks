"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const words = [
    { text: "A SCENT", size: "clamp(1.2rem, 2.5vw, 2rem)", weight: 300, color: "#F5EDD6", tracking: "0.15em" },
    { text: "IS A", size: "clamp(1.5rem, 3vw, 2.5rem)", weight: 300, color: "rgba(245,237,214,0.5)", tracking: "0.12em" },
    { text: "MEMORY", size: "clamp(2.5rem, 6vw, 5.5rem)", weight: 700, color: "#CBA135", tracking: "0", italic: true },
    { text: "YOU CAN", size: "clamp(1.2rem, 2.5vw, 2rem)", weight: 300, color: "#F5EDD6", tracking: "0.15em" },
    { text: "WEAR", size: "clamp(3.5rem, 9vw, 8rem)", weight: 700, color: "#F5EDD6", tracking: "-0.02em" },
];

export default function ScentStory() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const leaf1Y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
    const leaf2Y = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);
    const leaf3X = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

    return (
        <section
            ref={sectionRef}
            id="story"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
                backgroundColor: "#060F0D",
                padding: "clamp(80px, 10vw, 140px) 24px",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06, color: "#F5EDD6" }}
            >
                06
            </span>

            {/* Parallax Botanicals */}
            <motion.div
                className="absolute top-[10%] left-[5%] w-48 h-48 rounded-[50%_0_50%_0] rotate-[30deg]"
                style={{ y: leaf1Y, backgroundColor: "#1E3932", opacity: 0.04 }}
            />
            <motion.div
                className="absolute bottom-[15%] right-[10%] w-36 h-36 rounded-[50%_0_50%_0] -rotate-[20deg]"
                style={{ y: leaf2Y, backgroundColor: "#CBA135", opacity: 0.04 }}
            />
            <motion.div
                className="absolute top-[50%] right-[20%] w-24 h-24 rounded-[50%_0_50%_0] rotate-[60deg]"
                style={{ x: leaf3X, backgroundColor: "#1E3932", opacity: 0.04 }}
            />

            {/* Content */}
            <div className="relative z-10 max-w-4xl text-center">
                <motion.span
                    className="block font-body uppercase mb-12"
                    style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#CBA135" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    THE PHILOSOPHY
                </motion.span>

                {/* Typographic Headline */}
                <div className="mb-12">
                    {words.map((word, i) => (
                        <motion.span
                            key={i}
                            className="block font-display uppercase leading-tight"
                            style={{
                                fontSize: word.size,
                                fontWeight: word.weight,
                                color: word.color,
                                letterSpacing: word.tracking,
                                fontStyle: word.italic ? "italic" : "normal",
                                fontFamily: word.italic ? "var(--font-playfair), Georgia, serif" : undefined,
                            }}
                            initial={{ opacity: 0, y: 45 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                delay: 0.2 + i * 0.12,
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                            }}
                        >
                            {word.text}
                        </motion.span>
                    ))}
                </div>

                <motion.p
                    className="font-body max-w-xl mx-auto leading-relaxed mb-14"
                    style={{
                        fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)",
                        color: "rgba(245,237,214,0.45)",
                        lineHeight: "1.85",
                    }}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    We didn&apos;t create a perfume. We captured rituals. The ceremony of
                    the first morning brew. The comfort of something warm in cold hands.
                    The pause before the day begins. Starbucks Senses is what those
                    moments smell like.
                </motion.p>

                {/* Gold Divider */}
                <motion.div
                    className="w-24 h-px mx-auto mb-14"
                    style={{ backgroundColor: "#CBA135" }}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{
                        delay: 1.2,
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    }}
                />

                {/* Stats */}
                <motion.div
                    className="flex justify-center gap-14 md:gap-24"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.4, duration: 0.7 }}
                >
                    {[
                        { num: "3", label: "Signatures" },
                        { num: "47", label: "Natural Ingredients" },
                        { num: "1", label: "Ritual" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <span
                                className="block font-display font-semibold"
                                style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#CBA135" }}
                            >
                                {stat.num}
                            </span>
                            <span
                                className="font-body uppercase"
                                style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(245,237,214,0.35)" }}
                            >
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
