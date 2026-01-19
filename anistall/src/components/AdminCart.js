import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function AdminCart() {
  const [title, setName] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [discountPercentage, setDisc] = useState("");
  const [thumbnail, setImage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const stored = JSON.parse(localStorage.getItem("products")) || [];

    const lastId = stored.length
      ? Math.max(...stored.map((item) => item.id))
      : 0;

    const newItem = {
      id: lastId + 1,
      title,
      price: Number(price),
      rating: Number(rating),
      discountPercentage: Number(discountPercentage),
      thumbnail,
    };

    const updatedData = [...stored, newItem];
    localStorage.setItem("products", JSON.stringify(updatedData));
    clearlastId();

    // navigate("/home");
  };
  const clearlastId = ()=>{
    setDisc(" ");
    setName(" ");
    setPrice(" ");
    setImage(" ");
    setRating(" ");
  };

  return (
    <div className="div3">
      <div className="div2">
        <h2 className="h2tag">Add an Item</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            type="text"
            placeholder="Item name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            type="number"
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            className="input"
            type="number"
            placeholder="Rating"
            onChange={(e) => setRating(e.target.value)}
          />

          <input
            className="input"
            type="number"
            placeholder="Discount %"
            onChange={(e) => setDisc(e.target.value)}
          />

          <input
            className="input"
            type="text"
            placeholder="Image URL"
            onChange={(e) => setImage(e.target.value)}
          />

          <button className="logbutton" type="submit">
            Update
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminCart;
