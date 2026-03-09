"use client";

import { useRef, useEffect } from "react";
import {
    useMotionValue,
    useTransform,
    animate,
    type MotionValue,
} from "framer-motion";

export function useMouse3D(containerRef: React.RefObject<HTMLElement | null>) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);

    // Depth layer transforms at different intensities
    const glowX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
    const glowY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);
    const steamX = useTransform(mouseX, [-0.5, 0.5], [-25, 25]);
    const steamY = useTransform(mouseY, [-0.5, 0.5], [-25, 25]);
    const particlesX = useTransform(mouseX, [-0.5, 0.5], [-40, 40]);
    const particlesY = useTransform(mouseY, [-0.5, 0.5], [-40, 40]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        let rafId: number;

        const handleMove = (e: MouseEvent) => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                mouseX.set(x);
                mouseY.set(y);
            });
        };

        const handleLeave = () => {
            animate(mouseX, 0, { type: "spring", stiffness: 80, damping: 15 });
            animate(mouseY, 0, { type: "spring", stiffness: 80, damping: 15 });
        };

        el.addEventListener("mousemove", handleMove, { passive: true });
        el.addEventListener("mouseleave", handleLeave);

        return () => {
            cancelAnimationFrame(rafId);
            el.removeEventListener("mousemove", handleMove);
            el.removeEventListener("mouseleave", handleLeave);
        };
    }, [containerRef, mouseX, mouseY]);

    return {
        rotateX,
        rotateY,
        glowX,
        glowY,
        steamX,
        steamY,
        particlesX,
        particlesY,
    };
}
