import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="logo-circle">
          <span className="logo-icon">🌿</span>
        </div>
        <div className="brand-text">
          <div className="brand-name">Paradise Nursery</div>
          <div className="brand-tagline">Where Green Meets Serenity</div>
        </div>
      </Link>
      <div className="navbar-right">
        <Link to="/cart" className="cart-icon">
          <span>🛒</span>
          <span className="cart-count">{totalItems}</span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar

