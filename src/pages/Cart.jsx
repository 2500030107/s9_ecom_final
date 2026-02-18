import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    // In a real app you would go to a payment page.
    // Here we simulate immediate success.
    navigate('/checkout/success')
  }

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <div className="empty-cart-text">Your cart is empty</div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Start Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h1 className="page-title">Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map(item => {
          const imageUrl = item.images ? item.images[0] : 'https://via.placeholder.com/120?text=No+Image'
          return (
            <div key={item.id} className="cart-item">
              <img src={imageUrl} alt={item.title} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-title">{item.title}</h3>
                <div className="cart-item-price">${item.price}</div>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="btn btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          )
        })}
      </div>
      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${getCartTotal().toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total:</span>
          <span>${getCartTotal().toFixed(2)}</span>
        </div>
        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem' }}
          onClick={handleCheckout}   // ✅ new handler
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}

export default Cart