import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import BookingForm from './components/BookingForm'
import Home from './pages/Home'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Footer from './components/Footer'

function App() {
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false)

  const openBookingForm = () => {
    setIsBookingFormOpen(true)
  }

  const closeBookingForm = () => {
    setIsBookingFormOpen(false)
  }

  return (
    <div className="app">
      <Navigation onBookClick={openBookingForm} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onBookClick={openBookingForm} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      {isBookingFormOpen && (
        <BookingForm onClose={closeBookingForm} />
      )}
    </div>
  )
}

export default App

