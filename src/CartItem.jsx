import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    let total = 0;
    cart.forEach(item => {
      const costValue = parseFloat(item.cost.replace('$', ''));
      total += costValue * item.quantity;
    });
    return total.toFixed(2);
  };

  const handleContinueShopping = (e) => {
    if (onContinueShopping) {
      onContinueShopping(e);
    }
  };

  const handleCheckout = (e) => {
    alert('Checkout functionality will be added soon!');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    const costValue = parseFloat(item.cost.replace('$', ''));
    return (costValue * item.quantity).toFixed(2);
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <h3 className="total-cart-amount">Total Amount: ${calculateTotalAmount()}</h3>
      </div>

      <div>
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#64748b', margin: '40px 0' }}>
            Your shopping cart is currently empty.
          </p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">Unit Price: {item.cost}</div>
                <div className="cart-item-quantity">
                  <button className="quantity-btn" onClick={() => handleDecrement(item)}>-</button>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{item.quantity}</span>
                  <button className="quantity-btn" onClick={() => handleIncrement(item)}>+</button>
                </div>
              </div>
              <div className="cart-item-total">
                Subtotal: ${calculateTotalCost(item)}
              </div>
              <button className="delete-btn" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          ))
        )}
      </div>

      <div className="cart-actions">
        <button className="continue-btn" onClick={(e) => handleContinueShopping(e)}>
          Continue Shopping
        </button>
        <button className="checkout-btn" onClick={(e) => handleCheckout(e)}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
