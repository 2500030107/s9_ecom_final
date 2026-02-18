// src/App.jsx
import { Routes, Route, useNavigate } from 'react-router-dom'
import { createContext, useContext, useState, useEffect } from 'react'   // ✅ WISHLIST ADDITION
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Food from './pages/Food'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import About from './pages/About'
import CheckoutSuccess from './pages/CheckoutSuccess'
import ProtectedRoute from './components/ProtectedRoute'

// ---------- ✅ WISHLIST CONTEXT (ADDED) ----------
const WishlistContext = createContext()

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within WishlistProvider')
  return context
}

const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('wishlist')
    if (stored) setWishlistItems(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems))
  }, [wishlistItems])

  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      if (prev.some(item => item.id === product.id)) return prev
      const { id, title, price, images } = product
      return [...prev, { id, title, price, image: images?.[0] || 'https://via.placeholder.com/280?text=No+Image' }]
    })
  }

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId))
  }

  const isInWishlist = (productId) => wishlistItems.some(item => item.id === productId)
  const getWishlistCount = () => wishlistItems.length
  const clearWishlist = () => setWishlistItems([])

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      getWishlistCount,
      clearWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  )
}
// ------------------------------------------------

// ---------- ✅ WISHLIST PAGE COMPONENT (ADDED) ----------
const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist()
  const navigate = useNavigate()

  if (wishlistItems.length === 0) {
    return (
      <div className="empty-wishlist">
        <div className="empty-wishlist-icon">🤍</div>
        <div className="empty-wishlist-text">Your wishlist is empty</div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Explore Plants
        </button>
      </div>
    )
  }

  return (
    <div className="wishlist-container">
      <h1 className="page-title">Your Wishlist</h1>
      <div className="wishlist-grid">
        {wishlistItems.map(item => (
          <div key={item.id} className="wishlist-card">
            <img 
              src={item.image} 
              alt={item.title} 
              className="wishlist-image"
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <div className="wishlist-info">
              <h3 className="wishlist-title" onClick={() => navigate(`/product/${item.id}`)}>
                {item.title}
              </h3>
              <p className="wishlist-price">${item.price}</p>
              <button
                className="btn btn-danger"
                onClick={() => removeFromWishlist(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
// --------------------------------------------------------

function App() {
  return (
    <WishlistProvider>   {/* ✅ WISHLIST ADDITION - Wrap entire app */}
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/about" 
              element={
                <ProtectedRoute>
                  <About />
                </ProtectedRoute>
              } 
            />
            {/* ✅ WISHLIST ADDITION - New route */}
            <Route 
              path="/wishlist" 
              element={
                <ProtectedRoute>
                  <WishlistPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checkout/success" 
              element={
                <ProtectedRoute>
                  <CheckoutSuccess />
                </ProtectedRoute>
              } 
            />
            <Route path="/food" element={<Food />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </WishlistProvider>   
  )
}

export default App