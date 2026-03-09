"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";

const ingredientList = [
    { icon: "☕", name: "Ethiopian Single-Origin Coffee Absolute", desc: "Sourced from highland farms in Yirgacheffe." },
    { icon: "🌿", name: "Madagascan Vanilla Bourbon Extract", desc: "Hand-pollinated vanilla from SAVA region." },
    { icon: "🍵", name: "Ceremonial Grade Matcha Essence", desc: "Stone-ground tencha from Uji, Kyoto." },
    { icon: "🌸", name: "Japanese Sakura Blossom Water", desc: "Distilled from Somei-Yoshino cherry blossoms." },
];

export default function Ingredients() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

    return (
        <section
            ref={sectionRef}
            id="ingredients"
            className="relative overflow-hidden"
            style={{
                backgroundColor: "#0D1F1B",
                paddingTop: "clamp(80px, 10vw, 140px)",
                paddingBottom: "clamp(80px, 10vw, 140px)",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06, color: "#F5EDD6" }}
            >
                07
            </span>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <div
                    className="grid grid-cols-1 lg:grid-cols-2 items-start"
                    style={{ gap: "clamp(40px, 6vw, 80px)" }}
                >
                    {/* Left Text */}
                    <div>
                        <motion.h2
                            className="font-display leading-none mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7 }}
                        >
                            <span
                                className="block font-light"
                                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5EDD6" }}
                            >
                                RAW
                            </span>
                            <span
                                className="block font-accent italic font-bold"
                                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#CBA135" }}
                            >
                                ESSENCE
                            </span>
                        </motion.h2>

                        <motion.p
                            className="font-body leading-relaxed max-w-md mb-14"
                            style={{ fontSize: "1.05rem", color: "rgba(245,237,214,0.55)", lineHeight: "1.9" }}
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2, duration: 0.7 }}
                        >
                            Crafted from the real thing. Every ingredient is ethically sourced
                            from Starbucks farmer partnership communities.
                        </motion.p>

                        <div className="space-y-0">
                            {ingredientList.map((item, i) => (
                                <motion.div
                                    key={item.name}
                                    className="flex items-start gap-5 py-6"
                                    style={{ borderBottom: "1px solid rgba(203,161,53,0.1)" }}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.3 + i * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                                >
                                    {/* Gold dot */}
                                    <span
                                        className="flex-shrink-0 mt-2 rounded-full"
                                        style={{ width: "8px", height: "8px", backgroundColor: "#CBA135" }}
                                    />
                                    <div>
                                        <h4 className="font-display font-medium mb-1" style={{ fontSize: "1.1rem", color: "#F5EDD6" }}>
                                            {item.name}
                                        </h4>
                                        <p className="font-body" style={{ fontSize: "0.85rem", color: "rgba(245,237,214,0.35)", lineHeight: "1.7" }}>
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image */}
                    <motion.div
                        className="relative overflow-hidden flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                        {/* Subtle green glow behind bottle */}
                        <div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                            style={{
                                width: "450px",
                                height: "450px",
                                background: "radial-gradient(circle, rgba(30,57,50,0.5) 0%, transparent 65%)",
                            }}
                        />
                        <motion.div className="relative" style={{ y: imageY }}>
                            <Image
                                src="/hero-bottle.png"
                                alt="Flat-lay of premium natural ingredients"
                                width={560}
                                height={700}
                                loading="lazy"
                                unoptimized
                                className="w-full h-auto object-contain rounded-lg"
                                style={{ maxHeight: "650px" }}
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
