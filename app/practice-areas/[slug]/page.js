// app/practice-areas/[slug]/page.js
import { notFound } from 'next/navigation';

export default function PracticeAreaDetailPage({ params }) {
  const { slug } = params;
  
  const practiceAreas = {
    'corporate-law': {
      title: 'Corporate Law',
      description: 'Expert legal counsel for businesses of all sizes.',
      content: 'Corporate law services including business formation, contracts, mergers & acquisitions, corporate governance, and compliance.',
      services: [
        'Business Formation & Structuring',
        'Contracts & Agreements',
        'Mergers & Acquisitions',
        'Corporate Governance',
        'Compliance & Regulatory Matters',
        'Shareholder Agreements'
      ]
    },
    'litigation': {
      title: 'Litigation',
      description: 'Aggressive representation in civil disputes.',
      content: 'Comprehensive litigation services including civil litigation, dispute resolution, trial advocacy, and appeals.',
      services: [
        'Civil Litigation',
        'Dispute Resolution',
        'Trial Advocacy',
        'Appeals',
        'Alternative Dispute Resolution',
        'Class Action Defense'
      ]
    }
  };

  const area = practiceAreas[slug];

  if (!area) {
    notFound();
  }

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          {area.title}
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          {area.description}
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <p>{area.content}</p>
        </div>

        <div className="card mb-12">
          <h2 className="text-2xl font-bold mb-6">Services Included</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {area.services.map((service, index) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                <span className="text-gray-700 dark:text-gray-300">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}