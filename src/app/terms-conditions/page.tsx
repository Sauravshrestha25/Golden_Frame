import React from "react";
import Image from "next/image";

export default function TermsAndConditionsPage() {
    return (
        <main className="bg-white text-gray-800 font-marcellus py-24 px-4 md:px-12 min-h-screen">
            <div className="container mx-auto max-w-4xl">
                <div className="flex flex-col items-center justify-center mb-8">
                    <Image
                        src="/golden-frame-logo.png"
                        alt="Golden Frame Logo"
                        width={96}
                        height={96}
                        className="mb-4 w-24 grayscale invert"
                    />
                    <div className="w-16 h-1 bg-red-700 mx-auto mb-8"></div>
                </div>
                <h1 className="text-5xl md:text-6xl font-tangerine font-bold mb-8 text-center">
                    Terms & Conditions
                </h1>

                <p className="mb-4 leading-relaxed">
                    Welcome to our website! By accessing or using this site, you agree to comply with and be bound by these terms.
                </p>

                <h2 className="text-3xl font-tangerine font-bold mt-8 mb-4">Intellectual Property</h2>
                <p className="mb-4 leading-relaxed">
                    The content on this website, including but not limited to all photographs, text, graphics, and logos, is our exclusive property and is protected by copyright and intellectual property laws. You may not use, reproduce, or distribute any content from this site without our explicit written permission.
                </p>
                <hr />
                <h2 className="text-3xl font-tangerine font-bold mt-8 mb-4">Limitation of Liability</h2>
                <p className="mb-4 leading-relaxed">
                    We are not liable for any damages or losses arising from your use of this website. Your use of this site is at your own risk.
                </p>
                <hr />
                <h2 className="text-3xl font-tangerine font-bold mt-8 mb-4">Changes to These Terms</h2>
                <p className="mb-4 leading-relaxed">
                    We reserve the right to modify these terms at any time. Any changes will be posted on this page. Your continued use of the site after any such changes constitutes your acceptance of the new terms.
                </p>
                <hr />
            </div>
        </main>
    );
}
