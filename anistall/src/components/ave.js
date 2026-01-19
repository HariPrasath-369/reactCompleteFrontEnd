import { Link } from "react-router-dom";

function Nave() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <Link to="/" className="navbar-brand">Dashboard</Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto">

          <li className="nav-item">
           <Link to="/" className="nav-link">Home</Link>
          </li>

          <li className="nav-item">
             <Link to="/service" className="nav-link">Service</Link>
          </li>

          <li className="nav-item">
            <Link to="/todolist" className="nav-link">Todo</Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Nave;
