// app/gallery/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { albums } from "../../../data/albums";
import { FaGreaterThan } from "react-icons/fa";

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const album = albums.find((album) => String(album.id) === id);

    if (!album) notFound();

    return (
        <section className="p-8 text-gray-700 ">
            <Link
                href="/gallery"
                aria-label="Back to wedding stories"
            >
                <FaGreaterThan className='rotate-180 text-sm mb-6   hover:text-red-700 h-10 w-10 flex items-center justify-center   px-4 py-2 bg-gray-50 drop-shadow-gray-400 drop-shadow-sm rounded-full  transtion-transform hover:scale-105' />
            </Link>

            <h2 className="text-xl sm:text-8xl font-tangerine font-bold  text-center mb-8">{album.title}</h2>
            <p className="mt-6 text-center">{album.description}</p>
            <p className="mb-10 mt-2 text-center text-sm text-gray-600">AI-generated wedding concept</p>

            <div className="columns-2 sm:columns-2 md:columns-3 max-w-6xl gap-4 space-y-4 mx-auto">
                {album.photos.map((photo, index) => (
                    <Image
                        key={photo}
                        src={photo}
                        alt={`${album.title} photo ${index + 1}`}
                        width={512}
                        height={768}
                        sizes="(max-width: 767px) 50vw, (max-width: 1216px) 33vw, 374px"
                        className="h-auto w-full shadow-xl break-inside-avoid"
                    />
                ))}
            </div>
        </section>
    );
}
