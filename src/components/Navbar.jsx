import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../App'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { getCartCount } = useCart()
  const { getWishlistCount } = useWishlist()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`)
      setSearchQuery('')
    } else {
      navigate('/')
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="logo">🌿 Green Store</Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search plants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="nav-links">
          <Link to="/">Home</Link>

          {/* ✅ FOOD LINK */}
          <Link to="/food">Food</Link>

          {user && <Link to="/about">About</Link>}

          {user && (
            <Link to="/wishlist" style={{ position: 'relative' }}>
              Wishlist
              {getWishlistCount() > 0 && (
                <span className="wishlist-badge">
                  {getWishlistCount()}
                </span>
              )}
            </Link>
          )}

          <Link to="/cart" style={{ position: 'relative' }}>
            Cart
            {getCartCount() > 0 && (
              <span className="cart-badge">
                {getCartCount()}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
