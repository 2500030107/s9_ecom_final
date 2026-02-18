// src/pages/CheckoutSuccess.jsx
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const CheckoutSuccess = () => {
  const navigate = useNavigate()
  const { clearCart } = useCart()

  // Clear the cart when this page loads
  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="checkout-success-container">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h1 className="page-title">Payment Successful!</h1>
        <p className="success-message">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="order-info">
          A confirmation email has been sent to your registered email address.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/')}
          style={{ marginTop: '2rem' }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

export default CheckoutSuccess