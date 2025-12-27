import Navbar from "../components/core/navbar";
import Footer from "../components/core/footer";
import Bottom from "../components/core/bottom";
import { Outlet } from "react-router-dom";
import ScrollToAnchor from "../components/sections/ScrollToAnchor";
function Layout() {
  return (
    <div className="w-full overflow-x-hidden pt-nav-height">
      <ScrollToAnchor />
      <Navbar />
      <Bottom />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout;
