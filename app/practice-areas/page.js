// app/practice-areas/page.js
import PracticeAreas from '@/components/sections/PracticeAreas';
import Consultation from '@/components/sections/Consultation';

export default function PracticeAreasPage() {
  return (
    <div className="pt-24">
      <div className="container-custom py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Practice Areas</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive legal services tailored to meet your specific needs. 
            Each area receives the same level of dedication, expertise, and attention to detail.
          </p>
        </div>
      </div>
      
      <PracticeAreas />
      <Consultation />
    </div>
  );
}