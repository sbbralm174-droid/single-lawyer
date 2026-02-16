// components/sections/Statistics.js
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Scale, Users, Award } from 'lucide-react';

const stats = [
  {
    icon: Briefcase,
    value: 150,
    suffix: '+',
    label: 'Cases Won',
    description: 'Successful case resolutions'
  },
  {
    icon: Scale,
    value: 500,
    suffix: '+',
    label: 'Clients Served',
    description: 'Satisfied clients'
  },
  {
    icon: Users,
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Based on client feedback'
  },
  {
    icon: Award,
    value: 25,
    suffix: '+',
    label: 'Industry Awards',
    description: 'Professional recognition'
  },
];

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-transparent">
      <div className="container-custom" ref={ref}>
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Proven <span className="gradient-text">Track Record</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Years of dedicated service and successful case outcomes speak to our commitment to excellence.
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-2xl mb-6">
                  <Icon className="h-10 w-10 text-accent" />
                </div>
                
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {isInView ? (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                    >
                      {stat.value}
                    </motion.span>
                  ) : (
                    '0'
                  )}
                  <span className="text-accent">{stat.suffix}</span>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{stat.label}</h3>
                <p className="text-gray-600 dark:text-gray-400">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}   