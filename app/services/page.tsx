import { Metadata } from 'next';
import Image from 'next/image';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.meta.pages.services.title,
  description: siteConfig.meta.pages.services.description,
};

const services = [
  {
    title: 'HT Yard Construction',
    description: 'AB Switch Installation, CT/PT Units & Transformer Erection, Earth Pit & Earthing System Construction, Lightning Arrester Installation, Testing & Commissioning of HT Yard Equipment',
    image: '/Services/ht-yard-construction.jpg'
  },
  {
    title: 'HT Services',
    description: 'Service & Spares Supply of All Major Brands, VCB (Vacuum Circuit Breakers), SF6 Circuit Breakers, RMU (Ring Main Units), LBS (Load Break Switches)',
    image: '/Services/ht-services.jpg'
  },
  {
    title: 'LT Services',
    description: 'ACB / MCCB / MCB Servicing, Capacitor Panels & Change Over Switches, Supply of Switchgear & Control Components',
    image: '/Services/lt-services.jpg'
  },
  {
    title: 'Transformer Services',
    description: 'Oil Filtration & Replacement, Transformer Testing & Servicing, Spares Supply, Erection & Commissioning',
    image: '/Services/transformer-services.jpeg'
  },
  {
    title: 'Capacitor Bank Services',
    description: 'Capacitor Panels Wiring & Installation, Maintenance & Spares Support for All Brands, Power Factor Improvement & Harmonic Solutions',
    image: '/Services/capacitor-bank-services.jpeg'
  },
  {
    title: 'Testing & Relay Calibration',
    description: 'Overcurrent, Earth Fault & Motor Protection Relays, UV/OV & Transformer Protection Relays, HT/LT Breaker Testing & Functional Verification',
    image: '/Services/Testing & Relay Calibration.jpg'
  },
  {
    title: 'Switchgear & Control Services',
    description: 'Multifunctional Relays, Energy Meters & Timers, Power Factor & UV/OV Relays, Shunt/Closing Coils, Control & Metering Items',
    image: '/Services/Switchgear & Control Services.jpg'
  },
  {
    title: 'HT/LT Cables & Wiring',
    description: 'Supply, Laying & Termination of Power/Control Cables, End Kits, Joint Kits & Cable Tray Installation',
    image: '/Services/HT:LT Cables & Wiring.jpg'
  },
  {
    title: 'Panel Manufacturing',
    description: 'Design, Fabrication, Assembly & Testing, APFC, AMF, Synchronizing & Control Panels, Retro-fitting, Upgradation & Custom Solutions',
    image: '/Services/Panel Manufacturing.jpg'
  },
  {
    title: 'Earthing Systems',
    description: 'Chemical & Conventional Earthing, GI / Copper Electrode Installation, Earth Pit Construction & Testing, Lightning Arrestor Systems',
    image: '/Services/Earthing Systems.jpeg'
  }
];

export default function Services() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Services</h1>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                At <strong>{siteConfig.company.name}</strong>, we take pride in delivering smart, scalable, and sustainable 
                electrical and automation solutions across industrial, commercial, and residential sectors. Our team of seasoned 
                professionals brings deep technical expertise to understand your unique challenges and deliver tailor-made solutions 
                that drive efficiency and innovation.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We specialize in powering industries, homes, and businesses through advanced systems that enhance performance, 
                ensure safety, and support long-term sustainability. Backed by globally trusted brands and innovative technologies, 
                our services are designed to meet the evolving needs of modern infrastructure.
              </p>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/energy-management.jpg"
                alt="Services"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Services List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Electrical Maintenance Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">🧰 Electrical Maintenance Services</h1>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            We undertake Comprehensive & Preventive Maintenance Contracts for:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Hospitals & Hotels',
              'Apartments & Commercial Buildings',
              'Industrial Units & Factories',
              'Educational Institutions',
              'Public Sector & Government Facilities'
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-gray-700 font-medium text-center">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-700 mt-8 max-w-3xl mx-auto">
            Services include periodic inspections, thermographic analysis, and power quality checks ensuring 
            uninterrupted, safe operations.
          </p>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">🏗️ Industries We Serve</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'Power & Energy',
              'Cement & Steel',
              'Pharmaceuticals & Process Industries',
              'Software & IT Parks',
              'Solar & Renewable Energy Plants',
              'Gas & Petrochemical Plants',
              'Hotels & Hospitals',
              'Educational Institutions',
              'Railways & Infrastructure Projects'
            ].map((industry, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-900">
                <p className="text-gray-700 font-medium">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

