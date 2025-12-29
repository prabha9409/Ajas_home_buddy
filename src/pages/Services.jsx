import '../styles/Services.css'

const Services = () => {
  const services = [
    {
      icon: '🍳',
      title: 'Cooking',
      description: 'Professional cooking services for your daily meals. We prepare delicious, healthy meals according to your preferences and dietary requirements.'
    },
    {
      icon: '🧹',
      title: 'Cleaning',
      description: 'Comprehensive cleaning services including deep cleaning, regular maintenance, and specialized cleaning for all areas of your home.'
    },
    {
      icon: '👕',
      title: 'Washing',
      description: 'Laundry and washing services. We handle your clothes, linens, and other washable items with care and attention to detail.'
    },
    {
      icon: '🚗',
      title: 'Car Washing',
      description: 'Professional car washing and detailing services to keep your vehicle looking its best inside and out.'
    },
    {
      icon: '🐾',
      title: 'Pet Caring',
      description: 'Dedicated pet care services including feeding, walking, grooming, and general pet care while you\'re away.'
    },
    {
      icon: '👶',
      title: 'Baby Care',
      description: 'Experienced and caring baby care services. Our trained professionals provide safe and nurturing care for your little ones.'
    }
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive home care solutions tailored to your needs</p>
      </div>

      <div className="container">
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-large">{service.icon}</div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services

