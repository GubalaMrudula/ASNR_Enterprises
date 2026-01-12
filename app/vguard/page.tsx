import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Power & Water Solutions - ARSNR ENTERPRISES',
  description: 'Complete range of solutions including voltage stabilizers, inverters, water heaters, pumps, fans, and switchgears.',
};

export default function VGuard() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Power & Water Solutions</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reliable Power & Water Solutions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Complete range of solutions including voltage stabilizers, inverters, inverter batteries, water heaters, 
                pumps, fans, and switchgears – ideal for both industrial and residential environments.
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-4">Energy-Efficient BLDC Fans</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Modern Brushless DC (BLDC) ceiling and pedestal fans that consume up to 60% less energy than conventional fans. 
                Ideal for energy-conscious homes, offices, and commercial spaces, delivering silent operation, longer life, 
                and cost efficiency.
              </p>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/power-water-solutions.jpg"
                alt="Power & Water Solutions"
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

