import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { CartProvider } from "@/components/CartProvider";
import AboutPage from "@/src/pages/AboutPage";
import CartPage from "@/src/pages/CartPage";
import CatalogPage from "@/src/pages/CatalogPage";
import ContactPage from "@/src/pages/ContactPage";
import HomePage from "@/src/pages/HomePage";
import NotFoundPage from "@/src/pages/NotFoundPage";
import ProductPage from "@/src/pages/ProductPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[28rem] bg-gradient-to-b from-white/45 to-transparent" />
        <Navbar />
        <main className="relative z-10 pt-24 sm:pt-28">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
      </div>
    </CartProvider>
  );
}
