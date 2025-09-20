"use client"
import React, { useState } from "react";
import emailjs from "emailjs-com"

type comp_props = {
    className?: string;
}

export default function Contact({ className }: comp_props) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        phoneNumber: "",
        services: "",
    })

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        emailjs
            .send(
                "service_utt8hqc",
                "template_qb2ga8a",
                formData,
                "iiZwJ6397n6Q3hB6I"
            )
            .then(
                (result) => {
                    setIsSubmitted(true)
                    console.log(result)
                    setFormData({ name: "", phoneNumber: "", email: "", message: "", services: "" })
                },
                (error) => {
                    alert("Something went wrong. Please try again.")
                    console.error(error.text)
                }
            )
    }

    return (
        <section className={`${className} font-marcellus mt-16 py-16 bg-red-50 to-pink-50`} id="contact">
            <div className="container mx-auto px-4 max-w-6xl text-center">

                <h2 className="text-6xl font-tangerine font-bold text-gray-800 mb-6">
                    Let’s Create Something Beautiful Together
                </h2>

                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Every wedding tells a story — a story that deserves to be remembered forever.
                    Share your dreams with us, and let’s turn them into timeless memories.
                    We’d love to hear all about your journey, your vision, and the magic you’re planning.
                </p>

                {isSubmitted ? (
                    <div className="bg-white p-12 md:p-16 rounded-2xl shadow-2xl max-w-2xl mx-auto text-center">
                        <h3 className="text-3xl font-bold mb-4 text-green-700">Thank You!</h3>
                        <p className="text-lg text-gray-700">
                            Your message has been sent successfully
                            We’ll be in touch very soon to begin this beautiful journey with you.
                        </p>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="max-w-2xl mx-auto bg-white p-10 md:p-12 rounded-2xl shadow-2xl space-y-6 text-left"
                    >
                        <div className="flex flex-col md:flex-row gap-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
                                required
                            />
                        </div>

                        <input
                            type="tel"
                            name="phoneNumber"
                            placeholder="Your Phone Number"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
                            required
                        />

                        <input
                            type="text"
                            name="services"
                            placeholder="Which services are you interested in? (Photography, Videography, etc.)"
                            value={formData.services}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
                        />

                        <textarea
                            name="message"
                            placeholder="Tell us about your day, your dream moments, or anything special you’d like us to know."
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
                            rows={6}
                            required
                        />

                        <button
                            type="submit"
                            className="w-full bg-red-700 text-white py-4 rounded-lg  transition-all transform hover:scale-105 duration-300 uppercase tracking-wide font-semibold"
                        >
                            Send Your Story
                        </button>
                    </form>
                )}

                <p className="text-gray-500 text-sm mt-8 italic">
                    “Photography is not just about pictures. It’s about capturing feelings, emotions, and stories.”
                </p>
            </div>
        </section>
    )
}
