import React from "react";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <div>
          <h3>Your cart is empty.</h3>

          <Link to="/">
            <button>Continue Shopping</button>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeItem={removeItem}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>
              Total: ${total.toFixed(2)}
            </h3>

            <div style={{ marginTop: "20px" }}>
              <Link to="/checkout">
                <button
                  style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer",
                    marginRight: "10px",
                  }}
                >
                  Checkout
                </button>
              </Link>

              <Link to="/">
                <button
                  style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer",
                  }}
                >
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;