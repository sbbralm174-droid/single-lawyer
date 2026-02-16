// app/blog/[slug]/page.js
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, Tag, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function BlogPostPage({ params }) {
  const { slug } = params;
  
  // In a real app, you would fetch the blog post by slug
  const post = {
    title: 'Understanding Business Contracts: Key Clauses You Should Know',
    content: `
      <p>Business contracts are the foundation of commercial relationships, yet many business owners sign them without fully understanding the implications of key clauses. In this article, we'll explore the essential clauses that every business professional should understand.</p>
      
      <h2>1. Payment Terms</h2>
      <p>Clearly defined payment terms are crucial for maintaining cash flow and avoiding disputes. Look for specifics about payment schedules, late fees, and acceptable payment methods.</p>
      
      <h2>2. Termination Clause</h2>
      <p>This clause outlines the conditions under which either party can end the contract. Pay attention to notice periods, termination fees, and what happens to work in progress.</p>
      
      <h2>3. Confidentiality Provisions</h2>
      <p>Protecting your business secrets is essential. Ensure the confidentiality clause clearly defines what information is protected and for how long.</p>
      
      <h2>4. Liability Limitations</h2>
      <p>These clauses limit the amount one party can be held responsible for if something goes wrong. Be cautious of overly broad limitations that could leave you unprotected.</p>
      
      <h2>5. Dispute Resolution</h2>
      <p>This section outlines how disputes will be handled – whether through mediation, arbitration, or litigation. Consider the location and costs involved in each option.</p>
      
      <h2>Conclusion</h2>
      <p>Understanding these key clauses can help you negotiate better terms and avoid potential legal issues down the line. When in doubt, consult with a legal professional before signing any significant contract.</p>
    `,
    excerpt: 'Learn about the essential clauses that every business owner should understand before signing any contract.',
    date: 'Mar 15, 2024',
    readTime: '5 min read',
    author: 'Johnathan Wright',
    category: 'Corporate Law',
    tags: ['Contracts', 'Business Law', 'Legal Advice']
  };

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            href="/blog" 
            className="inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-accent transition-colors duration-300"
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            Back to Articles
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6">
            {post.category}
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-8">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-12 rounded-2xl overflow-hidden">
          <div className="aspect-[16/9] bg-gradient-to-br from-primary to-accent" />
        </div>

        {/* Content */}
        <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-12">
          <span className="flex items-center font-semibold">
            <Tag className="h-4 w-4 mr-2" />
            Tags:
          </span>
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Author Bio */}
        <div className="card bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">About the Author</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Johnathan Wright is a corporate attorney with over 15 years of experience helping 
                businesses navigate complex legal challenges. He specializes in contract law, mergers 
                and acquisitions, and corporate governance.
              </p>
              <Link href="/about" className="text-accent font-semibold hover:underline">
                View Full Bio →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}