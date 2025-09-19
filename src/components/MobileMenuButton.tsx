"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

const MobileMenuButton = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            {/* Circular Hamburger Button */}
            <button
                onClick={toggleMenu}
                className="fixed top-6 right-6 z-50 p-4 rounded-full bg-red-700 text-white shadow-lg transition-transform hover:scale-110 md:hidden"
            >
                {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-white bg-opacity-90 flex flex-col items-center justify-center font-marcellus text-3xl">
                    <button onClick={toggleMenu} className="absolute top-6 right-6 text-black text-3xl">
                        <FaTimes />
                    </button>
                    <ul className="space-y-8 text-center">
                        <li>
                            <Link href="/" onClick={toggleMenu} className="block p-2 text-black hover:text-red-700 transition-colors">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/gallery" onClick={toggleMenu} className="block p-2 text-black hover:text-red-700 transition-colors">
                                Stories
                            </Link>
                        </li>

                        <li>
                            <Link href="/about" onClick={toggleMenu} className="block p-2 text-black hover:text-red-700 transition-colors">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href="contact" onClick={toggleMenu} className="block p-2 text-black hover:text-red-700 transition-colors">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </>
    );
};

export default MobileMenuButton;