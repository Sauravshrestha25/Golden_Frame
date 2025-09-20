"use client";
import React, { JSX, useRef, useEffect } from "react";
import { pics } from "@/data/photos";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery(): JSX.Element {
    const refHero = useRef<HTMLParagraphElement>(null);
    const refMark = useRef<HTMLDivElement>(null);
    const marqueeRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        // Fade in text and paragraph
        if (refHero.current) {
            gsap.fromTo(
                refHero.current,
                { y: 90, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: refHero.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }

        if (refMark.current) {
            gsap.fromTo(
                refMark.current,
                { y: 90, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: refMark.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }

        // Animate cards
        cardRefs.current.forEach((el, i) => {
            if (el) {
                gsap.fromTo(
                    el,
                    { y: 90, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        delay: i * 0.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 90%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            }
        });

        // Marquee animation
        if (marqueeRef.current) {
            const width = marqueeRef.current.scrollWidth;
            gsap.to(marqueeRef.current, {
                x: -width,
                duration: 20,
                ease: "linear",
                repeat: -1,
            });
        }
    }, []);

    return (
        <section
            className="relative py-10 px-4 sm:py-16 sm:px-20 bg-light-gray"
            id="gallery"
        >
            {/* Background image with blur */}
            <div className="absolute inset-0 bg-[url('/images/bg3.png')] bg-cover bg-center filter blur-sm -z-10" />

            {/* Marquee text container */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div
                    ref={marqueeRef}
                    className="inline-block whitespace-nowrap font-poppins font-extrabold text-gray-200 text-7xl md:text-9xl mt-30 md:mt-10"
                >
                    KARMA PRODUCTIONS&nbsp;&nbsp;&nbsp;&nbsp;
                </div>
            </div>

            <p
                ref={refHero}
                className="z-50 font-marcellus text-md sm:text-xl leading-relaxed sm:text-center sm:mb-24 sm:mt-10 sm:max-w-6xl mx-auto"
            >
                At Karma Productions, we capture life’s most beautiful moments with
                timeless elegance and genuine emotion. More than photographers, we’re
                storytellers—turning candid glances, joyful tears, and quiet smiles into
                memories that last a lifetime.
            </p>

            <div className="flex items-center justify-center">
                <div className="sm:max-w-7xl grid grid-cols-1 sm:grid-cols-3 gap-4 md:px-12">
                    {pics.map((photo, i) => (
                        <div
                            ref={(el) => {
                                if (el) cardRefs.current[i] = el;
                            }}
                            key={photo.id}
                            className="relative group shadow-xl cursor-pointer"
                        >
                            <Image
                                src={`/images/top/${photo.photos}`}
                                alt=""
                                width={250}
                                height={300}
                                className="w-[250px] h-[300px] sm:w-[300px] sm:h-[350px] object-cover transform transition-transform duration-500 group-hover:scale-105 py-4 break-inside-avoid"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
