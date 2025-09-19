// app/gallery/page.tsx
import Link from "next/link";
import Image from "next/image";
import { albums } from "../../data/albums";
import { Album } from "../../types/types";

import Navbar from "@/components/Navbar";

export default function GalleryPage() {
    return (
        <section className="  bg-light-gray text-gray-700  mb-40 md:bg-[url('/images/bg_01.png')] bg-cover" id="gallery ">
            <Navbar className='text-gray-900' />
            <h2 className="font-tangerine font-extrabold text-6xl mt-10 sm:text-8xl text-center mb-4">
                Wedding Stories
            </h2>
            <p className="font-marcellus text-md sm:text-xl sm:max-w-6xl mx-auto p-4  leading-relaxed text-center mb-24">
                Explore all the unforgettable stories we had the honor of capturing.
                From heartfelt moments to joyous celebrations, each frame tells a unique tale.
                These are the memories we treasure and are proud to share with you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:px-12">
                {albums.map((album: Album) => (
                    <Link key={album.id} href={`/gallery/${album.id}`}>
                        <div className="relative group overflow-hidden shadow-xl cursor-pointer h-96">
                            <Image
                                src={album.coverImage}
                                alt={album.coupleName}
                                width={600}
                                height={400}
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 hover:backdrop-blur-md flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <h3 className="text-3xl font-great-vibes text-white tracking-wider">
                                    {album.coupleName}
                                </h3>
                            </div>
                        </div>
                        <h3 className="block sm:hidden text-3xl font-great-vibes text-black text-center p-2 tracking-wider">
                            {album.coupleName}
                        </h3>
                    </Link>

                ))}
            </div>


        </section>
    );
}
