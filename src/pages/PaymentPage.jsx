import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/PaymentPage.css';

const PaymentPage = ({ onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const { clearCart, cartTotal, cart } = useCart();

  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: 'CC' },
    { id: 'paypal', label: 'PayPal', icon: 'PP' },
    { id: 'upi', label: 'UPI', icon: 'UPI' },
    { id: 'bank', label: 'Bank Transfer', icon: 'BNK' }
  ];

  const handlePayment = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    alert('Payment successful! Thank you for your purchase (demo).');
    clearCart();
    onBack();
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <div className="checkout-left">
          <button type="button" className="checkout-back-btn" onClick={onBack}>
            Back to Shop
          </button>

          <h1 className="checkout-heading">Secure Checkout</h1>
          <p className="checkout-subheading">HASTAKARYA | MADE BY HAND</p>

          <div className="checkout-summary">
            <span>Total Amount</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <h3 className="checkout-method-title">Select Payment Method</h3>
          <div className="checkout-methods">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                className={`checkout-method ${paymentMethod === method.id ? 'selected' : ''}`}
                onClick={() => setPaymentMethod(method.id)}
              >
                <span className="checkout-payment-icon">{method.icon}</span>
                <span>{method.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handlePayment} className="checkout-form">
            {paymentMethod === 'card' && (
              <>
                <div className="checkout-form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input id="cardNumber" type="text" placeholder="1234 5678 9012 3456" required />
                </div>
                <div className="checkout-form-group">
                  <label htmlFor="cardName">Cardholder Name</label>
                  <input id="cardName" type="text" placeholder="John Doe" required />
                </div>
                <div className="checkout-form-row">
                  <div className="checkout-form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input id="expiryDate" type="text" placeholder="MM/YY" required />
                  </div>
                  <div className="checkout-form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input id="cvv" type="text" placeholder="123" required />
                  </div>
                </div>
              </>
            )}

            {paymentMethod === 'paypal' && (
              <div className="checkout-form-group">
                <label htmlFor="paypalEmail">PayPal Email</label>
                <input id="paypalEmail" type="email" placeholder="email@paypal.com" required />
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="checkout-form-group">
                <label htmlFor="upiId">UPI ID</label>
                <input id="upiId" type="text" placeholder="username@upi" required />
              </div>
            )}

            {paymentMethod === 'bank' && (
              <>
                <div className="checkout-form-group">
                  <label htmlFor="accountNumber">Account Number</label>
                  <input id="accountNumber" type="text" placeholder="Enter account number" required />
                </div>
                <div className="checkout-form-group">
                  <label htmlFor="ifscCode">IFSC Code</label>
                  <input id="ifscCode" type="text" placeholder="IFSC code" required />
                </div>
              </>
            )}

            <button type="submit" className="checkout-pay-btn">
              Pay Now
            </button>
          </form>
        </div>

        <div className="checkout-right">
          <div className="checkout-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000&q=80"
              alt="Handcrafted products checkout"
              className="checkout-image"
            />
            <div className="checkout-image-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
