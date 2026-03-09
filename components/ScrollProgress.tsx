"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 pointer-events-none"
            style={{
                height: "3px",
                background: "linear-gradient(90deg, #CBA135, #E8C97E)",
                scaleX,
                transformOrigin: "left",
                zIndex: 9999,
            }}
        />
    );
}
