import { useState } from 'react';
import PropTypes from 'prop-types';
import '../styles/Payment.css';

function Payment({ cart, wallet, onProcessPayment, onBack, onSuccess }) {
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePayment = async () => {
    if (wallet < totalAmount) {
      setPaymentStatus('insufficient');
      return;
    }

    setPaymentStatus('processing');

    setTimeout(async () => {
      // Await in case onProcessPayment returns a Promise (as in your App.jsx)
      const success = await onProcessPayment(totalAmount);
      if (success) {
        setPaymentStatus('success');
      } else {
        setPaymentStatus('failed');
      }
    }, 2000);
  };

  const renderPaymentStatus = () => {
    switch (paymentStatus) {
      case 'processing':
        return (
          <div className="payment-status processing">
            <div className="spinner"></div>
            <h3>Processing Payment...</h3>
            <p>Please wait while we process your order</p>
          </div>
        );

      case 'success':
        return (
          <div className="payment-status success">
            <div className="success-icon">✅</div>
            <h3>Payment Successful!</h3>
            <p>Your order has been placed successfully</p>
            <button className="success-btn" onClick={onSuccess}>
              Go to Main Menu
            </button>
          </div>
        );

      case 'insufficient':
        return (
          <div className="payment-status error">
            <div className="error-icon">❌</div>
            <h3>Sorry, can&apos;t order your items</h3>
            <p>Insufficient wallet balance. Please add money to your wallet.</p>
            <div className="balance-info">
              <p>Required: ₹{totalAmount}</p>
              <p>Available: ₹{wallet}</p>
              <p>Short by: ₹{totalAmount - wallet}</p>
            </div>
            <button className="back-btn" onClick={onBack}>
              Go Back to Cart
            </button>
          </div>
        );

      case 'failed':
        return (
          <div className="payment-status error">
            <div className="error-icon">❌</div>
            <h3>Payment Failed</h3>
            <p>Order was not placed. Please try again.</p>
            <button className="back-btn" onClick={onBack}>
              Go Back to Cart
            </button>
          </div>
        );

      default:
        return (
          <div className="payment-form">
            <h2>💳 Payment</h2>
            <div className="order-summary">
              <h3>Order Summary</h3>
              {cart.map(item => (
                <div key={item.id} className="payment-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="payment-total">
                <strong>Total: ₹{totalAmount}</strong>
              </div>
            </div>
            <div className="wallet-info">
              <p>💰 Wallet Balance: ₹{wallet}</p>
              {wallet >= totalAmount ? (
                <p className="sufficient">✅ Sufficient balance</p>
              ) : (
                <p className="insufficient">❌ Insufficient balance (Short by ₹{totalAmount - wallet})</p>
              )}
            </div>
            <div className="payment-actions">
              <button className="back-btn" onClick={onBack}>
                Back to Cart
              </button>
              <button
                className="pay-btn"
                onClick={handlePayment}
                disabled={wallet < totalAmount || paymentStatus === 'processing'}
              >
                Pay Now
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="payment-container">
      {renderPaymentStatus()}
    </div>
  );
}

// ----------- PropTypes Validation -----------
Payment.propTypes = {
  cart: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  })).isRequired,
  wallet: PropTypes.number.isRequired,
  onProcessPayment: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
};

export default Payment;
