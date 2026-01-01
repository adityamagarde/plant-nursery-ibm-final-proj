import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/CartSlice'
import Navbar from './Navbar'

const products = {
  'Air Purifying Plants': [
    {
      id: 1,
      name: 'Snake Plant',
      price: 15,
      thumbnail: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400&q=80',
      description: 'Produces oxygen at night, improving air quality.',
      onSale: true,
    },
    {
      id: 3,
      name: 'Peace Lily',
      price: 18,
      thumbnail: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400&q=80',
      description: 'Removes mold spores and purifies the air.',
      onSale: true,
    },
    {
      id: 4,
      name: 'Boston Fern',
      price: 20,
      thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400&q=80',
      description: 'Excellent at removing indoor air pollutants.',
      onSale: true,
    },
    {
      id: 5,
      name: 'Rubber Plant',
      price: 25,
      thumbnail: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400&q=80',
      description: 'Removes toxins and improves air quality.',
      onSale: true,
    },
  ],
  'Indoor Plants': [
    {
      id: 8,
      name: 'Pothos Golden',
      price: 14.99,
      thumbnail: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=400&h=400&fit=crop&q=80',
      description: 'Easy-care trailing plant with golden variegation.',
      onSale: false,
    },
    {
      id: 9,
      name: 'ZZ Plant',
      price: 24.99,
      thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop&q=80',
      description: 'Low-maintenance plant that thrives in low light.',
      onSale: false,
    },
  ],
  'Succulents': [
    {
      id: 10,
      name: 'Echeveria',
      price: 8.99,
      thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop&q=80',
      description: 'Beautiful rosette-shaped succulent.',
      onSale: false,
    },
    {
      id: 11,
      name: 'Jade Plant',
      price: 15.99,
      thumbnail: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=400&h=400&fit=crop&q=80',
      description: 'Symbol of good luck and prosperity.',
      onSale: false,
    },
  ],
}

const ProductList = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const [addedItems, setAddedItems] = useState(new Set())

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    setAddedItems(prev => new Set(prev).add(product.id))
  }

  return (
    <>
      <Navbar />
      <div className="product-list-container">
        {Object.entries(products).map(([category, categoryProducts]) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="products-grid">
              {categoryProducts.map((product) => (
                <div key={product.id} className="product-card">
                  {product.onSale && <div className="sale-tag">SALE</div>}
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="product-thumbnail"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/400x400/90EE90/2d5016?text=${encodeURIComponent(product.name)}`;
                    }}
                  />
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    {product.description && (
                      <p className="product-description">{product.description}</p>
                    )}
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                      disabled={addedItems.has(product.id)}
                    >
                      {addedItems.has(product.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default ProductList

