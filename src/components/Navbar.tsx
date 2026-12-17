"use client"; // needed for usePathname

import React, { JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar({ className, onLight = false }: { className?: string; onLight?: boolean }): JSX.Element {
    const pathname = usePathname(); // get current route

    const linkClass = (path: string) =>
        `block p-2 transition-transform transform hover:scale-105 whitespace-nowrap border-b-4 border-w-1/2 ${pathname === path ? "border-gray-100" : "border-transparent"
        }`;

    return (
        <nav className={`z-10 px-4 py-6 pl-10 pr-20 font-marcellus tracking-widest uppercase font-bold text-md flex justify-between items-center text-gray-200 w-full ${className}`}>

            <div className="md:flex-shrink-0 ">
                <Link href="/">
                    <Image
                        src="/golden-frame-logo.png"
                        alt="Golden Frame"
                        width={96}
                        height={96}
                        className={`w-16 h-16 sm:w-24 sm:h-24 ${onLight ? "grayscale invert" : ""}`}
                    />
                </Link>
            </div>
            {/* Left Links (Desktop) */}
            <div className="flex-1 hidden md:flex justify-end">
                <ul className="flex gap-10">
                    <li>
                        <Link href="/" className={linkClass("/")}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/gallery" className={linkClass("/gallery")}>
                            Stories
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className={linkClass("/about")}>
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className={linkClass("/contact")}>
                            Contact Us
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
