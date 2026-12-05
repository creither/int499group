import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Subscriptions from "./components/Subscriptions";
import Cart from "./components/Cart";
import About from "./components/About";
import Checkout from "./components/Checkout";
import CreditCard from "./components/CreditCard";
import OrderComplete from "./components/OrderComplete";
import Login from "./components/Login";

import list from "./data";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("cart")
    );

    if (savedCart) {
      setCart(savedCart);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(
      cart.filter(
        (item) => item.id !== id
      )
    );
  };

  if (!user) {
    return (
      <Login setUser={setUser} />
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar cart={cart} />

        <div
          style={{
            textAlign: "right",
            padding: "10px",
          }}
        >
          <button onClick={logout}>
            Logout
          </button>
        </div>

        <Routes>
          <Route
            path="/"
            element={
              <Subscriptions
                list={list}
                addToCart={addToCart}
              />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQuantity={
                  increaseQuantity
                }
                decreaseQuantity={
                  decreaseQuantity
                }
                removeItem={removeItem}
              />
            }
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/creditcard"
            element={<CreditCard />}
          />

          <Route
            path="/order-complete"
            element={<OrderComplete />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;