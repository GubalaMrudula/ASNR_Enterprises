import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Industrial Plugs & Sockets - ARSNR ENTERPRISES',
  description: 'Rugged, high-performance industrial plugs, sockets, and distribution boxes for demanding applications.',
};

export default function Neptune() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Industrial Plugs & Sockets</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/Industrial Solutions.png"
                alt="Industrial Plugs & Sockets"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Industrial Plugs & Sockets Solutions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Rugged, high-performance industrial plugs, sockets, and distribution boxes built for demanding applications 
                in manufacturing units, commercial spaces, and infrastructure projects.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We provide reliable and durable industrial electrical components that meet the highest safety and performance 
                standards for various industrial applications.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact-us"
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
            >
              Contact us today
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

