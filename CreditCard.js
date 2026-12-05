import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreditCard() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiration, setExpiration] = useState("");
  const [cvv, setCvv] = useState("");

  const formatCardNumber = (value) => {
    const numbers = value.replace(/\D/g, "");

    return numbers
      .substring(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ")
      .trim();
  };

  const handleCardChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cardData = {
      name,
      cardNumber,
      expiration,
      cvv,
    };

    localStorage.setItem(
      "creditCard",
      JSON.stringify(cardData)
    );

    navigate("/order-complete");
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "5px",
      }}
    >
      <h2>Credit Card Management</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name on Card</label>
          <br />

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
            style={{ width: "100%" }}
          />
        </div>

        <br />

        <div>
          <label>Card Number</label>
          <br />

          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={handleCardChange}
            maxLength="19"
            required
            style={{ width: "100%" }}
          />
        </div>

        <br />

        <div>
          <label>Expiration Date</label>
          <br />

          <input
            type="text"
            placeholder="MM/YY"
            value={expiration}
            onChange={(e) =>
              setExpiration(e.target.value)
            }
            required
            style={{ width: "100%" }}
          />
        </div>

        <br />

        <div>
          <label>CVV</label>
          <br />

          <input
            type="password"
            value={cvv}
            onChange={(e) =>
              setCvv(e.target.value)
            }
            maxLength="4"
            required
            style={{ width: "100%" }}
          />
        </div>

        <br />

        <button type="submit">
          Save Card & Complete Order
        </button>
      </form>
    </div>
  );
}

export default CreditCard;