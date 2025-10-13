import PropTypes from 'prop-types';
import '../styles/Wallet.css';

function Wallet({ wallet, onAddMoney }) {
  return (
    <div className="wallet">
      <div className="wallet-balance">
        <span className="wallet-emoji">💰</span>
        <span className="wallet-amount">₹{wallet}</span>
      </div>
      <button className="add-money-btn" onClick={onAddMoney}>
        + ₹100
      </button>
    </div>
  );
}

// Props validation
Wallet.propTypes = {
  wallet: PropTypes.number.isRequired,      // Must be a number, required
  onAddMoney: PropTypes.func.isRequired     // Must be a function, required
};

export default Wallet;
