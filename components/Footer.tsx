import Link from 'next/link';
import siteConfig from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {siteConfig.tabs.filter(tab => tab.enabled).map((tab) => (
                <li key={tab.id}>
                  <Link href={tab.path} className="hover:text-yellow-400 transition flex items-center gap-2">
                    <span>→</span>
                    {tab.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {siteConfig.products.filter(product => product.enabled).map((product) => (
                <li key={product.id}>
                  <Link href={product.path} className="hover:text-yellow-400 transition flex items-center gap-2">
                    <span>→</span>
                    {product.title.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div>
                <strong className="block mb-1">{siteConfig.company.name}</strong>
                <p className="text-sm text-gray-300">{siteConfig.contact.headOffice.address}</p>
              </div>
              <div>
                <strong className="block mb-1">Branch Office</strong>
                <p className="text-sm text-gray-300">{siteConfig.contact.branchOffice.address}</p>
              </div>
              <div>
                <span className="text-sm">📞</span>
                <div className="text-sm text-gray-300">
                  {siteConfig.contact.phones.map((phone, idx) => (
                    <a key={idx} href={`tel:${phone.replace(/\s/g, '')}`} className="block hover:text-yellow-400">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Location Map</h3>
            <div className="w-full h-48 bg-gray-800 rounded">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.1234567890123!2d78.4867!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzA2LjAiTiA3OMKwMjknMTIuMSJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>© {siteConfig.company.name} | All Rights Reserved</p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0">
            GSTN: {siteConfig.company.gstn}
          </p>
        </div>
      </div>
    </footer>
  );
}

