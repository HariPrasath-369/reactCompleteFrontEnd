import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./car.css";
import data from "./data.json";

function Service() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products"));

    if (stored && Array.isArray(stored)) {
      setProducts(stored);
    } else {
      setProducts(data);
    }
  }, []);

  const addToCart = (product) => {
    const exist = JSON.parse(localStorage.getItem("cart1")) || [];
    const itemIndex = exist.findIndex((item) => item.id === product.id);
    if (itemIndex !== -1) {
      exist[itemIndex].quantity += 1;
    } else {
      exist.push({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        discountPercentage: product.discountPercentage,
        quantity: 1,
      });
    }
    localStorage.setItem("cart1", JSON.stringify(exist));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <button onClick={() => navigate("/cart")}>Cart</button>

      <h1>Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{ border: "1px solid #ddd", padding: "15px" }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{ width: "100%" }}
            />

            <h4>{product.title}</h4>
            <p>₹ {product.price}</p>
            <p>Rating: {product.rating}</p>

            <p style={{ color: "green", fontWeight: "bold" }}>
              Discount: {product.discountPercentage}%
            </p>

            <button
              onClick={() => addToCart(product)}
              style={{
                background: "green",
                color: "black",
                padding: "8px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Service;
