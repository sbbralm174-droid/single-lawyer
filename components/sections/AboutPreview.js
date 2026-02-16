// components/sections/AboutPreview.js
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, GraduationCap, Target, User, Calendar, ChevronRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary to-primary/70" />
            </div>
            
            {/* Experience Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-accent text-white p-8 rounded-2xl shadow-2xl"
            >
              <div className="text-center">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm font-medium">Years Experience</div>
                <Calendar className="h-8 w-8 mx-auto mt-2" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Meet <span className="gradient-text">Johnathan Wright</span>
            </h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              A distinguished attorney with over 15 years of experience in corporate law and litigation. 
              I am committed to providing exceptional legal representation with integrity, dedication, 
              and a focus on achieving the best possible outcomes for my clients.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              My practice philosophy centers on building strong attorney-client relationships based on 
              trust, clear communication, and strategic thinking. I believe that every case deserves 
              personalized attention and creative legal solutions.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Award-Winning Representation</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Recognized by Legal Elite for excellence in corporate law and litigation.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Top-Tier Education</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Juris Doctor from Harvard Law School, admitted to practice in multiple states.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Target className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Client-Focused Approach</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Dedicated to understanding your unique situation and achieving your legal goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/about" className="btn-primary inline-flex items-center justify-center">
                <User className="mr-2 h-5 w-5" />
                Full Biography
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <a href="#contact" className="btn-secondary">
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}