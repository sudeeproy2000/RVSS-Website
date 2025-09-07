import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./footer";
import BackToTop from "./BackToTop";

function Body() {
  return (
    <>
      <Navbar />
      <div className="mb-16"></div>
      <Outlet />
      <Footer />
      <BackToTop />
    </>
  );
}

export default Body;
