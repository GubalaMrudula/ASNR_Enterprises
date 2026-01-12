import HeroCarousel from '@/components/HeroCarousel';
import ProductCard from '@/components/ProductCard';
import siteConfig from '@/lib/config';
import Image from 'next/image';

const productImages = {
  'elmeasure': '/Carousal_Items/energy-management.jpg',
  'c-s-electric': '/Carousal_Items/power-protection-control.jpeg',
  'power-flex': '/Carousal_Items/wires-and-cables.jpg',
  'vguard': '/Carousal_Items/power-water-solutions.jpg',
  'neptune': '/Carousal_Items/Industrial Solutions.png',
  'trinity-touch': '/Carousal_Items/Electrical Enclosures.jpg',
  'retail-products': '/Carousal_Items/power-water-solutions.jpg',
};

export default function Home() {
  return (
    <main>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Product Categories Banner */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm md:text-base text-gray-700">
            Switchgear | ATeS | ACCL | Meters | EMS | Protection Relays | Capacitors | SPD | 
            Wires & Cables | IP65 Enclosures | Plug & Sockets | Pumps & Motors | 
            Panel Accessories | Fans | Domestic Switches & Sockets | Geysers & Heat Pump Water Heaters…
          </p>
        </div>
      </div>

      {/* Why Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">{siteConfig.homepage.whyUs.title}</h1>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">{siteConfig.homepage.whyUs.heading}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">{siteConfig.homepage.whyUs.content}</p>
              <div className="space-y-3">
                {siteConfig.homepage.whyUs.points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-green-600 font-bold text-xl mt-1">✅</span>
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/energy-management.jpg"
                alt="Why Choose ARSNR Enterprises"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">{siteConfig.homepage.products.title}</h1>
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

      {/* Channel Partners Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">Channel Partners</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We collaborate with globally reputed brands to ensure top-quality components and performance reliability
          </p>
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
