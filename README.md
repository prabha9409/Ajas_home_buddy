# Aja's Home Buddy - Maid Services Application

A modern React.js application for booking professional maid services with a beautiful, responsive UI.

## Features

- 🏠 **Home Page**: Landing page with hero section and service preview
- 📋 **Booking Form**: Modal booking form matching the design specification
- 🧹 **Services Page**: Detailed information about all available services
- 📝 **Blog Page**: Blog posts and articles
- 📞 **Contact Page**: Contact information and form
- 📱 **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop
- 🔄 **React Router**: Navigation between different pages
- 🔌 **API Integration**: Sample API endpoint for booking submissions

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Navigation bar with logo and menu
│   ├── BookingForm.jsx     # Booking form modal
│   └── Footer.jsx          # Footer component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Services.jsx        # Services page
│   ├── Blog.jsx            # Blog page
│   └── Contact.jsx         # Contact page
├── services/
│   └── api.js              # API service for booking
├── styles/
│   ├── App.css             # Global styles
│   ├── Navigation.css      # Navigation styles
│   ├── BookingForm.css     # Booking form styles
│   ├── Home.css            # Home page styles
│   ├── Services.css        # Services page styles
│   ├── Blog.css            # Blog page styles
│   ├── Contact.css         # Contact page styles
│   └── Footer.css          # Footer styles
├── App.jsx                 # Main app component with routing
└── main.jsx                # Entry point
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## API Integration

The booking form uses a sample API endpoint. To use your own API:

1. Open `src/services/api.js`
2. Replace the `API_BASE_URL` with your actual endpoint
3. Update the request body structure if needed

Current sample endpoint: `https://jsonplaceholder.typicode.com/posts`

## Features Breakdown

### Navigation
- Logo: "Aja's Home Buddy" with home icon
- Menu items: Home, Services, Blog, Contact
- Book button in the top right corner
- Responsive hamburger menu for mobile devices

### Booking Form
- Name input field
- Phone number input field
- Address textarea
- Services checkboxes (Cooking, Cleaning, Washing, Car Washing, Pet Caring, Baby Care)
- Date picker with calendar icon
- Time picker with clock icon
- Book Now button (orange background)
- Form validation
- Success/Error messages
- API integration for submission

### Home Page
- Hero section with gradient background
- "Book Now" button in hero section
- Features section (Why Choose Us)
- Services preview grid
- Additional "Book Your Service" button

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 968px
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Touch-friendly buttons and inputs

## Technologies Used

- React 18.2.0
- React Router DOM 6.20.0
- Vite 5.0.0
- CSS3 (Normal CSS, no CSS-in-JS)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Aja's Home Buddy maid services application.

