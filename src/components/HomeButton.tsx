import Link from "next/link";
import Image from "next/image";

const HomeButton: React.FC = () => {
  return (
    <Link href="/" className="fixed bottom-6 left-6 z-50">
      <div className="w-16 h-16 rounded-full overflow-hidden p-1 bg-white shadow-md hover:scale-105 transition-transform">
        <Image
          src="/nav_logo.png"
          alt="Home"
          layout="fill"
          className="w-full h-full object-cover"

        />
      </div>
    </Link>

  )



}

export default HomeButton;