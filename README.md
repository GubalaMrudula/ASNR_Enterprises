# ARSNR ENTERPRISES Website

A production-ready clone of Vector Engineers website, customized for ARSNR ENTERPRISES with dynamic JSON configuration system.

## Features

- ✅ **Next.js 16** with App Router
- ✅ **Tailwind CSS 4** for styling
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **SEO Optimized** - Meta tags and descriptions
- ✅ **Dynamic Configuration** - JSON-based content management
- ✅ **Hero Carousel** - Swiper.js powered slider
- ✅ **Smooth Animations** - Scroll effects and transitions
- ✅ **Contact Form** - Functional enquiry form
- ✅ **Product Pages** - Individual pages for each product category

## Project Structure

```
asnr-enterprises/
├── app/                    # Next.js App Router pages
│   ├── about-us/          # About Us page
│   ├── services/          # Services page
│   ├── downloads/         # Downloads page
│   ├── customers/         # Customers page
│   ├── contact-us/        # Contact page
│   ├── elmeasure/         # Energy Management product page
│   ├── c-s-electric/      # Power Protection product page
│   ├── power-flex-wires-cables/  # Wires & Cables product page
│   ├── vguard/            # Power & Water product page
│   ├── neptune/            # Industrial Plugs product page
│   ├── trinity-touch/     # Electrical Enclosures product page
│   ├── retail-products/   # Retail Products page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Site header with navigation
│   ├── Footer.tsx        # Site footer
│   ├── ScrollToTop.tsx   # Scroll to top button
│   ├── HeroCarousel.tsx   # Homepage carousel
│   └── ProductCard.tsx   # Product card component
├── config/                # Configuration files
│   └── site-config.json   # Main site configuration
├── lib/                   # Utility files
│   └── config.ts          # Config type definitions
└── public/                # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Configuration System

All site content is controlled through `config/site-config.json`. You can update:

- **Tabs/Navigation**: Enable/disable tabs, change titles
- **Page Titles**: Update page titles and meta descriptions
- **Company Information**: Contact details, addresses
- **Products**: Add/remove products, update descriptions
- **Content Sections**: Homepage content, about us, services

### Example: Updating Navigation

Edit `config/site-config.json`:

```json
{
  "tabs": [
    { "id": "home", "title": "Home", "enabled": true, "path": "/" },
    { "id": "about", "title": "About Us", "enabled": true, "path": "/about-us" }
  ]
}
```

Changes take effect immediately - no code changes required!

## Routing Map

See [ROUTING_MAP.md](./ROUTING_MAP.md) for complete list of all routes.

### Main Routes
- `/` - Homepage
- `/about-us` - About Us
- `/services` - Services
- `/downloads` - Downloads
- `/customers` - Customers
- `/contact-us` - Contact Us

### Product Routes
- `/elmeasure` - Energy Management Solutions
- `/c-s-electric` - Power Protection & Control
- `/power-flex-wires-cables` - Wires & Cables
- `/vguard` - Power & Water Solutions
- `/neptune` - Industrial Plugs & Sockets
- `/trinity-touch` - Electrical Enclosures
- `/retail-products` - Retail Products

## Image URLs

All images are sourced from Unsplash (royalty-free). See [IMAGE_URLS.md](./IMAGE_URLS.md) for complete list.

## Text Mapping

See [TEXT_MAPPING.md](./TEXT_MAPPING.md) for detailed mapping of original text to ARSNR content.

## Key Features

### Dynamic Configuration
- All content controlled via JSON
- No code changes needed for content updates
- Easy to maintain and update

### SEO Optimized
- Meta tags for all pages
- Semantic HTML structure
- Optimized images with Next.js Image component

### Responsive Design
- Mobile-first approach
- Works on all screen sizes
- Touch-friendly navigation

### Performance
- Optimized images
- Lazy loading
- Code splitting
- Fast page loads

## Customization

### Changing Colors
Edit `app/globals.css` or use Tailwind classes directly.

### Adding New Pages
1. Create new page in `app/[page-name]/page.tsx`
2. Add route to `config/site-config.json`
3. Update navigation if needed

### Updating Images
1. Find images from Unsplash/Pexels
2. Update URLs in component files
3. Update `IMAGE_URLS.md` documentation

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

The site can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Swiper.js** - Carousel component

## License

This project is proprietary and confidential.

## Support

For questions or issues, contact:
- Email: info.arsnr@gmail.com
- Phone: 63040 81212 / 86397 52083 / 93466 17366

---

**ARSNR ENTERPRISES** - Powering Excellence with Electrical Engineering Expertise
