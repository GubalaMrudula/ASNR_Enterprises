import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Electrical Enclosures - ARSNR ENTERPRISES',
  description: 'High-quality electrical panels, enclosures, cable trays, and automation components for industrial setups.',
};

export default function TrinityTouch() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Electrical Enclosures</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Electrical Enclosures & Industrial Solutions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                High-quality electrical panels, enclosures, cable trays, and automation components designed to enhance 
                operational efficiency and ensure safety in industrial setups.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We provide comprehensive solutions for electrical enclosures and industrial components, ensuring reliability 
                and performance for your electrical infrastructure.
              </p>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/Electrical Enclosures.jpg"
                alt="Electrical Enclosures"
                fill
                className="object-cover"
              />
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

