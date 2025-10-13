import PropTypes from 'prop-types';
import '../styles/Menu.css';

function MenuItem({ item, onAddToCart }) {
  return (
    <div className="menu-item">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
        <div className={`veg-indicator ${item.isVeg ? 'veg' : 'non-veg'}`}>
          {item.isVeg ? '🟢' : '🔴'}
        </div>
      </div>
      
      <div className="item-details">
        <h3 className="item-name">{item.name}</h3>
        <p className="item-description">{item.description}</p>
        
        <div className="item-footer">
          <div className="item-price">₹{item.price}</div>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// PropTypes validation
MenuItem.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    isVeg: PropTypes.bool.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]), // if you have IDs
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
};

export default MenuItem;
