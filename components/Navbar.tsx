"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
    { label: "Collection", href: "#collection" },
    { label: "Story", href: "#story" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Shop", href: "#shop" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (v) => {
        setScrolled(v > 80);
    });

    return (
        <>
            <nav
                className="fixed top-0 left-0 right-0 z-50"
                style={{
                    width: "100vw",
                    maxWidth: "100%",
                    backgroundColor: scrolled ? "rgba(13,31,27,0.95)" : "transparent",
                    backdropFilter: scrolled ? "blur(12px)" : "none",
                    WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
                    borderBottom: scrolled ? "1px solid rgba(203,161,53,0.08)" : "1px solid transparent",
                    transition: "background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s",
                }}
            >
                <div
                    className="flex items-center justify-between"
                    style={{
                        height: "70px",
                        paddingLeft: "clamp(16px, 3vw, 48px)",
                        paddingRight: "clamp(16px, 3vw, 48px)",
                    }}
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        className="font-display font-medium"
                        style={{
                            fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
                            letterSpacing: "0.2em",
                            color: "#CBA135",
                        }}
                    >
                        STARBUCKS SENSES
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                className="font-body uppercase relative"
                                style={{
                                    fontSize: "11px",
                                    letterSpacing: "0.1em",
                                    color: "rgba(245,237,214,0.7)",
                                }}
                                whileHover={{ color: "#CBA135" }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                        <motion.a
                            href="#shop"
                            className="font-body uppercase font-medium"
                            style={{
                                fontSize: "11px",
                                letterSpacing: "0.1em",
                                padding: "10px 22px",
                                border: "1px solid rgba(245,237,214,0.3)",
                                color: "#F5EDD6",
                            }}
                            whileHover={{
                                backgroundColor: "#CBA135",
                                color: "#0D1F1B",
                                borderColor: "#CBA135",
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            Discover Now
                        </motion.a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden flex flex-col gap-1.5 w-7"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            className="block h-px w-full"
                            style={{ backgroundColor: "#F5EDD6" }}
                            animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                        />
                        <motion.span
                            className="block h-px w-full"
                            style={{ backgroundColor: "#F5EDD6" }}
                            animate={open ? { opacity: 0 } : { opacity: 1 }}
                        />
                        <motion.span
                            className="block h-px w-full"
                            style={{ backgroundColor: "#F5EDD6" }}
                            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                        style={{ backgroundColor: "#0D1F1B" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                className="font-display uppercase"
                                style={{
                                    fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                                    letterSpacing: "0.15em",
                                    color: "#F5EDD6",
                                }}
                                onClick={() => setOpen(false)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                                whileHover={{ color: "#CBA135" }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
