"use client";

import { motion } from "framer-motion";

const collectionLinks = ["Espresso Noir", "Vanilla Cloud", "Matcha Bloom", "Gift Sets"];
const companyLinks = ["About", "Sustainability", "Press", "Careers"];

export default function Footer() {
    return (
        <footer className="relative" style={{ backgroundColor: "#060F0D" }}>
            {/* Gold Top Line */}
            <div
                className="h-px"
                style={{
                    background: "linear-gradient(90deg, transparent, #CBA135, transparent)",
                }}
            />

            <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-20 pb-10">
                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
                    {/* Brand */}
                    <div>
                        <h3 className="font-display text-base tracking-[0.2em] text-gold font-medium mb-3">
                            STARBUCKS SENSES
                        </h3>
                        <p className="font-accent italic text-sm text-parchment/40">
                            Where Coffee Meets Couture
                        </p>
                    </div>

                    {/* Collection */}
                    <div>
                        <h4 className="font-body text-[10px] tracking-[0.2em] uppercase text-gold mb-5">
                            Collection
                        </h4>
                        <ul className="space-y-3">
                            {collectionLinks.map((link) => (
                                <li key={link}>
                                    <motion.a
                                        href="#"
                                        className="text-sm text-parchment/40 transition-colors"
                                        whileHover={{ color: "#CBA135" }}
                                    >
                                        {link}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-body text-[10px] tracking-[0.2em] uppercase text-gold mb-5">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {companyLinks.map((link) => (
                                <li key={link}>
                                    <motion.a
                                        href="#"
                                        className="text-sm text-parchment/40 transition-colors"
                                        whileHover={{ color: "#CBA135" }}
                                    >
                                        {link}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-body text-[10px] tracking-[0.2em] uppercase text-gold mb-5">
                            Stay in Touch
                        </h4>
                        <p className="text-sm text-parchment/40 mb-4">
                            Be first to know about new releases.
                        </p>
                        <form
                            className="flex gap-2"
                            onSubmit={(e) => {
                                e.preventDefault();
                                const btn = e.currentTarget.querySelector("button");
                                if (btn) {
                                    btn.textContent = "Subscribed ✓";
                                    setTimeout(() => {
                                        if (btn) btn.textContent = "Subscribe";
                                    }, 3000);
                                }
                            }}
                        >
                            <input
                                type="email"
                                placeholder="Your email"
                                required
                                className="flex-1 px-4 py-2.5 bg-forest/50 border border-gold/15 text-parchment text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all placeholder:text-parchment/25"
                                aria-label="Email for newsletter"
                            />
                            <button
                                type="submit"
                                className="px-5 py-2.5 bg-gold text-midnight text-[11px] tracking-[0.1em] uppercase font-semibold hover:bg-amber transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-parchment/5">
                    <p className="text-xs text-parchment/25">
                        © 2026 Starbucks Senses. All rights reserved.
                    </p>
                    <div className="flex gap-5">
                        {["Instagram", "Twitter", "Pinterest", "TikTok"].map((name) => (
                            <motion.a
                                key={name}
                                href="#"
                                aria-label={name}
                                className="text-parchment/30 transition-colors"
                                whileHover={{ color: "#CBA135", scale: 1.15 }}
                            >
                                <SocialIcon name={name} />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ name }: { name: string }) {
    const icons: Record<string, React.ReactNode> = {
        Instagram: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
        ),
        Twitter: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l6.5 8L4 20h2l5.5-6.5L16 20h4l-6.5-8L20 4h-2l-5.5 6.5L8 4H4z" />
            </svg>
        ),
        Pinterest: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 21c1-4 2-7 3-9s2-4 4-4 2.5 1.5 1.5 4-3 6-3 8" />
            </svg>
        ),
        TikTok: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12a4 4 0 1 0 4 4V4c1 3 4 4 6 4" />
            </svg>
        ),
    };
    return <>{icons[name]}</>;
}
