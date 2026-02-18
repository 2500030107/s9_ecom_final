// src/pages/ProductDetails.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../App'   // ✅ WISHLIST ADDITION

// Keep small mock as a fallback if remote fetch fails
const MOCK_PLANTS = [
  {
    id: 1,
    title: "Rose Plant",
    price: 25,
    images: ["https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Beautiful rose plant with stunning blooms.",
    watering: "Moderate",
    sunlight: ["Full Sun"]
  }
]

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  // ✅ WISHLIST ADDITION - wishlist hooks
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const resp = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!resp.ok) throw new Error('Network response was not ok')
        const item = await resp.json()
        // Normalize the API shape to match the app (images array)
        const normalized = {
          id: item.id,
          title: item.title,
          price: item.price,
          description: item.description,
          images: item.image ? [item.image] : [],
        }
        setProduct(normalized)
      } catch (err) {
        // Fallback to local mock if fetch fails
        const mockProduct = MOCK_PLANTS.find(p => p.id === parseInt(id))
        setProduct(mockProduct || MOCK_PLANTS[0])
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(product)
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(product)
    navigate('/cart')
  }

  // ✅ WISHLIST ADDITION - toggle handler
  const handleWishlistToggle = () => {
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

  if (loading) {
    return <div className="loading">Loading plant details...</div>
  }

  if (!product) {
    return <div className="loading">Product not found</div>
  }

  return (
    <div className="product-details-container">
      <div className="product-details-grid">
        <div>
          <img src={product.images[0]} alt={product.title} className="product-details-image" />
        </div>
        <div className="product-details-info">
          <h1>{product.title}</h1>
          <div className="product-details-price">${product.price}</div>
          <p className="product-description">{product.description}</p>
          {product.watering && (
            <p style={{marginBottom: '1rem', color: '#666'}}>
              <strong>Watering:</strong> {product.watering}
            </p>
          )}
          {product.sunlight && (
            <p style={{marginBottom: '1rem', color: '#666'}}>
              <strong>Sunlight:</strong> {Array.isArray(product.sunlight) ? product.sunlight.join(', ') : product.sunlight}
            </p>
          )}
          {/* ✅ WISHLIST ADDITION - wishlist button */}
          <button 
            className={`wishlist-btn-details ${isInWishlist(product.id) ? 'active' : ''}`}
            onClick={handleWishlistToggle}
            style={{ marginBottom: '1rem' }}
          >
            {isInWishlist(product.id) ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
          </button>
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
    </div>
  )
}

export default ProductDetails