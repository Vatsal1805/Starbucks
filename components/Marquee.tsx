"use client";

export default function Marquee() {
    const text =
        "ESPRESSO NOIR · VANILLA CLOUD · MATCHA BLOOM · LIMITED EDITION · 10,000 BOTTLES WORLDWIDE · CRAFTED FROM REAL INGREDIENTS · STARBUCKS SENSES 2026 · ";

    return (
        <section className="py-4 overflow-hidden" style={{ backgroundColor: "#CBA135" }} id="marquee">
            <div className="marquee-track flex w-max animate-marquee">
                <div className="marquee-content flex items-center whitespace-nowrap">
                    {text.split(" · ").map((word, i) => (
                        <span key={i}>
                            <span className="font-display italic text-midnight text-sm md:text-lg font-medium px-4">
                                {word}
                            </span>
                            {i < text.split(" · ").length - 1 && (
                                <span className="text-midnight/40 text-xl px-1">·</span>
                            )}
                        </span>
                    ))}
                </div>
                <div className="marquee-content flex items-center whitespace-nowrap" aria-hidden="true">
                    {text.split(" · ").map((word, i) => (
                        <span key={i}>
                            <span className="font-display italic text-midnight text-sm md:text-lg font-medium px-4">
                                {word}
                            </span>
                            {i < text.split(" · ").length - 1 && (
                                <span className="text-midnight/40 text-xl px-1">·</span>
                            )}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
