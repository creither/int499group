import React from "react";

function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  return (
    <div className="cart-item">
      <img
        src={item.img}
        alt={item.title}
      />

      <div className="cart-info">
        <h3>{item.title}</h3>

        <p>
          Price: ${item.price}
        </p>

        <p>
          Quantity:
          {" "}
          {item.quantity}
        </p>

        <div className="button-group">
          <button
            onClick={() =>
              decreaseQuantity(item.id)
            }
          >
            -
          </button>

          <button
            onClick={() =>
              increaseQuantity(item.id)
            }
          >
            +
          </button>

          <button
            className="remove-btn"
            onClick={() =>
              removeItem(item.id)
            }
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
