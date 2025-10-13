import PropTypes from 'prop-types';
import '../styles/Cart.css';

function Cart({ cart, onUpdateItem, onGoToPayment }) {
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>🛒 Your Cart is Empty</h2>
          <p>Add some delicious items from our menu!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image} alt={item.name} />
            </div>
            
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p>₹{item.price} each</p>
            </div>
            
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => onUpdateItem(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => onUpdateItem(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              
              <div className="item-total">
                ₹{item.price * item.quantity}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="total-amount">
          <strong>Total: ₹{totalAmount}</strong>
        </div>
        <button className="proceed-btn" onClick={onGoToPayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

// PropTypes validation (fixes all lint warnings)
Cart.propTypes = {
  cart: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
      // Add other item properties here if needed
    })
  ).isRequired,
  onUpdateItem: PropTypes.func.isRequired,
  onGoToPayment: PropTypes.func.isRequired,
};

export default Cart;
