import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Categories } from "@/components/home/Categories";
import { Testimonials } from "@/components/home/Testimonials";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/layout/Footer";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  "name": "Shree Chowdeshwari Medicals",
  "description": "Your trusted partner for health and wellness. Quality medicines, expert care, and reliable service.",
  "url": "https://shreechowdeshwarimedicals.com",
  "telephone": "+919876543210",
  "email": "info@chowdeshwarimedicals.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Station Rd, Kadugodi",
    "addressLocality": "Bengaluru",
    "addressRegion": "Karnataka",
    "postalCode": "560067",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "12.988366986262287",
    "longitude": "77.74808975861606"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:00",
      "closes": "20:00"
    }
  ],
  "priceRange": "$$",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "250"
  }
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Features />
          <Categories />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
