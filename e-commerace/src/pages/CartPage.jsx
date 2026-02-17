import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(saved);
  }, []);

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Səbət</h1>

      {cart.length === 0 && (
        <p>Səbətdə heç nə yoxdur 🙂</p>
      )}

      {cart.map((item, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            padding: "16px",
            margin: "16px 0",
            borderRadius: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <h3>{item.title}</h3>
            <p>${item.price}</p>
          </div>

          <button
            onClick={() => removeItem(index)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "8px 14px",
              cursor: "pointer",
              borderRadius: "6px"
            }}
          >
            Sil
          </button>
        </div>
      ))}
    </div>
  );
}
