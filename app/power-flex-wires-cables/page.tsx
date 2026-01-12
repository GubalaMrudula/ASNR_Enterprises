import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Wires & Cables - ARSNR ENTERPRISES',
  description: 'Durable, high-quality wires and cables designed for long-lasting performance in industrial and residential installations.',
};

export default function PowerFlex() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Wires & Cables</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/wires-and-cables.jpg"
                alt="Wires & Cables"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Industrial & Residential Wiring Solutions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Durable, high-quality wires and cables designed for long-lasting performance in industrial and residential 
                electrical installations, meeting the highest standards of safety and reliability.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We offer a complete range of power, control, and communication cables from trusted manufacturers, ensuring 
                quality and performance for all your electrical needs.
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

