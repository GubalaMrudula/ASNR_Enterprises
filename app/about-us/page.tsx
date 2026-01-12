import { Metadata } from 'next';
import Image from 'next/image';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.meta.pages.about.title,
  description: siteConfig.meta.pages.about.description,
};

export default function AboutUs() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">About Us</h1>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {siteConfig.sections.about.heading}
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {siteConfig.sections.about.content}
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                With a technically strong team, in-house manufacturing facilities, and partnerships with reputed OEMs, 
                <strong> {siteConfig.company.name}</strong> ensures safe, reliable, and energy-efficient electrical systems 
                that meet Indian and international standards.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We are proud to be associated with <strong>Danfoss / Mitsubishi / Delta, BCH / C&S Electric, 
                Finolex / Polycab / RR Kabel, L&T Electrical & Automation, Neptune India, and Trinity Touch</strong> as our 
                principal partners, ensuring top-quality products and solutions for our customers.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our dedicated Sales & Service team is thoroughly trained by our Principal Companies, ensuring expertise 
                in their respective products and systems. This specialized training enables us to provide superior support, 
                efficient solutions, and exceptional service to our clients.
              </p>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src="/Carousal_Items/energy-management.jpg"
                alt="About ARSNR Enterprises"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">Vision & Mission</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src="/Vission_and_mission/mission.jpeg"
                  alt="Mission"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{siteConfig.sections.visionMission.mission.title}</h3>
                <p className="text-gray-700 leading-relaxed">{siteConfig.sections.visionMission.mission.content}</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src="/Vission_and_mission/vision.jpeg"
                  alt="Vision"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{siteConfig.sections.visionMission.vision.title}</h3>
                <p className="text-gray-700 leading-relaxed">{siteConfig.sections.visionMission.vision.content}</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src="/Vission_and_mission/motto.jpg"
                  alt="Our Motto"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Motto</h3>
                <p className="text-gray-700 leading-relaxed font-semibold text-lg mb-2">"{siteConfig.company.motto}"</p>
                <p className="text-gray-700 leading-relaxed">
                  Delivering trust, technology, and power reliability through professional electrical excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">⚙️ Core Capabilities</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'LV & HT Power Distribution Systems',
              'Electrical Schematics, SLDs & Layouts',
              'Substation Automation, PLC, DCS, SCADA, VFD Control Systems',
              'Earthing, Lightning & Lighting Protection Systems',
              'Cable Engineering & Routing Design',
              'Relay Coordination & Protection Studies',
              'Load Flow, Short-Circuit & Harmonic Studies',
              'Energy Optimization & Power Quality Management',
              'Solar Power Solutions (Grid / Rooftop, Net Metering, ROI Analysis)',
              'Testing & Commissioning of HT/LT Panels, MCCs, DGs & Automation Systems'
            ].map((capability, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-900">
                <p className="text-gray-700">{capability}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">🏭 Manufacturing Facilities</h1>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            <strong>{siteConfig.company.name}</strong> operates two modern LT Panel manufacturing plants in Hyderabad, 
            equipped with advanced fabrication, wiring, and testing setups.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Power Control Centers (PCC)',
              'Motor Control Centers (MCC)',
              'Automatic Power Factor Correction (APFC) Panels',
              'Drive, PLC & Automation Panels',
              'Synchronizing & AMF Panels',
              'Distribution Boards, DB Boxes & Custom Panels'
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-700 mt-8 max-w-3xl mx-auto">
            Supported by 30+ electrical contractors, 20+ sub-dealers, and a strong service network across 
            Telangana & Andhra Pradesh, we ensure fast delivery, installation, and service support.
          </p>
        </div>
      </section>

      {/* Channel Partners */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">🤝 Channel Partners</h1>
          <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto">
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

