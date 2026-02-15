import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import PropertiesPage from './pages/PropertiesPage'
import SoldListingsPage from './pages/SoldListingsPage'
import TeamPage from './pages/TeamPage'
import HomeSearchPage from './pages/HomeSearchPage'
import HomeValuationPage from './pages/HomeValuationPage'
import NeighborhoodsPage from './pages/NeighborhoodsPage'
import TestimonialsPage from './pages/TestimonialsPage'
import BuyersGuidePage from './pages/BuyersGuidePage'
import SellersGuidePage from './pages/SellersGuidePage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="properties" element={<PropertiesPage />} />
        <Route path="sold" element={<SoldListingsPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="home-search" element={<HomeSearchPage />} />
        <Route path="home-valuation" element={<HomeValuationPage />} />
        <Route path="neighborhoods" element={<NeighborhoodsPage />} />
        <Route path="testimonials" element={<TestimonialsPage />} />
        <Route path="buyers-guide" element={<BuyersGuidePage />} />
        <Route path="sellers-guide" element={<SellersGuidePage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
