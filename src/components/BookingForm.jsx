import { useState } from 'react'
import { submitBooking } from '../services/api'
import '../styles/BookingForm.css'

const BookingForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    services: [],
    date: '',
    time: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const servicesList = [
    'Cooking',
    'Cleaning',
    'Washing',
    'Car Washing',
    'Pet Caring',
    'Baby Care'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleServiceChange = (service) => {
    setFormData(prev => {
      const services = prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
      return { ...prev, services }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await submitBooking(formData)
      setSubmitStatus({ type: 'success', message: 'Booking submitted successfully!' })
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          address: '',
          services: [],
          date: '',
          time: ''
        })
        setIsSubmitting(false)
        // Close form after 2 seconds
        setTimeout(() => {
          onClose()
        }, 2000)
      }, 2000)
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Failed to submit booking. Please try again.' })
      setIsSubmitting(false)
    }
  }

  return (
    <div className="booking-overlay" onClick={onClose}>
      <div className="booking-form-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h1 className="booking-title">Aja's Home Buddy – Booking</h1>
        
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleInputChange}
              rows="4"
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="services-label">Services</label>
            <div className="services-checkboxes">
              {servicesList.map(service => (
                <label key={service} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.services.includes(service)}
                    onChange={() => handleServiceChange(service)}
                  />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <div className="input-with-icon">
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
                <span className="input-icon">📅</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <div className="input-with-icon">
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                />
                <span className="input-icon">🕐</span>
              </div>
            </div>
          </div>

          {submitStatus && (
            <div className={`submit-status ${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}

          <button 
            type="submit" 
            className="book-now-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Book Now'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingForm

