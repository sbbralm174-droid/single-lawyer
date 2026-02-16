// components/sections/BlogPreview.js
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, User, ChevronRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Understanding Business Contracts: Key Clauses You Should Know',
    excerpt: 'Learn about the essential clauses that every business owner should understand before signing any contract.',
    date: 'Mar 15, 2024',
    readTime: '5 min read',
    author: 'Johnathan Wright',
    category: 'Corporate Law',
    slug: 'understanding-business-contracts'
  },
  {
    title: 'Protecting Intellectual Property in the Digital Age',
    excerpt: 'Strategies for safeguarding your intellectual property rights in an increasingly digital business landscape.',
    date: 'Mar 10, 2024',
    readTime: '4 min read',
    author: 'Johnathan Wright',
    category: 'Intellectual Property',
    slug: 'protecting-intellectual-property'
  },
  {
    title: 'Navigating Real Estate Transactions: Common Pitfalls to Avoid',
    excerpt: 'Expert advice on avoiding common mistakes in real estate transactions that could cost you time and money.',
    date: 'Mar 5, 2024',
    readTime: '6 min read',
    author: 'Johnathan Wright',
    category: 'Real Estate',
    slug: 'navigating-real-estate-transactions'
  },
];

export default function BlogPreview() {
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
              Latest <span className="gradient-text">Legal Insights</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Stay informed with expert analysis on current legal topics and trends.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="card h-full hover:border-accent/30 transition-all duration-300 group">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-accent font-medium">
                    <span>Read Article</span>
                    <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <Link href="/blog" className="btn-secondary">
            View All Articles
          </Link>
        </motion.div>
      </div>
    </section>
  );
}