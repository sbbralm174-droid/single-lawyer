// components/sections/PracticeAreas.js
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Briefcase, 
  Scale, 
  Home, 
  Users, 
  FileText, 
  Building,
  ChevronRight
} from 'lucide-react';

const practiceAreas = [
  {
    title: 'Corporate Law',
    description: 'Business formation, contracts, mergers & acquisitions, corporate governance.',
    icon: Building,
    color: 'blue',
    slug: 'corporate-law'
  },
  {
    title: 'Litigation',
    description: 'Civil litigation, dispute resolution, trial advocacy, appeals.',
    icon: Scale,
    color: 'red',
    slug: 'litigation'
  },
  {
    title: 'Real Estate',
    description: 'Property transactions, leases, zoning, landlord-tenant disputes.',
    icon: Home,
    color: 'emerald',
    slug: 'real-estate'
  },
  {
    title: 'Family Law',
    description: 'Divorce, child custody, adoption, prenuptial agreements.',
    icon: Users,
    color: 'purple',
    slug: 'family-law'
  },
  {
    title: 'Intellectual Property',
    description: 'Trademarks, copyrights, patents, trade secrets protection.',
    icon: FileText,
    color: 'amber',
    slug: 'intellectual-property'
  },
  {
    title: 'Employment Law',
    description: 'Workplace disputes, discrimination, contracts, compliance.',
    icon: Briefcase,
    color: 'indigo',
    slug: 'employment-law'
  },
];

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  red: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
  purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  indigo: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
};

export default function PracticeAreas() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Expert <span className="gradient-text">Legal Services</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive legal solutions tailored to your unique needs and objectives.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link href={`/practice-areas/${area.slug}`}>
                  <div className="card h-full hover:border-accent/30 transition-all duration-300 group">
                    <div className={`inline-flex p-3 rounded-lg ${colorClasses[area.color]} mb-6`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                      {area.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {area.description}
                    </p>
                    
                    <div className="flex items-center text-accent font-medium">
                      <span>Learn more</span>
                      <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/practice-areas" className="btn-secondary">
            View All Practice Areas
          </Link>
        </motion.div>
      </div>
    </section>
  );
}