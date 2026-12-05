import React from "react";
import { Link } from "react-router-dom";

function OrderComplete() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Order Complete</h1>

      <p>
        Thank you for your purchase.
      </p>

      <p>
        Your payment information has been
        successfully saved.
      </p>

      <Link to="/">
        <button>
          Return to Home
        </button>
      </Link>
    </div>
  );
}

export default OrderComplete;