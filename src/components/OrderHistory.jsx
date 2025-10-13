import PropTypes from "prop-types";
import "../styles/OrderHistory.css";

function OrderHistory({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="order-history-container">
        <div className="empty-orders">
          <h2>📋 No Orders Yet</h2>
          <p>Your order history will appear here once you place your first order!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-container">
      <h2>📋 Order History</h2>

      <div className="orders-list">
        {orders.map((order) => {
          const dateObj = new Date(order.order_date); // Supabase timestamp

          const formattedDate = dateObj.toLocaleDateString("en-GB"); // 13/09/2025
          const formattedTime = dateObj.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }); // 10:45 AM

          return (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <p>
                    {formattedDate} at {formattedTime}
                  </p>
                </div>
                <div className="order-total">
                  <strong>₹{order.total}</strong>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                    <span className="item-price">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// PropTypes validation
OrderHistory.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      order_date: PropTypes.string.isRequired, // now using timestamp
      total: PropTypes.number.isRequired,
      items: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
            .isRequired,
          name: PropTypes.string.isRequired,
          quantity: PropTypes.number.isRequired,
          price: PropTypes.number.isRequired,
        })
      ).isRequired,
    })
  ).isRequired,
};

export default OrderHistory;
