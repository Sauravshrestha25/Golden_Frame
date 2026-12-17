import React from "react";
import Image from "next/image";

export default function PrivacyPolicyPage() {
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

                <h1 className="text-5xl md:text-6xl font-marcellus font-bold mb-8 text-center">
                    Privacy Policy
                </h1>

                <p className="mb-4 leading-relaxed">
                    Your privacy is important to us. This policy explains what information we collect when you use our website and our contact form.
                </p>

                <h2 className="text-2xl font-marcellus font-bold mt-8 mb-4">Information We Collect</h2>
                <p className="mb-4 leading-relaxed">
                    We collect personal information that you voluntarily provide to us when you use our contact form, such as your name and email address.
                </p>
                <hr />
                <h2 className="text-2xl font-marcellus font-bold mt-8 mb-4">How We Use Your Information</h2>
                <p className="mb-4 leading-relaxed">
                    We use the information we collect solely to respond to your inquiries and communicate with you about our services. We do not use your information for any other purpose.
                </p>
                <hr />
                <h2 className="text-2xl font-marcellus font-bold mt-8 mb-4">Data Sharing</h2>
                <p className="mb-4 leading-relaxed">
                    We do not sell, trade, or otherwise transfer your personal information to outside parties. Your information is kept confidential.
                </p>
                <hr />
                <h2 className="text-2xl font-marcellus font-bold mt-8 mb-4">Your Consent</h2>
                <p className="mb-4 leading-relaxed">
                    By submitting your information through our contact form, you consent to the collection and use of that information as described in this privacy policy.
                </p>
                <hr />
                <h2 className="text-2xl font-marcellus font-bold mt-8 mb-4">Contact Us</h2>
                <p className="leading-relaxed">
                    If you have any questions about this privacy policy, please contact us at{" "}
                    <a href="mailto:goldenframe@gmail.com" className="underline hover:text-red-700">
                        goldenframe@gmail.com
                    </a>.
                </p>
            </div>
        </main>
    );
}
