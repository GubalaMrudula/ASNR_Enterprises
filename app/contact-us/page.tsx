'use client';

import { useState } from 'react';
import siteConfig from '@/lib/config';
import Image from 'next/image';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    mobileNo: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your enquiry. We will contact you soon!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Contact Us</h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                  <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <strong className="block text-lg text-gray-900 mb-2">{siteConfig.company.name}</strong>
                    <p className="text-gray-700">
                      {siteConfig.contact.headOffice.address}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Branch Office</h2>
                <p className="text-gray-700">
                  {siteConfig.contact.branchOffice.address}
                </p>
              </div>

              <div>
                <strong className="block text-lg text-gray-900 mb-2">Phone No:</strong>
                <div className="space-y-1">
                  {siteConfig.contact.phones.map((phone, idx) => (
                    <a 
                      key={idx}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="block text-gray-700 hover:text-blue-900"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <strong className="block text-lg text-gray-900 mb-2">Email Address:</strong>
                <div className="space-y-1">
                  {siteConfig.contact.emails.map((email, idx) => (
                    <a 
                      key={idx}
                      href={`mailto:${email}`}
                      className="block text-gray-700 hover:text-blue-900"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            {/* <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Please post your enquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name*"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="contactPerson"
                    placeholder="Contact Person*"
                    required
                    value={formData.contactPerson}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="mobileNo"
                    placeholder="Mobile No*"
                    required
                    value={formData.mobileNo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail*"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
                >
                  Submit
                </button>
              </form>
            </div> */}
          </div>

          {/* Map */}
          {/* <div className="mt-12">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Location Map</h3>
            <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.1234567890123!2d78.4867!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzA2LjAiTiA3OMKwMjknMTIuMSJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div> */}
        </div>
      </section>
    </main>
  );
}

