import React from "react";
import { Link } from "react-router-dom";

function Checkout() {

  return (
    <div>
      <h2>Checkout</h2>

      <Link to="/creditcard">
        <button>
          Enter Payment Information
        </button>
      </Link>
    </div>
  );
}

export default Checkout;