import { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import siteConfig from '@/lib/config';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Our Products - ARSNR ENTERPRISES',
  description: 'Explore our comprehensive range of electrical products and solutions including energy management, power protection, wires & cables, and more.',
};

const productImages = {
  'elmeasure': '/Carousal_Items/energy-management.jpg',
  'c-s-electric': '/Carousal_Items/power-protection-control.jpeg',
  'power-flex': '/Carousal_Items/wires-and-cables.jpg',
  'vguard': '/Carousal_Items/power-water-solutions.jpg',
  'neptune': '/Carousal_Items/Industrial Solutions.png',
  'trinity-touch': '/Carousal_Items/Electrical Enclosures.jpg',
  'retail-products': '/Carousal_Items/Retail-products.jpg',
};

export default function Products() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Our Products</h1>
          <p className="text-center mt-4 text-lg max-w-2xl mx-auto">
            Comprehensive range of electrical products and solutions for industries, homes, and businesses
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteConfig.products.filter(product => product.enabled).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                description={product.description}
                image={productImages[product.id as keyof typeof productImages] || productImages['elmeasure']}
                link={product.path}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products Offered Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Products Offered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Digital Metering & Energy Management Systems (EMS)',
                image: '/Products/energy-management-system.jpg'
              },
              {
                name: 'Energy Meters, Prepaid Meters, and Smart Metering',
                image: '/Products/smart-meter.jpeg'
              },
              {
                name: 'Load Managers & Multifunction Meters with RS485/Wi-Fi Connectivity',
                image: '/Products/Load-Managers.jpg'
              },
              {
                name: 'Basic Ammeters & Voltmeters',
                image: '/Products/voltmeter-ammeter.jpg'
              },
              {
                name: 'Protection Relays with CBCTs & EFR',
                image: '/Products/CBCT.jpg'
              },
              {
                name: 'Source Changeover Devices – ACCL, ATeS & MTS',
                image: '/Products/accl.jpg'
              },
              {
                name: 'Maximum Demand Controllers & Power Quality Meters',
                image: '/Products/maximum-demand-controller.jpg'
              },
              {
                name: 'LT Switchgear',
                image: '/Products/lt-switch-gear.webp'
              }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col">
                <div className="relative h-64 w-full bg-gray-100 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={256}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>
                <div className="p-4 flex-grow">
                  <p className="text-gray-700 text-sm font-medium">{product.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Banner */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Product Categories</h2>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <p className="text-center text-gray-700 text-sm md:text-base">
              Switchgear | ATeS | ACCL | Meters | EMS | Protection Relays | Capacitors | SPD | 
              Wires & Cables | IP65 Enclosures | Plug & Sockets | Pumps & Motors | 
              Panel Accessories | Fans | Domestic Switches & Sockets | Geysers & Heat Pump Water Heaters…
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

