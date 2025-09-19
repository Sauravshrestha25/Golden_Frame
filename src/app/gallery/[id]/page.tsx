// app/gallery/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { albums } from "../../../data/albums";
import { Album } from "../../../types/types";
import { FaGreaterThan } from "react-icons/fa";

interface PageProps {
    params: { id: string }; // Next.js passes this automatically
}

export default function AlbumPage({ params }: PageProps) {
    const albumId = Number(params.id); // convert string to number
    const album = albums.find((a: Album) => a.id === albumId);

    if (!album) return <p className="p-8 text-center">Album not found</p>;

    return (
        <section className="p-8 text-gray-700 ">
            <Link
                href="/gallery"
                className=""
            >
                <FaGreaterThan className='rotate-180 text-sm mb-6   hover:text-red-700 h-10 w-10 flex items-center justify-center   px-4 py-2 bg-gray-50 drop-shadow-gray-400 drop-shadow-sm rounded-full  transtion-transform hover:scale-105' />
            </Link>

            <h2 className="text-xl sm:text-8xl font-tangerine font-bold  text-center mb-8">{album.coupleName}</h2>
            <p className='text-center m-10'> {album.description}</p>

            <div className="columns-2 sm:columns-2 md:columns-3 max-w-6xl gap-4 space-y-4 mx-auto">
                {album.photos.map((photo: string, index: number) => (
                    <Image
                        key={index}
                        src={`/images/Adam-Eve${album.id}/${photo}`}
                        alt={`${album.coupleName} photo ${index + 1}`}
                        width={600}
                        height={400}
                        className=" shadow-xl break-inside-avoid cursor-pointer hover:scale-105 transition-transform duration-300"
                    />
                ))}
            </div>
        </section>
    );
}
