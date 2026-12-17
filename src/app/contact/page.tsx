import Navbar from "@/components/Navbar"
import React from "react"
import Contact from "@/components/Contact"
import { FaEnvelope, FaInstagram, FaFacebook, FaYoutube, FaLocationArrow, FaPhone } from "react-icons/fa"

export default function contact() {
    return (
        <section className="flex flex-col items-center justify-center md:bg-[url('/images/bg_01.png')] bg-cover bg-center pb-10">



            <Navbar className="hidden sm:flex text-gray-900" onLight />
            <div className='flex flex-col sm:flex-row gap-10 font-marcellus '>
                <Contact className='bg-white rounded-2xl mx-auto ' />
                <div className=' md:p-10 flex  items-center justify-center'>

                    <ul className="space-y-4 text-xl  text-gray-700">
                        <li className="flex items-center justify-center md:justify-start">
                            <FaEnvelope className="mr-2" />
                            <a href="mailto:goldenframe@gmail.com" className="hover:text-red-700 transition-colors">
                                goldenframe@gmail.com
                            </a>
                        </li>
                        <li className="flex items-center justify-center md:justify-start">
                            <FaPhone className="mr-2" aria-hidden="true" />
                            <span>+977 98XX XXX 472 (sample)</span>
                        </li>
                        <li className="flex items-center  justify-center md:justify-start space-x-4 text-xl">
                            <a href="https://www.instagram.com/nepal_karmaproductions/" target="_blank" rel="noopener noreferrer" className=" text-3xl hover:text-red-700 transition-colors">
                                <FaInstagram />
                            </a>
                            <a href="https://www.facebook.com/profile.php?id=100084240094604" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 text-3xl transition-colors">
                                <FaFacebook />
                            </a>
                            <a href="https://www.youtube.com/@theweddingjournalnepal338" target="_blank" rel="noopener noreferrer" className="text-3xl hover:text-red-700 transition-colors">
                                <FaYoutube />
                            </a>
                        </li>
                        <li className='flex items-center justify-center md:justify-start'>
                            <FaLocationArrow className="mr-2" aria-hidden="true" />
                            <a href="https://www.google.com/maps/search/?api=1&query=Kathmandu%2C%20Nepal" className="hover:text-red-700 transition-colors">
                                Kathmandu, Nepal
                            </a>
                        </li>


                    </ul>
                </div>
            </div>

        </section>
    )
}
