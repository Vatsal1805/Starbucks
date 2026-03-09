"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTABanner() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            ref={ref}
            id="shop"
            className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: "#F5EDD6" }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06, color: "#0D1F1B" }}
            >
                10
            </span>

            {/* Ghost Bottle Glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[700px] pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse, rgba(203,161,53,0.2), transparent 60%)",
                }}
            />

            {/* Content */}
            <div className="relative z-10 text-center px-6">
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    }}
                >
                    <span
                        className="block font-display font-light uppercase"
                        style={{
                            fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
                            color: "#1E3932",
                            letterSpacing: "0.2em",
                        }}
                    >
                        BEGIN
                    </span>
                    <span
                        className="block font-body uppercase"
                        style={{
                            fontSize: "clamp(0.7rem, 1vw, 0.9rem)",
                            letterSpacing: "0.3em",
                            color: "#CBA135",
                        }}
                    >
                        YOUR
                    </span>
                    <h2
                        className="font-display font-bold uppercase leading-[0.85] tracking-tight"
                        style={{
                            fontSize: "clamp(5rem, 14vw, 12rem)",
                            color: "#1E3932",
                        }}
                    >
                        RITUAL
                    </h2>
                </motion.div>

                <motion.p
                    className="font-body tracking-wide mb-12"
                    style={{
                        fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
                        color: "rgba(13,31,27,0.45)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.7 }}
                >
                    Limited to 10,000 bottles worldwide.
                </motion.p>

                <motion.div
                    className="flex items-center gap-8 justify-center flex-wrap"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5, duration: 0.7 }}
                >
                    <motion.a
                        href="#collection"
                        className="inline-flex items-center justify-center px-12 py-5 text-sm tracking-[0.12em] uppercase font-semibold"
                        style={{ backgroundColor: "#CBA135", color: "#0D1F1B" }}
                        whileHover={{
                            boxShadow: "0 12px 50px rgba(203,161,53,0.4)",
                            scale: 1.03,
                        }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Shop The Collection
                    </motion.a>
                    <motion.a
                        href="#"
                        className="text-sm font-medium tracking-wider pb-0.5"
                        style={{ color: "#CBA135", borderBottom: "1px solid #CBA135" }}
                        whileHover={{ color: "#1E3932", borderColor: "#1E3932" }}
                        transition={{ duration: 0.3 }}
                    >
                        Find In Store →
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
