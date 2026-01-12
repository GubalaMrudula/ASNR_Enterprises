import { Metadata } from 'next';
import Image from 'next/image';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.meta.pages.customers.title,
  description: siteConfig.meta.pages.customers.description,
};

export default function Customers() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Customers</h1>
          <p className="text-center mt-4 text-lg max-w-2xl mx-auto">
            Trusted by leading industries across Power & Energy, Cement & Steel, Pharmaceuticals, IT Parks, and more
          </p>
        </div>
      </section>

      {/* Customers Grid - Using Channel Partners as they represent our key relationships */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {siteConfig.channelPartners.filter(partner => partner.enabled).map((partner, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-lg p-6 flex items-center justify-center h-32 hover:shadow-lg transition-shadow border border-gray-200"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={150}
                  height={80}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

