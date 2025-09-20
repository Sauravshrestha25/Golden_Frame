"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const refHero = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (refHero.current) {
            gsap.fromTo(
                refHero.current.children, // animate all children (headline, subtitle, button)
                { y: 90, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "linear",
                    scrollTrigger: {
                        trigger: refHero.current,
                        start: "top 80%", // when top of hero hits 80% of viewport height
                        end: "bottom top", // when bottom of hero hits top of viewport
                        toggleActions: "play reverse play reverse", // animate in & out
                    },
                }
            );
        }
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col justify-center text-center text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <Image
                    src="/images/contact_bg.png"
                    alt="Nepali wedding photography"
                    layout="fill"
                    objectFit="cover"
                    className='w-full h-100vh'
                    priority
                />
                <div className="absolute inset-0 bg-black opacity-30"></div>
            </div>

            {/* Navigation Bar */}
            <Navbar />

            {/* Main Content Container */}
            <div
                ref={refHero}
                className="relative z-10 flex-1 flex flex-col items-center justify-center pt-20 pb-10 space-y-6"
            >
                <h1 className="font-tangerine font-bold text-5xl md:text-8xl drop-shadow-lg">
                    Capturing Your Forever
                </h1>
                <p className="font-marcellus font-extrabold text-xl md:text-2xl max-w-xl drop-shadow">
                    Where candid artistry meets timeless elegance to tell your story.
                </p>
                <Link
                    href="/contact"
                    className="px-8 py-4 text-lg font-marcellus font-bold tracking-wide bg-red-700 rounded-full transition-transform hover:scale-105 inline-block shadow-lg"
                >
                    Capture Yours
                </Link>
            </div>
        </section>
    );
}
