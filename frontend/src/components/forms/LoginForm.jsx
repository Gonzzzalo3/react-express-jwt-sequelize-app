import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../inputs/InputField.jsx";
import ActionButton from "../buttons/ActionButton.jsx";
import PasswordRecoveryLink from "../auth/PasswordRecoveryLink.jsx";
import { loginUser } from "../../services/LoginService.js";

function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(""); // limpiar errores al escribir
    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    try {
      const user = await loginUser(form); // 👈 ya es response.data

      if (!user || typeof user.token !== "string") {
        setError("No se recibió token válido");
        return;
      }

      localStorage.setItem("token", user.token);

      if (
        !user.is_verified ||
        user.is_verified === false ||
        user.is_verified === 0
      ) {
        setStatus("Tu cuenta aún no está verificada. Revisa tu correo.");
        navigate("/verification");
        return;
      }

      navigate("/");
    } catch (error) {
      const msg = error?.response?.data?.error || "Error al iniciar sesión";
      setError(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <InputField
          label="Usuario"
          name="username"
          value={form.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
        <InputField
          label="Contraseña"
          name="password"
          type="password"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
          {error}
        </p>
      )}

      {status && (
        <p className="text-sm text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded">
          {status}
        </p>
      )}

      <PasswordRecoveryLink className="text-left text-sm ml-1 mb-6" />

      <div className="flex flex-col gap-2">
        <ActionButton label="Iniciar sesión" type="submit" variant="primary" />
        <ActionButton
          label="Registrarse"
          variant="secondary"
          onClick={() => navigate("/register")}
        />
      </div>
    </form>
  );
}

export default LoginForm;
