import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import Home from "./components/Home";
import About from "./components/About";
import Service from "./components/Service";
import TodoList from "./todo/TodoList";
import CartPage from "./components/CartPage";
import Nave from "./components/Nave";
import AdminCart from "./components/AdminCart";

function App() {
  return (
    <BrowserRouter>
      {/* Global Layout */}
      <Nave />

      {/* Route Matrix */}
      <Routes>
        <Route path="/loginPage" element={<LoginPage />} />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/todolist" element={<TodoList />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/adminCart" element={<AdminCart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
