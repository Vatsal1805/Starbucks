"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const products = [
    {
        name: "ESPRESSO NOIR",
        descriptor: "For The Bold",
        notes: "Dark Roast · Cedarwood · Smoked Amber",
        desc: "The intensity of a double shot, distilled into a single unforgettable scent.",
        price: "$189",
        image: "https://i.ibb.co/xSLXvQsf/espresso-noir.jpg",
        alt: "Espresso Noir — dark amber perfume bottle with coffee beans",
        gradient: "linear-gradient(to bottom, #1A0A00, #2D1500)",
    },
    {
        name: "VANILLA CLOUD",
        descriptor: "For The Dreamer",
        notes: "Vanilla Bean · White Musk · Sandalwood",
        desc: "The softness of steamed milk and sweet vanilla, bottled in perpetual warmth.",
        price: "$189",
        image: "https://i.ibb.co/Vfd4nBr/vanilla-cloud.jpg",
        alt: "Vanilla Cloud — frosted cream oval bottle with vanilla pods",
        gradient: "linear-gradient(to bottom, #1A1208, #2A1F0E)",
    },
    {
        name: "MATCHA BLOOM",
        descriptor: "For The Mindful",
        notes: "Matcha · Cherry Blossom · White Tea",
        desc: "The meditative calm of a morning matcha ceremony, wearing like a second skin.",
        price: "$189",
        image: "https://i.ibb.co/VYL5hyKc/matcha-bloom.jpg",
        alt: "Matcha Bloom — hexagonal dark emerald bottle with cherry blossoms",
        gradient: "linear-gradient(to bottom, #001A0A, #0D1F1B)",
    },
];

export default function Collection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

    return (
        <section
            ref={sectionRef}
            id="collection"
            className="relative overflow-hidden"
            style={{
                backgroundColor: "#F5EDD6",
                color: "#0D1F1B",
                padding: "clamp(80px, 10vw, 140px) 0",
            }}
        >
            {/* Section Number */}
            <span
                className="absolute top-8 left-6 md:left-10 lg:left-16 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 10vw, 10rem)", opacity: 0.06 }}
            >
                05
            </span>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    className="flex justify-between items-end mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.7,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    }}
                >
                    <div />
                    <div className="text-right">
                        <span
                            className="block font-body uppercase mb-2"
                            style={{
                                fontSize: "10px",
                                letterSpacing: "0.2em",
                                color: "rgba(30,57,50,0.5)",
                            }}
                        >
                            THE COLLECTION
                        </span>
                        <p
                            className="font-display italic"
                            style={{
                                fontSize: "clamp(1rem, 1.5vw, 1.3rem)",
                                color: "rgba(30,57,50,0.75)",
                            }}
                        >
                            Three scents. Three moments. One ritual.
                        </p>
                    </div>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                    {products.map((product, i) => (
                        <motion.article
                            key={product.name}
                            className="group rounded-lg overflow-hidden cursor-pointer"
                            style={{
                                background: product.gradient,
                                border: "1px solid transparent",
                                transition: "border-color 0.5s, box-shadow 0.5s",
                            }}
                            initial={{ opacity: 0, y: 60 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                delay: i * 0.15,
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                            }}
                            whileHover={{
                                y: -10,
                                borderColor: "#CBA135",
                                boxShadow: "0 25px 70px rgba(13,31,27,0.5)",
                            }}
                        >
                            {/* Image */}
                            <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: "rgba(30,57,50,0.3)" }}>
                                <Image
                                    src={product.image}
                                    alt={product.alt}
                                    fill
                                    loading="lazy"
                                    unoptimized
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                {/* Thermal Glow on hover */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    style={{
                                        background:
                                            "radial-gradient(circle at 50% 40%, rgba(203,161,53,0.25), rgba(30,57,50,0.1), transparent 70%)",
                                    }}
                                />
                            </div>

                            {/* Info */}
                            <div className="p-7 md:p-8">
                                <h3
                                    className="font-display font-medium mb-1"
                                    style={{
                                        fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)",
                                        color: "#F5EDD6",
                                        letterSpacing: "0.04em",
                                    }}
                                >
                                    {product.name}
                                </h3>
                                <span
                                    className="font-accent italic block mb-4"
                                    style={{ fontSize: "0.9rem", color: "#CBA135" }}
                                >
                                    {product.descriptor}
                                </span>
                                <p
                                    className="uppercase mb-4"
                                    style={{
                                        fontSize: "11px",
                                        letterSpacing: "0.08em",
                                        color: "rgba(245,237,214,0.35)",
                                    }}
                                >
                                    {product.notes}
                                </p>
                                <p
                                    className="leading-relaxed mb-6"
                                    style={{
                                        fontSize: "0.9rem",
                                        color: "rgba(245,237,214,0.55)",
                                        lineHeight: "1.7",
                                    }}
                                >
                                    {product.desc}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span
                                        className="font-display font-semibold"
                                        style={{
                                            fontSize: "clamp(1.4rem, 2vw, 1.7rem)",
                                            color: "#CBA135",
                                        }}
                                    >
                                        {product.price}
                                    </span>
                                    <motion.button
                                        className="uppercase font-semibold"
                                        style={{
                                            padding: "10px 20px",
                                            backgroundColor: "#CBA135",
                                            color: "#0D1F1B",
                                            fontSize: "11px",
                                            letterSpacing: "0.1em",
                                        }}
                                        whileHover={{
                                            backgroundColor: "#E8C97E",
                                            boxShadow: "0 6px 24px rgba(203,161,53,0.35)",
                                        }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        Add to Bag
                                    </motion.button>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
