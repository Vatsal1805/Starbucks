"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useMouse3D } from "@/hooks/useMouse3D";

/* ─── Particle config ─────────────────────── */
const particles = [
    { x: -180, y: -120, delay: 0, size: 5, dur: 3.2 },
    { x: 160, y: -140, delay: 0.5, size: 7, dur: 3.8 },
    { x: -130, y: 60, delay: 1.0, size: 4, dur: 3.0 },
    { x: 190, y: 30, delay: 1.5, size: 6, dur: 4.0 },
    { x: -80, y: -200, delay: 2.0, size: 5, dur: 3.5 },
    { x: 120, y: 120, delay: 2.5, size: 8, dur: 3.3 },
    { x: -200, y: -30, delay: 0.3, size: 4, dur: 3.7 },
    { x: 70, y: -180, delay: 0.8, size: 6, dur: 4.2 },
    { x: -50, y: 150, delay: 1.3, size: 5, dur: 3.1 },
    { x: 210, y: -70, delay: 1.8, size: 7, dur: 3.9 },
    { x: -160, y: 100, delay: 2.3, size: 4, dur: 3.4 },
    { x: 50, y: 160, delay: 2.8, size: 5, dur: 4.1 },
];

const fadeUp = (delay: number) => ({
    hidden: { y: 80, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            delay,
            duration: 1,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
    },
});

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const { rotateX, rotateY, glowX, glowY, steamX, steamY, particlesX, particlesY } =
        useMouse3D(heroRef);
    const isInView = useInView(heroRef, { once: true });

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-visible"
        >
            {/* Animated Gradient Background */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(135deg, #060F0D, #0D1F1B, #1E3932, #0D1F1B, #060F0D)",
                    backgroundSize: "400% 400%",
                    animation: "gradientFlow 8s ease infinite",
                }}
            />

            {/* Radial Glow */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                    x: glowX,
                    y: glowY,
                    background:
                        "radial-gradient(circle, rgba(30,57,50,0.9) 0%, transparent 70%)",
                }}
            />

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 pt-28 md:pt-32">
                {/* ── Bottle: The Star ──────────────── */}
                <div className="flex justify-center mb-4 md:mb-0">
                    <div
                        className="relative z-20"
                        style={{ width: "clamp(220px, 35vw, 480px)", minWidth: "220px" }}
                    >
                        {/* Steam */}
                        <motion.div
                            className="absolute -top-20 left-1/2 -translate-x-1/2 w-24 h-48 pointer-events-none z-30"
                            style={{ x: steamX, y: steamY }}
                        >
                            <svg viewBox="0 0 100 220" className="w-full h-full" preserveAspectRatio="none">
                                <path className="steam-path" d="M50,220 Q25,160 50,110 Q75,60 50,0" fill="none" stroke="rgba(203,161,53,0.18)" strokeWidth="2" />
                                <path className="steam-path steam-path-2" d="M38,220 Q62,150 38,90 Q14,35 38,0" fill="none" stroke="rgba(203,161,53,0.12)" strokeWidth="1.5" />
                                <path className="steam-path steam-path-3" d="M62,220 Q38,170 62,130 Q86,70 62,0" fill="none" stroke="rgba(203,161,53,0.14)" strokeWidth="1" />
                            </svg>
                        </motion.div>

                        {/* 3D Bottle */}
                        <div style={{ perspective: "1200px" }}>
                            <motion.div style={{ rotateY, rotateX, transformStyle: "preserve-3d", willChange: "transform" }}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.7 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                                >
                                    <div style={{ animation: "antigravity 4s ease-in-out infinite" }}>
                                        <Image
                                            src="/hero-bottle.png"
                                            alt="Starbucks Senses luxury perfume bottle"
                                            width={480}
                                            height={640}
                                            priority
                                            unoptimized
                                            className="w-full h-auto"
                                            style={{ filter: "drop-shadow(0 40px 80px rgba(203,161,53,0.35))", minWidth: "220px" }}
                                            sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 420px"
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* Ground Shadow */}
                        <div
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-6 opacity-50 pointer-events-none"
                            style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.5), transparent 70%)", filter: "blur(12px)" }}
                        />

                        {/* Particles */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] pointer-events-none z-30"
                            style={{ x: particlesX, y: particlesY }}
                        >
                            {particles.map((p, i) => (
                                <motion.span
                                    key={i}
                                    className="particle"
                                    initial={{ opacity: 0 }}
                                    animate={isInView ? { opacity: [0.3, 0.8, 0.3] } : {}}
                                    transition={{ delay: 1.2 + i * 0.08, duration: p.dur, repeat: Infinity, ease: "easeInOut" }}
                                    style={{
                                        width: p.size,
                                        height: p.size,
                                        transform: `translate(${p.x}px, ${p.y}px)`,
                                        animation: `particleFloat ${p.dur}s ${p.delay}s ease-in-out infinite alternate`,
                                    }}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* ── Typography Row: BOTTLED.  BREWED. ── */}
                <div className="flex items-center justify-center gap-4 md:gap-8 lg:gap-12 -mt-20 md:-mt-28 lg:-mt-36 relative z-10">
                    <motion.span
                        className="font-display font-light uppercase leading-[0.85] tracking-[-0.02em]"
                        style={{ fontSize: "clamp(2.5rem, 7vw, 8rem)", color: "#F5EDD6" }}
                        variants={fadeUp(0.2)}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        BOTTLED.
                    </motion.span>

                    {/* Spacer for bottle overlap */}
                    <div style={{ width: "clamp(180px, 28vw, 360px)", flexShrink: 0 }} />

                    <motion.span
                        className="font-display font-light uppercase leading-[0.85] tracking-[-0.02em]"
                        style={{ fontSize: "clamp(2.5rem, 7vw, 8rem)", color: "#F5EDD6" }}
                        variants={fadeUp(0.35)}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        BREWED.
                    </motion.span>
                </div>

                {/* ── WORN. centered below ───────────── */}
                <motion.div
                    className="text-center mt-2 md:mt-0"
                    variants={fadeUp(0.5)}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    <span
                        className="font-display font-bold uppercase leading-[0.85] tracking-[-0.03em] block"
                        style={{ fontSize: "clamp(4rem, 12vw, 13rem)", color: "#F5EDD6" }}
                    >
                        WORN.
                    </span>
                </motion.div>
            </div>

            {/* ── Sub / CTA ────────────────────────── */}
            <motion.div
                className="relative z-10 text-center px-6 pb-28 pt-8 md:pt-6"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9, duration: 0.8 }}
            >
                <p
                    className="font-body max-w-lg mx-auto mb-10 leading-relaxed tracking-wide"
                    style={{ fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)", color: "rgba(245,237,214,0.55)" }}
                >
                    The world&apos;s first luxury fragrance collection
                    <br className="hidden sm:block" />
                    inspired by the art of coffee.
                </p>
                <div className="flex gap-6 justify-center flex-wrap">
                    <motion.a
                        href="#collection"
                        className="inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.12em] uppercase font-semibold"
                        style={{ backgroundColor: "#CBA135", color: "#0D1F1B" }}
                        whileHover={{ boxShadow: "0 12px 50px rgba(203,161,53,0.4)", scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Shop Collection
                    </motion.a>
                    <motion.a
                        href="#story"
                        className="inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.12em] uppercase font-medium"
                        style={{ border: "1px solid #CBA135", color: "#CBA135" }}
                        whileHover={{ backgroundColor: "#CBA135", color: "#0D1F1B" }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.3 }}
                    >
                        Our Story
                    </motion.a>
                </div>
            </motion.div>

            {/* Labels */}
            <motion.div
                className="absolute top-36 left-8 md:left-16 z-10"
                variants={fadeUp(0.1)}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <span className="font-body text-[10px] tracking-[0.3em] uppercase" style={{ color: "#CBA135" }}>
                    NEW COLLECTION
                </span>
            </motion.div>
            <motion.div
                className="absolute top-52 right-8 md:right-16 z-10"
                variants={fadeUp(0.45)}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <span className="font-body text-[10px] tracking-[0.3em] uppercase" style={{ color: "#E8C97E" }}>
                    LIMITED EDITION
                </span>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.4 }}
            >
                <span className="text-[10px] tracking-[0.25em] uppercase" style={{ color: "rgba(245,237,214,0.3)" }}>
                    Scroll
                </span>
                <motion.div
                    className="w-px h-12"
                    style={{ background: "linear-gradient(to bottom, #CBA135, transparent)" }}
                    animate={{ scaleY: [1, 1.3, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
                />
            </motion.div>
        </section>
    );
}
