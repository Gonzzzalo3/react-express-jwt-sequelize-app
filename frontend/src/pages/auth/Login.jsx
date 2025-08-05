import AuthHeader from "../../components/auth/AuthHeader.jsx";
import LoginForm from "../../components/forms/LoginForm.jsx";
import { loginUser } from "../../services/LoginService.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const handleLogin = async (formData) => {
    setError("");
    setStatus("");

    try {
      const res = await loginUser(formData); // Llama al servicio de login

      localStorage.setItem("token", res.token); // Guarda el token

      if (!res.is_verified) {
        setStatus("Tu cuenta aún no está verificada. Revisa tu correo.");
        navigate("/verification");
        return;
      }

      navigate("/"); // Redirige al home
    } catch (err) {
      const msg = err?.response?.data?.error || "Credenciales inválidas";
      setError(msg);
      console.error("Login error:", err);
    }
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-orange-50 dark:bg-gray-900 pt-[40px]"
      role="main"
    >
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded shadow px-6 pt-6 pb-6 space-y-10">
        <AuthHeader />
        <LoginForm onSubmit={handleLogin} />

        {/* Mensaje de error */}
        {error && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {error}
          </p>
        )}

        {/* Mensaje de estado */}
        {status && (
          <p className="text-sm text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded">
            {status}
          </p>
        )}
      </div>
    </main>
  );
}

export default LoginPage;