import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";
import RegisterSuccessPage from "./pages/auth/RegisterSuccess";
import ForgotPass from "./pages/auth/ForgotPass";
import VerificationPage from "./pages/auth/Verification";
import CartPage from "./pages/cart/cart";
import CartFormPage from "./pages/cart/cartForm";
import ConfigurationPage from "./pages/configuration/configuration";
import HistoryPage from "./pages/history/history";
import HistoryDetailPage from "./pages/history/historyDetail";
import HomePage from "./pages/home/Home";
import MenuItemDetailPage from "./pages/home/menuItemDetail";
import MenuByCategoriesPage from "./pages/home/MenuItemByCategory";
import SearchResultPage from "./pages/home/SearchResultPage.jsx";
import NotFoundPage from "./pages/NotFoundPage";
import { CartProvider } from "./contexts/CartContext.jsx";

function App() {
  return (
    // Proveedor de contexto para manejar el estado del carrito
    <CartProvider>
      <Router>
        <Routes>
          {/* Rutas de autenticación */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register-success" element={<RegisterSuccessPage />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
          <Route path="/verification" element={<VerificationPage />} />

          {/* Página principal y navegación por menú */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu/:id" element={<MenuItemDetailPage />} />
          <Route path="/menu/category/:name" element={<MenuByCategoriesPage />} />
          <Route path="/buscar" element={<SearchResultPage />} />

          {/* Rutas relacionadas al carrito */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/cart/form" element={<CartFormPage />} />

          {/* Página de configuración del usuario */}
          <Route path="/configuration" element={<ConfigurationPage />} />

          {/* Historial de pedidos y detalle de cada uno */}
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/history/:id" element={<HistoryDetailPage />} />

          {/* Fallback para rutas no definidas */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;