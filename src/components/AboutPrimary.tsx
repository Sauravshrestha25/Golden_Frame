"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import Services from "./Services";
import Counter from "./Counter";
import Stories from "./Stories";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutPrimary = () => {
    const firstRef = useRef<HTMLDivElement>(null);
    const sidesRef = useRef<HTMLDivElement>(null);
    const storiesRef = useRef<HTMLDivElement>(null);
    const bottomRefs = useRef<HTMLDivElement[]>([]);

    const addToBottomRefs = (el: HTMLDivElement) => {
        if (el && !bottomRefs.current.includes(el)) {
            bottomRefs.current.push(el);
        }
    };

    useEffect(() => {
        // First div animation
        if (firstRef.current) {
            gsap.fromTo(
                firstRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: firstRef.current,
                        start: "top 80%",
                        end: "bottom top",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        }

        // Sides animation
        if (sidesRef.current) {
            gsap.fromTo(
                sidesRef.current.children,
                { x: -100, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sidesRef.current,
                        start: "top 80%",
                        end: "bottom top",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        }

        // Stories slide from left
        if (storiesRef.current) {
            gsap.fromTo(
                storiesRef.current,
                { x: -200, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: storiesRef.current,
                        start: "top 90%",
                        end: "bottom top",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        }

        // Other bottom-to-top sections
        bottomRefs.current.forEach((el) => {
            gsap.fromTo(
                el,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%",
                        end: "bottom top",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        });
    }, []);

    const testimonials = [
        {
            text: "Our wedding photos are pure magic!",
            author: "Eva & Amit",
        },
        {
            text: "Their attention to detail and natural style made our day unforgettable.",
            author: "T & J",
        },
    ];

    const [current, setCurrent] = useState(0);
    const nextTestimonial = () => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    };
    const prevTestimonial = () => {
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="bg-white text-gray-700 font-marcellus mt-8 sm:mt-20">
            {/* Philosophy Section */}
            <div
                ref={firstRef}
                className="flex flex-row-reverse items-center gap-20 py-24 pb-10 sm:pb-24 px-4 md:px-12 text-center max-w-7xl mx-auto"
            >

                <Image
                    src="/golden-frame-logo.png"
                    alt="Golden Frame"
                    width={120}
                    height={120}
                    className="hidden sm:block "

                />

                <div>
                    <h2 className="text-5xl sm:text-8xl font-tangerine font-bold mb-4">
                        The Golden Frame Experience
                    </h2>
                    <p className="text-md sm:text-xl leading-relaxed">
                        At Golden Frame, we believe that true beauty lies in the genuine,
                        unscripted moments. Our passion is to preserve the authentic emotions of
                        your auspicious day, creating a timeless visual narrative that reflects
                        your unique love story.
                    </p>
                </div>
            </div>

            {/* Services & Counter Section */}
            <div className='bg-gray-100'>
                <div ref={sidesRef} className="md:max-w-6xl mx-auto p-4 flex flex-col-reverse justify-center items-center sm:flex-row gap-10 sm:gap-10">
                    <div className="grid grid-cols-2 items-center justify-center gap-8">
                        <div>
                            <div className="text-4xl sm:text-6xl font-bold sm:pt-10 sm:pb-4">
                                <Counter end={20} duration={500} suffix={"+"} />
                            </div>
                            <p className="text-md sm:text-xl font-bold">CITIES TRAVELLED</p>
                            <p className="text-sm">
                                Capturing weddings from Kathmandu to remote corners of Nepal.
                            </p>
                        </div>
                        <div>
                            <div className="text-4xl sm:text-6xl font-bold sm:pt-4 sm:pb-4">
                                <Counter end={100} duration={800} suffix={"+"} />
                            </div>
                            <div className="text-md sm:text-xl font-bold">HAPPY COUPLES</div>
                            <p className="text-sm">
                                Celebrating love stories from diverse Nepali traditions.
                            </p>
                        </div>
                        <div>
                            <div className="text-4xl sm:text-6xl font-bold sm:pt-4 sm:pb-4">
                                <Counter end={450} duration={100} suffix={"K+"} />
                            </div>
                            <p className="text-md sm:text-xl font-bold">PHOTOS DELIVERED</p>
                            <p className="text-sm">
                                Preserving timeless memories of weddings and family bonds.
                            </p>
                        </div>
                        <div>
                            <div className="text-4xl sm:text-6xl font-bold sm:pt-4 sm:pb-4">
                                <Counter end={25} duration={600} suffix={"+"} />
                            </div>
                            <p className="text-md sm:text-xl font-bold">VIDEOS PRODUCED</p>
                            <p className="text-sm">
                                Showcasing the beauty of Nepali culture, rituals, and emotions.
                            </p>
                        </div>
                    </div>
                    <Services />
                </div>
            </div>

            {/* Stories Section */}
            <div ref={storiesRef} className="bg-white relative flex flex-col items-center sm:gap-10 sm:m-20 sm:mb-10">
                <div className='hidden md:block absolute inset-0 -z-10    font-poppins font-extrabold text-gray-200 text-9xl mt-10 w-full '>GOLDEN <br />FRAME</div>
                <Stories />

            </div>

            {/* Testimonial Section */}
            <div className="relative py-24 px-4 md:px-12">
                {/* Background image layer */}
                <div className="absolute inset-0 bg-[url('/images/wedding-backdrop.webp')] bg-cover bg-center blur-2xl"></div>
                {/* Content layer */}
                <div className="relative container mx-auto max-w-3xl text-center">
                    <p className="text-8xl font-bold font-tangerine mb-12">Kind Words</p>
                    <div className="relative overflow-hidden mb-8">
                        <blockquote className="italic text-xl md:text-2xl mb-4 leading-relaxed"> “{testimonials[current].text}” </blockquote>
                        <span className="block font-bold text-right"> — {testimonials[current].author} </span>
                    </div>
                    {/* Slider controls */}
                    <div className="flex justify-center gap-4">
                        <button className="w-12 h-12 rounded-full bg-red-700 text-white flex items-center justify-center hover:scale-105 hover:bg-red-800 transition-colors" onClick={prevTestimonial} >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button className="w-12 h-12 rounded-full bg-red-700 text-white flex items-center justify-center hover:bg-red-800 hover:scale-105 transition-colors" onClick={nextTestimonial} >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" > <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /> </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Meet the Artist Section */}
            <div ref={addToBottomRefs} className="py-24 px-4 md:px-12 bg-white">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-16">
                    <div className="text-center md:text-left order-2 md:order-1">
                        <h3 className="text-6xl font-bold font-tangerine mb-4">Meet the Artist</h3>
                        <p className="text-lg leading-relaxed mb-6 font-marcellus">
                            <b>Sarad Shrestha</b> is the heart behind the lens at Golden Frame. With a passion for genuine moments and a keen eye for detail, he transforms fleeting emotions into timeless art. Sarad&apos;s approach is rooted in creating a comfortable, enjoyable experience that allows your authentic story to unfold naturally.
                        </p>
                        <a href="/about" className="px-6 py-3 border-2 border-red-700 text-red-700 rounded-full hover:bg-red-700 hover:text-white transition-colors uppercase tracking-wider font-semibold">
                            Learn More
                        </a>
                    </div>
                    <div className="relative w-full h-96 max-w-sm rounded-lg shadow-xl overflow-hidden order-1 md:order-2">
                        <Image
                            src="/founder-portrait.jpg"
                            alt="Illustrative portrait of a wedding photographer holding a camera"
                            fill
                            sizes="384px"
                            className="object-cover transform transition-transform duration-500 hover:scale-105"
                        />
                        <p className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">AI-generated portrait</p>
                        <a href="https://www.instagram.com/nepal_karmaproductions/" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 transition-colors"><FaInstagram /></a>
                        <a href="https://www.facebook.com/profile.php?id=100084240094604" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 transition-colors"><FaFacebook /></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPrimary;
