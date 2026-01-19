import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./login.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setCpass] = useState("");

  const navigate = useNavigate();

  const admin = {
    email: "2k22eee45@kiot.ac.in",
    pass: "sanbin123",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === admin.email && pass === admin.pass) {
      navigate("/adminCart");
      return;
    }


    const existingUser = JSON.parse(localStorage.getItem("user"));

    // if (existingUser && existingUser.email === email) {
    //   alert("User already exists. Please login.");
    //   return;
    // }

    
    if (pass !== cpass) {
      alert("Passwords do not match");
      return;
    }

  
    const userData = { email, pass };
    localStorage.setItem("user", JSON.stringify(userData));

    navigate("/home");
  };

  return (
    <div className="div1">
      <div className="div2">
        <h2>Sign Up</h2>

        <form className="form" onSubmit={handleSubmit}>
          <p>Email</p>
          <input
            type="email"
            placeholder="email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <p>Password</p>
          <input
            type="password"
            placeholder="password"
            required
            onChange={(e) => setPass(e.target.value)}
          />

          <p>Confirm Password</p>
          <input
            type="password"
            placeholder="confirm password"
            required
            onChange={(e) => setCpass(e.target.value)}
          />

          <button type="submit" className="logbutton">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
