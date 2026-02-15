import { Link } from 'react-router-dom'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'
import { blogPosts } from '../../data/blogPosts'
import { useScrollReveal } from '../../hooks/useScrollReveal'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function HomeBlog() {
  const [ref, isVisible] = useScrollReveal()
  const latestPosts = blogPosts.slice(0, 3)

  return (
    <section className="bg-cream-50 py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <SectionHeading
          subtitle="Blog"
          title="Latest Insights"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {latestPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group block bg-white hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category badge */}
                <span className="absolute top-4 left-4 bg-teal-500 text-white text-xs uppercase tracking-[0.15em] font-semibold px-3 py-1">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl text-navy-700 mb-2 group-hover:text-teal-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-xs">{formatDate(post.date)}</span>
                  <span className="text-teal-500 text-sm font-semibold uppercase tracking-[0.1em] group-hover:underline">
                    Read More
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button to="/blog">View All Posts</Button>
        </div>
      </div>
    </section>
  )
}
