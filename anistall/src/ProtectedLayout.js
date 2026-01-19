import { Navigate, Outlet } from "react-router-dom";
import Nave from "./components/Nave";
import Footer from "./components/Footer";

const ProtectedLayout = () => {
  const isLoggedIn = localStorage.getItem("loggedInUser") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Nave />
      <Outlet />
      <Footer />
    </>
  );
};

export default ProtectedLayout;
