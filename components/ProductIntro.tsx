"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function ProductIntro() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

    return (
        <section
            ref={sectionRef}
            id="intro"
            className="relative overflow-hidden"
            style={{
                backgroundColor: "#F5EDD6",
                color: "#0D1F1B",
                minHeight: "100vh",
                display: "grid",
                alignItems: "center",
                padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06 }}
            >
                04
            </span>

            <div className="max-w-[1440px] mx-auto w-full">
                <div
                    className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] items-center"
                    style={{ gap: "clamp(40px, 6vw, 80px)" }}
                >
                    {/* ── Left Text Column ────────── */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span
                                className="font-display font-medium"
                                style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", color: "#CBA135" }}
                            >
                                SENSES
                            </span>
                            <span
                                className="font-body uppercase"
                                style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(30,57,50,0.5)" }}
                            >
                                NEW COLLECTION
                            </span>
                        </div>

                        <h2 className="font-display leading-[0.95] mb-12">
                            <span className="block font-semibold" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", letterSpacing: "0.04em" }}>
                                THE
                            </span>
                            {/* Pixel-blur reveal */}
                            <span className="block">
                                {"SCENT".split("").map((char, i) => (
                                    <motion.span
                                        key={i}
                                        className="inline-block font-accent italic font-bold"
                                        style={{ fontSize: "clamp(3rem, 7vw, 7rem)", color: "#1E3932", willChange: "opacity, filter" }}
                                        initial={{ opacity: 0, filter: "blur(12px)", y: 15 }}
                                        animate={isInView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
                                        transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </span>
                            <span className="block font-light" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", letterSpacing: "0.03em" }}>
                                OF DARK
                            </span>
                            <span className="block font-semibold" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", letterSpacing: "0.03em" }}>
                                ROAST
                            </span>
                        </h2>

                        <p
                            className="font-body max-w-md mb-10"
                            style={{ fontSize: "1.05rem", color: "rgba(13,31,27,0.55)", lineHeight: "1.9" }}
                        >
                            Starbucks Senses is born from the belief that fragrance, like
                            coffee, is a deeply personal ritual. Each bottle captures a
                            moment — the first sip of espresso at dawn, the warmth of
                            vanilla on a winter afternoon, the calm of matcha in morning
                            stillness.
                        </p>

                        <motion.a
                            href="#story"
                            className="inline-block font-body font-semibold pb-1"
                            style={{ fontSize: "0.95rem", color: "#CBA135", borderBottom: "1px solid #CBA135", letterSpacing: "0.06em" }}
                            whileHover={{ x: 6, color: "#1E3932", borderColor: "#1E3932" }}
                            transition={{ duration: 0.3 }}
                        >
                            Explore The Story →
                        </motion.a>
                    </motion.div>

                    {/* ── Right Image Column (Editorial Framed) ── */}
                    <motion.div
                        className="relative flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                        {/* Editorial frame wrapper */}
                        <div
                            className="relative w-full"
                            style={{ maxWidth: "520px" }}
                        >
                            {/* Corner accent: top-left */}
                            <div
                                className="absolute pointer-events-none"
                                style={{
                                    top: "-12px",
                                    left: "-12px",
                                    width: "30px",
                                    height: "30px",
                                    borderTop: "1px solid rgba(203,161,53,0.6)",
                                    borderLeft: "1px solid rgba(203,161,53,0.6)",
                                    zIndex: 10,
                                }}
                            />
                            {/* Corner accent: bottom-right */}
                            <div
                                className="absolute pointer-events-none"
                                style={{
                                    bottom: "-12px",
                                    right: "-12px",
                                    width: "30px",
                                    height: "30px",
                                    borderBottom: "1px solid rgba(203,161,53,0.6)",
                                    borderRight: "1px solid rgba(203,161,53,0.6)",
                                    zIndex: 10,
                                }}
                            />

                            {/* Image with dark editorial background */}
                            <div
                                className="relative overflow-hidden"
                                style={{
                                    borderRadius: "4px",
                                    backgroundColor: "#0D1F1B",
                                    boxShadow: "0 40px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(203,161,53,0.15)",
                                }}
                            >
                                {/* Subtle radial glow inside */}
                                <div
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background: "radial-gradient(ellipse at 50% 60%, rgba(30,57,50,0.6) 0%, transparent 70%)",
                                    }}
                                />
                                <Image
                                    src="https://i.ibb.co/mCgvxcWt/hero-bottle.jpg"
                                    alt="Starbucks Senses perfume bottle — editorial product photograph"
                                    width={520}
                                    height={650}
                                    loading="lazy"
                                    unoptimized
                                    className="block relative z-[1]"
                                    style={{
                                        width: "100%",
                                        height: "620px",
                                        objectFit: "contain",
                                        padding: "32px 24px",
                                    }}
                                    sizes="(max-width: 768px) 100vw, 520px"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
