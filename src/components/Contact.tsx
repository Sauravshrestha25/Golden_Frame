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
                    console.log(result) // ✅ show Thank You message
                    setFormData({ name: "", phoneNumber: "", email: "", message: "", services: "" }) // ✅ correct reset
                },
                (error) => {
                    alert("Something went wrong. Please try again.")
                    console.error(error.text)
                }
            )
    }


    return (
        <section className={`${className} font-marcellus mt-10 py-10 bg-gray-50 `} id=" contact">
            <div className="container mx-auto px-4 max-w-8xl" >
                <h2 className=" text-6xl font-tangerine font-bold text-center mb-8 text-gray-700">
                    Get in Touch
                </h2>
                <p className="text-lg text-center text-gray-600  mx-auto mb-10 ">
                    We&apos;d love to hear about your special day. Fill out the form below to begin a conversation.
                </p>

                {
                    isSubmitted ? (
                        // Confirmation Message
                        <div className="bg-white p-12 md:p-16 rounded-lg shadow-2xl max-w-2xl mx-auto text-center">
                            <h3 className="text-3xl  font-bold mb-4">Thank You!</h3>
                            <p className="text-lg  text-gray-700">
                                Your message has been sent successfully. We will be in touch with you shortly.
                            </p>
                        </div>
                    ) : (
                        // The original form
                        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-2xl space-y-6">
                            {/* Two-Column Layout for Name and Email */}
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 transition duration-300 "
                                        required
                                    />
                                </div>
                                <div className="flex-1">

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 transition duration-300 "
                                        required
                                    />
                                </div>
                            </div>

                            {/* Full-width Phone Number and Message */}
                            <div>

                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    placeholder="Phone Number"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 transition duration-300 "
                                    required
                                />
                            </div>
                            <div>

                                <input
                                    type="text"
                                    id="services"
                                    name="services"
                                    placeholder="Interested Services"
                                    value={formData.services}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 transition duration-300 "
                                />
                            </div>
                            <div>

                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="Tell us about your wedding"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 transition duration-300 "
                                    rows={6}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-red-700 text-white p-4 rounded-lg hover:bg-gray-900 transition-colors transform hover:scale-105 duration-300 uppercase tracking-wide font-semibold "
                            >
                                Send Message
                            </button>
                        </form>
                    )
                }
            </div >
        </section >
    )
}

