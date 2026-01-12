import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: 'Energy Management Solutions - ARSNR ENTERPRISES',
  description: 'Advanced energy monitoring and metering systems for industries, IT parks, commercial complexes, and residential buildings.',
};

export default function Elmeasure() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Energy Management Solutions</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/energy-management.jpg"
                alt="Energy Management Solutions"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Energy Management & Digital Metering Solutions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Advanced energy monitoring and metering systems for industries, IT parks, commercial complexes, and residential buildings. 
                These solutions offer precision analytics, real-time monitoring, and cost-saving insights for optimized energy usage.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Whether you're managing a factory, IT park, residential complex, or a commercial establishment, we help you make 
                data-driven energy decisions with industry-proven solutions.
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

