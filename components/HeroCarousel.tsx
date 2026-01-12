'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';
import siteConfig from '@/lib/config';

const slides = [
  {
    id: 1,
    title: siteConfig.homepage.hero.title,
    subtitle: siteConfig.homepage.hero.subtitle,
    image: '/Carousal_Items/energy-management.jpg',
    link: '/about-us'
  },
  {
    id: 2,
    title: 'Energy Management Solutions',
    subtitle: 'Advanced monitoring and metering systems',
    image: '/Carousal_Items/energy-management.jpg',
    link: '/elmeasure'
  },
  {
    id: 3,
    title: 'Power Protection & Control',
    subtitle: 'Reliable power systems for industries',
    image: '/Carousal_Items/power-protection-control.jpeg',
    link: '/c-s-electric'
  },
  {
    id: 4,
    title: 'Wires & Cables',
    subtitle: 'High-quality electrical solutions',
    image: '/Carousal_Items/wires-and-cables.jpg',
    link: '/power-flex-wires-cables'
  },
  {
    id: 5,
    title: 'Power & Water Solutions',
    subtitle: 'Complete range of electrical products',
    image: '/Carousal_Items/Retail-products.jpg',
    link: '/vguard'
  },
  {
    id: 6,
    title: 'Industrial Solutions',
    subtitle: 'Plugs, sockets, and distribution boxes',
    image: '/Carousal_Items/Industrial Solutions.png',
    link: '/neptune'
  },
  {
    id: 7,
    title: 'Electrical Enclosures',
    subtitle: 'High-quality panels and automation components',
    image: '/Carousal_Items/Electrical Enclosures.jpg',
    link: '/trinity-touch'
  }
];

export default function HeroCarousel() {
  return (
    <div className="relative">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        className="h-[600px] md:h-[700px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={slide.id === 1}
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                  <h2 className="text-2xl md:text-4xl font-semibold mb-8">{slide.subtitle}</h2>
                  <Link
                    href={slide.link}
                    className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors text-lg font-semibold"
                  >
                    {siteConfig.homepage.hero.cta}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

