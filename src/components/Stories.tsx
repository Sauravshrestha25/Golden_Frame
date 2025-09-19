"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { albums } from "@/data/albums";
import { Album } from "@/types/types";
import Image from "next/image";
import gsap from "gsap";

const Stories: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;

        // Duplicate content for infinite scroll
        container.innerHTML += container.innerHTML;

        // Calculate total width for scrolling
        const totalWidth = Array.from(container.children).reduce(
            (acc: number, el: Element) => acc + (el as HTMLElement).offsetWidth + 16, // gap
            0
        );

        // Infinite scroll animation
        gsap.to(container, {
            x: -totalWidth / 2,
            ease: "none",
            duration: 100,
            repeat: -1,
        });
    }, []);

    return (
        <section className="relative w-full overflow-hidden py-16 bg-white">
            <div
                ref={containerRef}
                className="flex gap-4 items-center"
                style={{ width: "max-content" }}
            >
                {albums.map((album: Album) => (
                    <div
                        key={album.id}
                        className="relative group flex flex-col gap-10"
                    >
                        <Image
                            src={album.coverImage}
                            alt={album.coupleName}
                            width={350}
                            height={400}
                            className="relative z-10 h-80 w-60 sm:h-160 sm:w-120 object-cover transform transition-transform duration-500 hover:scale-105"
                        />
                        <p className='hidden group-hover:flex absolute z-20 inset-0 text-center  justify-center items-center hover:backdrop-blur-md transition-all duration-300 ease-in-out font-great-vibes text-5xl text-white'>{album.coupleName}</p>
                        <Link
                            href={`/gallery/${album.id}`}
                            className="z-20 flex items-center justify-center text-xl hover:border-b-2 hover:border rounded   "
                        >
                            View Album
                        </Link>
                    </div>
                ))}
            </div>


        </section>
    );
};

export default Stories;
