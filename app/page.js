// app/page.js
import Hero from '@/components/sections/Hero';
import AboutPreview from '@/components/sections/AboutPreview';
import PracticeAreas from '@/components/sections/PracticeAreas';
import Statistics from '@/components/sections/Statistics';
import Testimonials from '@/components/sections/Testimonials';
import BlogPreview from '@/components/sections/BlogPreview';
import Consultation from '@/components/sections/Consultation';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <PracticeAreas />
      <Statistics />
      <Testimonials />
      <BlogPreview />
      <Consultation />
    </>
  );
}