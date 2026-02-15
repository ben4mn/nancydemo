import HomeHero from '../components/home/HomeHero'
import HomeResources from '../components/home/HomeResources'
import HomeAbout from '../components/home/HomeAbout'
import HomeTestimonials from '../components/home/HomeTestimonials'
import HomeFeatured from '../components/home/HomeFeatured'
import HomeValuation from '../components/home/HomeValuation'
import HomeNeighborhoods from '../components/home/HomeNeighborhoods'
import HomeBlog from '../components/home/HomeBlog'
import HomeNewsletter from '../components/home/HomeNewsletter'
import HomeCTA from '../components/home/HomeCTA'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeResources />
      <HomeAbout />
      <HomeTestimonials />
      <HomeFeatured />
      <HomeValuation />
      <HomeNeighborhoods />
      <HomeBlog />
      <HomeNewsletter />
      <HomeCTA />
    </>
  )
}
