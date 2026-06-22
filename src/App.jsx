import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderPlaced from "./pages/OrderPlaced";
import TrackOrder from "./pages/TrackOrder";
import HowToPrepare from "./pages/HowToPrepare";
import CookingGuideDetail from "./pages/CookingGuideDetail";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
          <Route path="/products" element={<SiteLayout><Products /></SiteLayout>} />
          <Route path="/cart" element={<SiteLayout><Cart /></SiteLayout>} />
          <Route path="/checkout" element={<SiteLayout><Checkout /></SiteLayout>} />
          <Route path="/order-placed" element={<SiteLayout><OrderPlaced /></SiteLayout>} />
          <Route path="/track-order" element={<SiteLayout><TrackOrder /></SiteLayout>} />
          <Route path="/how-to-prepare" element={<SiteLayout><HowToPrepare /></SiteLayout>} />
          <Route
            path="/how-to-prepare/:slug"
            element={<SiteLayout><CookingGuideDetail /></SiteLayout>}
          />
          <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>} />

          {/* Admin — no header/footer */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
