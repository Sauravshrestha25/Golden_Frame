"use client";
import Link from "next/link";
import Image from "next/image";
import { albums } from "../../data/albums";
import { Album } from "../../types/types";
import Navbar from "@/components/Navbar";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryPage() {
    const headingRef = useRef<HTMLHeadingElement>(null);
    const paraRef = useRef<HTMLParagraphElement>(null);
    const cardRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        // Animate heading
        if (headingRef.current) {
            gsap.fromTo(
                headingRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }

        // Animate paragraph
        if (paraRef.current) {
            gsap.fromTo(
                paraRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: paraRef.current,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }

        // Animate album cards
        cardRefs.current.forEach((card, i) => {
            if (card) {
                gsap.fromTo(
                    card,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        delay: i * 0.1, // stagger
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 95%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            }
        });
    }, []);

    return (
        <section
            className="bg-light-gray text-gray-700 sm:pb-40  md:bg-[url('/images/bg_01.png')] bg-cover"
            id="gallery"
        >
            <Navbar className="text-gray-900" />

            <h2
                ref={headingRef}
                className="font-tangerine font-extrabold text-6xl mt-10 sm:text-8xl text-center mb-4"
            >
                Wedding Stories
            </h2>

            <p
                ref={paraRef}
                className="font-marcellus text-md sm:text-xl sm:max-w-6xl mx-auto p-4 leading-relaxed text-center mb-24"
            >
                Explore all the unforgettable stories we had the honor of capturing. From
                heartfelt moments to joyous celebrations, each frame tells a unique tale.
                These are the memories we treasure and are proud to share with you.
            </p>

            <div className="max-w-md sm:max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:px-12 ">
                {albums.map((album: Album, i) => (
                    <Link key={album.id} href={`/gallery/${album.id}`}>
                        <div
                            ref={(el) => {
                                if (el) cardRefs.current[i] = el;
                            }}
                            className="relative group overflow-hidden shadow-xl cursor-pointer h-96"
                        >
                            <Image
                                src={album.coverImage}
                                alt={album.coupleName}
                                width={600}
                                height={400}
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 hover:backdrop-blur-md flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <h3 className="text-3xl font-great-vibes text-white tracking-wider">
                                    {album.coupleName}
                                </h3>
                            </div>
                        </div>
                        <h3 className="block sm:hidden text-3xl font-great-vibes text-black text-center p-2 tracking-wider">
                            {album.coupleName}
                        </h3>
                    </Link>
                ))}
            </div>
        </section>
    );
}
