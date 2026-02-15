import { useRef, useState, useEffect, useCallback, Children } from 'react'

export default function Carousel({
  children,
  showArrows = true,
  showDots = true,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const childCount = Children.count(children)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return

    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4)

    // Calculate active index based on scroll position
    if (el.children.length > 0) {
      const childWidth = el.children[0].offsetWidth
      const gap = parseFloat(getComputedStyle(el).gap) || 0
      const index = Math.round(scrollLeft / (childWidth + gap))
      setActiveIndex(Math.min(index, childCount - 1))
    }
  }, [childCount])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  function scroll(direction) {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return

    const childWidth = el.children[0].offsetWidth
    const gap = parseFloat(getComputedStyle(el).gap) || 0
    const scrollAmount = childWidth + gap

    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  function scrollToIndex(index) {
    const el = scrollRef.current
    if (!el || el.children.length === 0) return

    const childWidth = el.children[0].offsetWidth
    const gap = parseFloat(getComputedStyle(el).gap) || 0

    el.scrollTo({
      left: index * (childWidth + gap),
      behavior: 'smooth',
    })
  }

  return (
    <div className={`relative ${className}`}>
      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
      >
        <style>{`[data-carousel-scroll]::-webkit-scrollbar { display: none; }`}</style>
        {Children.map(children, (child, i) => (
          <div key={i} className="snap-start flex-shrink-0">
            {child}
          </div>
        ))}
      </div>

      {/* Left arrow */}
      {showArrows && canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-navy-700 text-white rounded-full flex items-center justify-center shadow-md hover:bg-navy-800 transition-colors z-10"
          aria-label="Scroll left"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
      )}

      {/* Right arrow */}
      {showArrows && canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-navy-700 text-white rounded-full flex items-center justify-center shadow-md hover:bg-navy-800 transition-colors z-10"
          aria-label="Scroll right"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      )}

      {/* Dots */}
      {showDots && childCount > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: childCount }, (_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === activeIndex ? 'bg-navy-700' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
