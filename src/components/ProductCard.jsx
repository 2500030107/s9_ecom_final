// src/components/ProductCard.jsx
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../App'   // ✅ WISHLIST ADDITION

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  // ✅ WISHLIST ADDITION - wishlist hooks
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(product)
  }

  const handleBuyNow = (e) => {
    e.stopPropagation()
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(product)
    navigate('/cart')
  }

  // ✅ WISHLIST ADDITION - toggle handler
  const handleWishlistToggle = (e) => {
    e.stopPropagation()
    if (!user) {
      navigate('/login')
      return
    }
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const imageUrl = product.images ? product.images[0] : 'https://via.placeholder.com/280x300?text=No+Image'

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      {/* ✅ WISHLIST ADDITION - image container for absolute positioning */}
      <div className="product-image-container">
        <img src={imageUrl} alt={product.title} className="product-image" />
        {/* ✅ WISHLIST ADDITION - heart button */}
        <button 
          className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
          onClick={handleWishlistToggle}
        >
          {isInWishlist(product.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price}</p>
        <div className="product-actions">
          <button className="btn btn-secondary" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button className="btn btn-primary" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard