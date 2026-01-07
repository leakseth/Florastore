
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../src/components/Navbar";
import Home from "../src/pages/Home";
import Shop from "../src/pages/Shop";
import ProductDetail from "../src/pages/ProductDetail";
import Cart from "../src/pages/Cart";
import Checkout from "../src/pages/Checkout";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/Footer";
import OrderHistory from "./pages/OrderHistory";
import Invoice from "./pages/Invoice";
import PrivateRoute from "./components/PrivateRoute";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route
          path="/wishlist"
          element={
            <PrivateRoute>
              <Wishlist />
            </PrivateRoute>
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
        <Route path="/orders" element={<PrivateRoute><OrderHistory /></PrivateRoute>} />
        <Route path="/invoice/:id" element={<PrivateRoute><Invoice /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <OrderHistory />
              </PrivateRoute>
            }
          />
        <Route path="*" element={<p className="p-6">Page not found.</p>} />
      </Routes>
      <Footer />
    </CartProvider>
  );
}
