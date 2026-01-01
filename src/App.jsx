import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import AboutUs from './components/AboutUs'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'
import './App.css'

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-left">
          <p className="welcome-text">Welcome To</p>
          <h1 className="company-name">Paradise Nursery</h1>
          <p className="tagline">Where Green Meets Serenity</p>
          <Link to="/plants" className="get-started-btn">
            Get Started
          </Link>
        </div>
        <div className="landing-right">
          <p className="description-text">
            Welcome to Paradise Nursery, where green meets serenity!
            At Paradise Nursery, we are passionate about bringing nature closer to you. Our mission
            is to provide a wide range of high-quality plants that not only enhance the beauty of your
            surroundings but also contribute to a healthier and more sustainable lifestyle. From air-
            purifying plants to aromatic fragrant ones, we have something for every plant enthusiast.
            Our team of experts is dedicated to ensuring that each plant meets our strict standards of
            quality and care. Whether you're a seasoned gardener or just starting your green journey,
            we're here to support you every step of the way. Feel free to explore our collection, ask
            questions, and let us help you find the perfect plant for your home or office.
            Join us in our mission to create a greener, healthier world. Visit Paradise Nursery today
            and experience the beauty of nature right at your doorstep.
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  )
}

export default App

