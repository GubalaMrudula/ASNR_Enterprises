import Link from 'next/link';
import Image from 'next/image';

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ProductCard({ title, description, image, link }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <p className="text-gray-700 mb-4 line-clamp-3">{description}</p>
        <Link
          href={link}
          className="text-blue-900 font-semibold hover:text-blue-700 transition-colors inline-flex items-center gap-2"
        >
          Read More
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}

