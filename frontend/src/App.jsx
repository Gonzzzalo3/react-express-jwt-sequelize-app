import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";
import RegisterSuccessPage from "./pages/auth/RegisterSuccess";
import RenewPassPage from "./pages/auth/RenewPass";
import RenewPassSuccessPage from "./pages/auth/RenewPassSuccess";
import VerificationPage from "./pages/auth/Verification";
import CartPage from "./pages/cart/cart";
import CartFormPage from "./pages/cart/cartForm";
import ConfigurationPage from "./pages/configuration/configuration";
import HistoryPage from "./pages/history/history";
import HistoryDetailPage from "./pages/history/historyDetail";
import HomePage from "./pages/home/Home";
import MenuItemDetailPage from "./pages/home/menuItemDetail";
import notFoundPage from "./pages/notFound";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/registerSuccess" element={<RegisterSuccessPage />} />
        <Route path="/renew-password" element={<RenewPassPage />} />
        <Route
          path="/renew-password/success"
          element={<RenewPassSuccessPage />}
        />
        <Route path="/verification" element={<VerificationPage />} />

        {/* Home */}
        <Route path="/" element={<HomePage />} />
        <Route path="/menu/:id" element={<MenuItemDetailPage />} />

        {/* Cart */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/cart/form" element={<CartFormPage />} />

        {/* Configuración */}
        <Route path="/configuration" element={<ConfigurationPage />} />

        {/* Historial de pedidos */}
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/history/:id" element={<HistoryDetailPage />} />

        {/* Página no encontrada */}
        <Route path="*" element={<notFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
