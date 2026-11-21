import React from "react";
import list from "../data";

function Subscriptions({ addToCart }) {
  return (
    <div className="container">
      <h2>EZ Tech Products</h2>

      <div className="card-grid">
        {list.map((product) => (
          <div
            className="product-card"
            key={product.id}
          >
            <img
              src={product.img}
              alt={product.service}
            />

            <h3>{product.service}</h3>

            <p>{product.serviceInfo}</p>

            <p>${product.price}</p>

            <button
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscriptions;
