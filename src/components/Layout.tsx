import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import RouteMeta from "./RouteMeta";
import ScrollToTop from "./ScrollToTop";

function Layout() {
  return (
    <>
      <RouteMeta />
      <ScrollToTop />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <div id="main-content" tabIndex={-1}>
        <Outlet />
      </div>

      <Footer />
    </>
  );
}

export default Layout;