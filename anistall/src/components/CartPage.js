import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './car.css';


function CartPage() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();


 useEffect(() => {
  const stored = JSON.parse(localStorage.getItem("cart1"));
  setCart(Array.isArray(stored) ? stored : []);
}, []);


// incre
 const incQuan = (id) => {
  const up = cart.map(i => {
    if (i.id === id && i.quantity < 10) {
      return { ...i, quantity: i.quantity + 1 };
    }
    return i;
  });
  setCart(up);
  localStorage.setItem("cart1", JSON.stringify(up));
   };


   //decre

  const decQuan = (id) => {
  const up = cart.map(i => {
    if (i.id === id && i.quantity> 0) {
      return { ...i, quantity: i.quantity-1 };
    }
    if(i.id === id && i.quantity=== 0){
      remove(id);
      return null;
    }
    return i;
  }).filter(item => item !== null); 
  setCart(up);
  localStorage.setItem("cart1", JSON.stringify(up));
   };


   //remopve
  //  const remove = (id) => {
  //   const up = cart.filter(item => item.id !== id);
  //   setCart(up);
  //   delete JSON[id];
  //   localStorage.setItem("cart", JSON.stringify(up));
  // };

  const remove = (id) => {
  setCart(prevCart => {
    const z = prevCart.map(item =>
      item.id === id
        ? { ...item, quantity: 0 }
        : item
    );
    const updatedCart = z.filter(item => item.quantity > 0);

    localStorage.setItem("cart1", JSON.stringify(updatedCart));
    return updatedCart;
  });
};




  const price = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,0);



  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "red" }}>Cart</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px"
      }}>
        
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} >
              <img src={item.thumbnail} alt={item.title} style={{width:"100px" ,height:"100px"}} />

              <div style={{ flex: 1 }}>
                <h4>{item.title}</h4>
                <p>₹ {item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <div>
                 
               <button className="incQuantity" onClick={()=>incQuan(item.id)}> inc </button>
                 <button className="incQuantity" onClick={()=>decQuan(item.id)}> dec </button>
                 <button className="incQuantity" onClick={()=>remove(item.id)}> Remove </button>
                 <label  >Price of Product {item.price * item.quantity}</label>
                 
                 
               </div>
                
              </div>
            </div>
          ))}

        
        </>
      )}
      </div>

      <button
        onClick={() => navigate("/service")}
        style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}> ← Back to Products</button>

        <button style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}>Payment</button>
        <div>
                  <label>Product Total: {price} </label>
                 </div>
    </div>
    
  );
}

export default CartPage;
