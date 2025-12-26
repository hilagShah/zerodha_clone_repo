import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";

import HomePage from "./landing_page/home/HomePage";
import SignUp from "./landing_page/signup/SignUp";
import Login from "./landing_page/login/Login";
import AboutPage from "./landing_page/about/AboutPage";
import Products from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import NotFound from "./landing_page/NotFound";

import DashboardHome from "./dashboard/components/Home";
function App() {
  const location = useLocation();

  // Dashboard layout check
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {/* Landing Navbar */}
      {!isDashboard && <Navbar />}

      <Routes>
        {/* Landing Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />

        {/* Dashboard Route */}
        <Route path="/dashboard/*" element={<DashboardHome />} />

        {/* Not Found Route */}

        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Landing Footer */}
      {!isDashboard && <Footer />}
    </>
  );
}

export default App;
