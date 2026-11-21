import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cart }) {
  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h1>EZ Tech</h1>

      <ul className="nav-links">
        <li>
          <Link to="/">
            Subscriptions
          </Link>
        </li>

        <li>
          <Link to="/cart">
            Cart ({itemCount})
          </Link>
        </li>

        <li>
          <Link to="/about">
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;