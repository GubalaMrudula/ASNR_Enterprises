import { Metadata } from 'next';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.meta.pages.downloads.title,
  description: siteConfig.meta.pages.downloads.description,
};

const downloads = [
  {
    category: 'C & S',
    files: [
      { name: 'C & S', url: '#' }
    ]
  },
  {
    category: 'Neptune',
    files: [
      { name: 'Neptune', url: '#' }
    ]
  },
  {
    category: 'Powerflex',
    files: [
      { name: 'Powerflex', url: '#' }
    ]
  },
  {
    category: 'Vector Brochure',
    files: [
      { name: 'Vector Brochure', url: '#' }
    ]
  },
  {
    category: 'Elmeasure',
    files: [
      { name: 'ACCL', url: '#' },
      { name: 'ATEs', url: '#' },
      { name: 'BASIC METER', url: '#' },
      { name: 'DC ENERGY METERS', url: '#' },
      { name: 'IELR CATALOG', url: '#' },
      { name: 'MULTIFUNCTIONAL ENERGY METERS', url: '#' },
      { name: 'Smart Meter', url: '#' }
    ]
  },
  {
    category: 'Trinity Touch',
    files: [
      { name: 'Enclosures', url: '#' },
      { name: 'Trinity Touch Wiring Duct', url: '#' }
    ]
  },
  {
    category: 'V-Guard',
    files: [
      { name: 'Matteo Catalogue', url: '#' },
      { name: 'VGUARD INVIDIA', url: '#' },
      { name: 'V-Guard Fans', url: '#' },
      { name: 'V-Guard Electric Water Heaters', url: '#' },
      { name: 'V-Guard Heat Pump DHP CHP', url: '#' }
    ]
  }
];

export default function Downloads() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Downloads</h1>
        </div>
      </section>

      {/* Downloads Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            {downloads.map((category, categoryIdx) => (
              <div key={categoryIdx}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.files.map((file, fileIdx) => (
                    <a
                      key={fileIdx}
                      href={file.url}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                    >
                      <svg className="w-8 h-8 text-blue-900 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-700 font-medium">{file.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

