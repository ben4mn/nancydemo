import { Link } from 'react-router-dom'
import PageHero from '../components/layout/PageHero'
import { blogPosts } from '../data/blogPosts'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Montana real estate insights & updates"
        image="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group block bg-white hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category badge */}
                <span className="absolute top-4 left-4 bg-teal-500 text-white text-xs px-3 py-1 uppercase tracking-[0.15em] font-semibold">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl text-navy-700 mb-2 group-hover:text-teal-500 transition-colors uppercase tracking-wider leading-snug">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <time
                    dateTime={post.date}
                    className="text-gray-400 text-xs uppercase tracking-[0.15em]"
                  >
                    {formatDate(post.date)}
                  </time>
                  <span className="text-teal-500 text-sm font-semibold uppercase tracking-[0.15em] group-hover:translate-x-1 transition-transform">
                    Read More
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
