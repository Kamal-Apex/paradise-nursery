import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from "./CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPlantsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalCartCost = cartItems.reduce(
    (total, item) => total + item.cost * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Coming Soon!");
  };

  return (
    <div className="cart-container">
      <nav className="navbar">
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div className="cart-icon">🛒 Cart ({totalPlantsCount})</div>
      </nav>

      <h1 style={{ margin: "20px 0", color: "#1b5e20" }}>
        Shopping Cart
      </h1>

      <h3>Total Plants in Cart: {totalPlantsCount}</h3>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>Unit Price: ${item.cost}</p>
                <p>Total Cost: ${item.cost * item.quantity}</p>
              </div>
              <div className="cart-controls">
                <button
                  onClick={() => dispatch(decrementQuantity(item.name))}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => dispatch(incrementQuantity(item.name))}
                >
                  +
                </button>
                <button
                  className="delete-btn"
                  onClick={() => dispatch(removeItem(item.name))}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <h3>Total Cart Cost: ${totalCartCost}</h3>
        <div className="cart-actions">
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
          <Link to="/plants">
            <button className="continue-btn">Continue Shopping</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
