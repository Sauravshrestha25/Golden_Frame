// This is a Server Component by default, perfect for a static, SEO-friendly page.

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";



const About = () => {
    return (
        <main className="bg-gray-50 text-gray-800 font-marcellus">

            {/* Hero Section */}
            <div className="relative  h-[20vh] w-full overflow-hidden">
                <Image
                    src="/images/wedding-about.webp"
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover brightness-[0.7] saturate-50"
                    preload
                />
                <Navbar className="absolute inset-0 mt-0 pt-0" />

            </div>
            <div className="flex items-center justify-center text-center px-4">
                <h1 className="text-gray-800 text-6xl md:text-8xl font-tangerine font-bold leading-tight drop-shadow-lg">
                    Our Story
                </h1>
            </div>

            {/* The Journey Section */}
            <div className="py-24 px-4 md:px-12 bg-gray-50  text-center">

                <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-16">
                    <div className="md:w-1/2 text-center md:text-left">
                        <h2 className="text-5xl font-tangerine font-bold mb-6">
                            The Heart Behind the Lens
                        </h2>
                        <p className="text-lg leading-relaxed mb-6">
                            My name is Sarad Shrestha, and I am the heart behind the lens at Golden Frame. What started as a simple passion for photography evolved into a mission to capture the unscripted, beautiful chaos of a wedding day. I believe every couple has a unique story, and my goal is to document it in a way that feels authentic, heartfelt, and timeless.
                        </p>
                        <p className="text-lg leading-relaxed">
                            I focus on unobtrusive, candid storytelling, allowing you to fully experience every moment without feeling like you’re on a photoshoot. It’s not just about taking pictures; it’s about preserving your memories so you can relive them with the same emotion for years to come.
                        </p>
                    </div>
                    <div className="relative w-full h-96 max-w-sm rounded-lg shadow-xl overflow-hidden">
                        <Image
                            src="/founder-portrait.jpg"
                            alt="Illustrative portrait of a wedding photographer holding a camera"
                            fill
                            sizes="384px"
                            className="object-cover transform transition-transform duration-500 hover:scale-105"
                        />
                        <p className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">AI-generated portrait</p>
                    </div>
                </div>
            </div>
            <Services />
            {/* Philosophy & Process Section */}
            <div className="bg-gray-100 md:mt-20 py-24 px-4 md:px-12">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-6xl font-tangerine font-bold mb-6">
                        Our Process
                    </h2>
                    <p className="text-xl leading-relaxed mb-12">
                        We believe that a great experience is just as important as the final photographs. Here’s a look at how we work with you from start to finish.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-4xl font-semibold mb-2 font-tangerine">1. Connect</h3>
                            <p className="text-lg text-gray-600">
                                We start with a personal consultation to understand your vision, style, and what you want to remember most.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-semibold mb-2 font-tangerine">2. Create</h3>
                            <p className="text-lg text-gray-600">
                                On your wedding day, we seamlessly capture every detail and emotion, blending in to let your story unfold naturally.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-semibold mb-2 font-tangerine">3. Cherish</h3>
                            <p className="text-lg text-gray-600">
                                Your final gallery is meticulously edited and delivered, ready for you to relive your memories for a lifetime.
                            </p>
                        </div>
                    </div>
                </div>
            </div>



            {/* Final CTA Section */}
            <div className="py-24 px-4 md:px-12 bg-white text-center">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-5xl font-tangerine font-bold mb-6">
                        Ready to Tell Your Story?
                    </h2>
                    <p className="text-xl leading-relaxed mb-8 text-gray-600">
                        Let’s create something beautiful together. Contact us today to begin a conversation about your special day.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 border-2 border-red-700 text-red-700 rounded-full hover:bg-red-700 hover:text-white transition-colors uppercase tracking-wider font-semibold"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </main>
    );
};

export default About;
