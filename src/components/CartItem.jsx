import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../store/CartSlice'
import Navbar from './Navbar'

const CartItem = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id))
  }

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id))
  }

  const handleDelete = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be available soon.')
  }

  return (
    <>
      <Navbar />
      <div className="cart-container">
        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.5rem', color: '#666' }}>Your cart is empty</p>
            <Link to="/plants" className="continue-shopping-btn" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-total-header">
              Total Cart Amount: ${totalAmount.toFixed(2)}
            </div>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="cart-item-thumbnail"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/120x120?text=' + item.name;
                    }}
                  />
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => handleDecrease(item.id)}
                      >
                        -
                      </button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => handleIncrease(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <div className="item-total">Total: ${(item.price * item.quantity).toFixed(2)}</div>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-actions">
              <Link to="/plants" className="continue-shopping-btn">
                Continue Shopping
              </Link>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default CartItem

