"use client";
import React, { JSX } from "react";
import { pics } from "@/data/photos"
import gsap from "gsap";
import { useRef, useEffect } from "react";
import Image from "next/image";




export default function Gallery(): JSX.Element {
    const refHero = useRef<HTMLDivElement>(null)
    const ref1 = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (refHero.current) {
            gsap.fromTo(
                refHero.current.children,// animate all children (headline, subtitle, button)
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

    useEffect(() => {
        if (ref1.current) {
            gsap.fromTo(
                ref1.current.children,// animate all children (headline, subtitle, button)
                { y: 90, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "linear",
                    scrollTrigger: {
                        trigger: ref1.current,
                        start: "top 80%", // when top of hero hits 80% of viewport height
                        end: "bottom top", // when bottom of hero hits top of viewport
                        toggleActions: "play reverse play reverse", // animate in & out
                    },
                }
            );
        }
    }, []);

    return (
        <section ref={ref1} className="relative py-10 px-4 sm:py-16 sm:px-20 bg-light-gray" id="gallery">
            {/* Background image with blur */}
            <div className="absolute inset-0 bg-[url('/images/bg3.png')] bg-cover bg-center filter blur-sm -z-10">

            </div>
            <div ref={refHero} className='hidden md:block absolute inset-0 -z-10    font-poppins font-extrabold text-gray-200 text-9xl mt-10 w-full '>KARMA <br />PRODUCTIONS</div>


            <p ref={refHero} className="z-50 font-marcellus text-md sm:text-xl leading-relaxed sm:text-center sm:mb-24 sm:mt-10 sm:max-w-6xl mx-auto ">
                At Karma Productions, we capture life’s most beautiful moments with timeless elegance and genuine emotion. More than photographers, we’re storytellers—turning candid glances, joyful tears, and quiet smiles into memories that last a lifetime.
            </p>
            <div className='flex items-center justify-center'>
                <div className="sm:max-w-7xl grid grid-cols-1 sm:grid-cols-3 gap-4 md:px-12 ">
                    {pics.map((photo) => (
                        <div ref={ref1}
                            key={photo.id}
                            className="relative group  shadow-xl cursor-pointer "
                        >
                            <Image
                                src={`/images/top/${photo.photos}`}
                                alt={""}

                                className="w-[250px] h-[300px]sm:w-[350px] sm:h-[400px] object-cover transform transition-transform duration-500 group-hover:scale-105 py-4 break-inside-avoid "
                            />

                        </div>
                    ))}
                </div>
            </div>

        </section >

    );
}
