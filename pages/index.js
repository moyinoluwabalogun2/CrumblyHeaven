import Head from 'next/head';
import HeroSection from '../components/Home/HeroSection';
import CategorySection from '../components/Home/CategorySection';
import AIRecommendation from '../components/Home/AIRecommendation';
import TestimonialsSection from '../components/Home/TestimonialsSection';
import GallerySection from '../components/Home/GallerySection';
import ContactSection from '../components/Home/ContactSection';

export default function Home() {
  return (
    <>
      <Head>
        <title>Crumbly Heaven - Fresh Pastries & Delicious Snacks</title>
        <meta name="description" content="Discover the best pastries, cakes, and snacks at Crumbly Heaven." />
      </Head>
      <HeroSection />
      <CategorySection />
      <AIRecommendation />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}