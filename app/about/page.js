// app/about/page.js
"use client"

import { motion } from 'framer-motion';
import { 
  Award, 
  GraduationCap, 
  Briefcase, 
  Target, 
  BookOpen, 
  Users,
  Calendar,
  MapPin
} from 'lucide-react';

export default function AboutPage() {
  const education = [
    {
      institution: 'Harvard Law School',
      degree: 'Juris Doctor',
      year: '2005-2008',
      honors: 'Magna Cum Laude'
    },
    {
      institution: 'Stanford University',
      degree: 'Bachelor of Arts in Political Science',
      year: '2001-2005',
      honors: 'Summa Cum Laude'
    }
  ];

  const certifications = [
    'State Bar of New York',
    'State Bar of California',
    'Supreme Court of the United States',
    'American Bar Association',
    'New York State Trial Lawyers Association'
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-transparent">
        <div className="container-custom py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="gradient-text">Johnathan Wright</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A dedicated legal professional with over 15 years of experience providing 
              exceptional representation and achieving successful outcomes for clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Biography */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-8">Professional Biography</h2>
              
              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300">
                <p>
                  Johnathan Wright is a distinguished attorney specializing in corporate law and litigation. 
                  With over 15 years of experience, he has built a reputation for providing strategic legal 
                  counsel and achieving exceptional results for his clients.
                </p>
                
                <p>
                  After graduating Magna Cum Laude from Harvard Law School, Johnathan began his career at 
                  a prestigious international law firm, where he handled complex corporate transactions and 
                  high-stakes litigation. This experience provided him with invaluable insights into the 
                  legal challenges faced by businesses of all sizes.
                </p>
                
                <p>
                  In 2015, Johnathan established his own practice with a mission to provide personalized, 
                  high-quality legal services. He believes that every client deserves individual attention 
                  and customized legal strategies that align with their specific goals and circumstances.
                </p>
                
                <p>
                  Throughout his career, Johnathan has successfully represented clients in numerous 
                  high-profile cases and complex transactions, earning recognition from both clients and 
                  peers in the legal community.
                </p>
              </div>

              {/* Philosophy */}
              <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 dark:from-primary/10 dark:to-transparent rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Target className="h-6 w-6 text-accent mr-3" />
                  Practice Philosophy
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  "I believe that effective legal representation begins with understanding my clients' 
                  unique needs and objectives. My approach combines thorough preparation, strategic thinking, 
                  and clear communication to achieve the best possible outcomes. I am committed to providing 
                  honest advice, aggressive advocacy when needed, and compassionate support throughout 
                  the legal process."
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Education */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <GraduationCap className="h-5 w-5 text-accent mr-2" />
                  Education
                </h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={index} className="pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0 last:pb-0">
                      <h4 className="font-bold text-lg">{edu.institution}</h4>
                      <p className="text-accent font-medium">{edu.degree}</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{edu.year}</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm">{edu.honors}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar Admissions */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <BookOpen className="h-5 w-5 text-accent mr-2" />
                  Bar Admissions
                </h3>
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                      <span className="text-gray-600 dark:text-gray-300">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Facts */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Briefcase className="h-5 w-5 text-accent mr-2" />
                  Quick Facts
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Experience</span>
                    <span className="font-bold">15+ Years</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Cases Handled</span>
                    <span className="font-bold">500+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Client Satisfaction</span>
                    <span className="font-bold text-green-600">98%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Languages</span>
                    <span className="font-bold">English, Spanish</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}