// app/blog/page.js
export default function BlogPage() {
  const posts = [
    {
      title: 'Understanding Business Contracts: Key Clauses You Should Know',
      excerpt: 'Learn about the essential clauses that every business owner should understand before signing any contract.',
      date: 'Mar 15, 2024',
      readTime: '5 min read',
      category: 'Corporate Law',
      slug: 'understanding-business-contracts'
    },
    {
      title: 'Protecting Intellectual Property in the Digital Age',
      excerpt: 'Strategies for safeguarding your intellectual property rights in an increasingly digital business landscape.',
      date: 'Mar 10, 2024',
      readTime: '4 min read',
      category: 'Intellectual Property',
      slug: 'protecting-intellectual-property'
    },
    {
      title: 'Navigating Real Estate Transactions: Common Pitfalls to Avoid',
      excerpt: 'Expert advice on avoiding common mistakes in real estate transactions that could cost you time and money.',
      date: 'Mar 5, 2024',
      readTime: '6 min read',
      category: 'Real Estate',
      slug: 'navigating-real-estate-transactions'
    },
    {
      title: 'Employment Law Updates: What Employers Need to Know',
      excerpt: 'Recent changes in employment law and how they affect your business operations.',
      date: 'Feb 28, 2024',
      readTime: '7 min read',
      category: 'Employment Law',
      slug: 'employment-law-updates'
    },
    {
      title: 'Divorce Mediation vs. Litigation: Making the Right Choice',
      excerpt: 'Understanding the differences between mediation and litigation in family law matters.',
      date: 'Feb 20, 2024',
      readTime: '8 min read',
      category: 'Family Law',
      slug: 'divorce-mediation-vs-litigation'
    },
    {
      title: 'Data Privacy Regulations: Compliance Strategies',
      excerpt: 'How to ensure your business complies with evolving data privacy regulations.',
      date: 'Feb 15, 2024',
      readTime: '6 min read',
      category: 'Corporate Law',
      slug: 'data-privacy-regulations'
    },
  ];

  const categories = ['All', 'Corporate Law', 'Litigation', 'Real Estate', 'Family Law', 'Intellectual Property', 'Employment Law'];

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        {/* Hero */}
        <div className="text-center py-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Legal <span className="gradient-text">Insights & Articles</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Expert analysis, legal updates, and practical advice to help you navigate complex legal matters.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-accent hover:text-white dark:hover:bg-accent transition-colors duration-300 font-medium"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="card group hover:shadow-xl transition-all duration-300">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                  {post.category}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                {post.title}
              </h2>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}