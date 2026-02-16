// app/case-success/page.js
import { Trophy, TrendingUp, Target, Shield } from 'lucide-react';

export default function CaseSuccessPage() {
  const caseStudies = [
    {
      title: 'Multi-Million Dollar Merger',
      description: 'Successfully negotiated and closed a complex $50M merger between two tech companies.',
      outcome: 'Favorable terms for our client',
      category: 'Corporate Law',
      icon: TrendingUp
    },
    {
      title: 'Intellectual Property Protection',
      description: 'Defended a startup against patent infringement claims, saving them from costly litigation.',
      outcome: 'Case dismissed',
      category: 'Intellectual Property',
      icon: Shield
    },
    {
      title: 'Real Estate Development',
      description: 'Navigated zoning and regulatory challenges for a major mixed-use development project.',
      outcome: 'All approvals obtained',
      category: 'Real Estate',
      icon: Target
    },
    {
      title: 'Employment Dispute Resolution',
      description: 'Resolved a complex wrongful termination case through strategic negotiation.',
      outcome: 'Settlement reached',
      category: 'Employment Law',
      icon: Trophy
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        {/* Hero */}
        <div className="text-center py-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Case <span className="gradient-text">Success Stories</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A track record of successful outcomes and satisfied clients across various legal domains.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">98%</div>
            <div className="text-gray-600 dark:text-gray-300">Success Rate</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">150+</div>
            <div className="text-gray-600 dark:text-gray-300">Cases Won</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">$100M+</div>
            <div className="text-gray-600 dark:text-gray-300">Recovered</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">500+</div>
            <div className="text-gray-600 dark:text-gray-300">Clients Served</div>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Notable Case Studies</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((caseStudy, index) => {
              const Icon = caseStudy.icon;
              return (
                <div key={index} className="card">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                    </div>
                    <div>
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary dark:text-primary-light text-sm font-semibold rounded-full mb-3">
                        {caseStudy.category}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{caseStudy.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {caseStudy.description}
                      </p>
                      <div className="inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold">
                        ✓ {caseStudy.outcome}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonial Highlight */}
        <div className="bg-gradient-to-r from-primary to-primary/80 dark:from-primary dark:to-primary/90 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <Trophy className="h-12 w-12 mx-auto mb-6" />
            <blockquote className="text-2xl italic mb-8">
              "Johnathan's expertise and dedication were instrumental in achieving a successful outcome 
              in our complex litigation matter. His strategic approach and attention to detail made all 
              the difference."
            </blockquote>
            <div>
              <div className="font-bold text-lg">Robert Anderson</div>
              <div className="text-gray-200">General Counsel, Fortune 500 Company</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}