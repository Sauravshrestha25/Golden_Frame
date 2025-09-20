import "./globals.css";
import type { Metadata } from "next"
import { FaInstagram, FaFacebook, FaEnvelope, FaYoutube, FaLocationArrow } from "react-icons/fa";
import HomeButton from "@/components/HomeButton";
import { Poppins } from "next/font/google";
import { Tangerine } from "next/font/google";
import { Marcellus } from "next/font/google";
import { Great_Vibes } from "next/font/google";
import Link from "next/link";
import MobileMenuButton from "@/components/MobileMenuButton";
import Image from "next/image";




const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-marcellus",
});
const great_vibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-great-vibes",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});
const tangerine = Tangerine({
  subsets: ["latin"],
  weight: ["400", '700'],
  style: ["normal"],
  variable: "--font-tangerine",
});





export const metadata: Metadata = {
  title: "Karma Productions",
  description: "Wedding photography journals & bookings",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable}  ${tangerine.variable} ${marcellus.variable} ${great_vibes.variable} }}`}
    >
      <body  >
        {/* This div adds space for the fixed header */}
        <div  >
          <main className="min-h-screen">{children}
            <HomeButton />
            <MobileMenuButton />
          </main>
        </div>

        <footer className="flex flex-col items-center gap-20 bg-charcoal-gray text-light-gray  font-marcellus pt-20 sm:pt-10 px-4 md:px-12">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

            {/* Brand & Mission Column */}
            <div className="hidden sm:block md:col-span-1 text-center md:text-left">
              <Image
                src="/nav_logo.png"
                alt="Karma Productions Logo"
                width={120}
                height={120}
                className=" mx-auto md:mx-0 mb-4"
              />
              <p className="text-md">
                Capturing your forever,<br /> one timeless moment at a time.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-1 text-center md:text-left">
              <h3 className="font-tangerine text-4xl font-bold mb-4">Explore</h3>
              <ul className="space-y-2 text-md">
                <li><Link href="/" className="hover:text-red-700 transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-red-700 transition-colors">About Us</Link></li>
                <li><Link href="/creations" className="hover:text-red-700 transition-colors">Portfolio</Link></li>
                <li><Link href="/the-process" className="hover:text-red-700 transition-colors">The Process</Link></li>
              </ul>
            </div>

            {/* Social & Contact */}
            <div className="md:col-span-1 text-center md:text-left">
              <h3 className="font-tangerine text-4xl font-bold mb-4">Connect</h3>

              <ul className="space-y-4">
                <li className="flex items-center justify-center md:justify-start">
                  <FaEnvelope className="mr-2" />
                  <a href="mailto: karmaproductionsktm@gmail.com" className="hover:text-red-700 transition-colors">
                    karmaproductionsktm@gmail.com
                  </a>
                </li>
                <li className="flex items-center justify-center md:justify-start space-x-4 text-xl">
                  <a href="https://www.instagram.com/nepal_karmaproductions/" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 transition-colors">
                    <FaInstagram />
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=100084240094604" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 transition-colors">
                    <FaFacebook />
                  </a>
                  <a href="https://www.youtube.com/@theweddingjournalnepal338" target="_blank" rel="noopener noreferrer" className="hover:text-red-700 transition-colors">
                    <FaYoutube />
                  </a>
                </li>
                <li className='flex items-center justify-center md:justify-start'>
                  <FaLocationArrow className='mr-2' /><a href="https://maps.app.goo.gl/nCQfdcRw5pVweCxm8">Karma Productions, kathmandu</a>
                </li>


              </ul>
            </div>

            {/* Legal Section */}
            <div className="md:col-span-1 text-center md:text-left">
              <h3 className="font-tangerine text-4xl font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/PrivacyPolicy" className="hover:text-red-700 transition-colors">Privacy Policy</a></li>
                <li><a href="/terms-conditions" className="hover:text-red-700 transition-colors">Terms of Service</a></li>


              </ul>
            </div>

          </div>

          <p>  &copy; 2025 Karma Productions. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
