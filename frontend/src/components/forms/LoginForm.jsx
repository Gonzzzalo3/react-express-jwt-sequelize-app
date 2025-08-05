// Importa hooks de React y navegación de React Router
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Importa componentes reutilizables
import InputField from "../inputs/InputField.jsx"; // Campo de entrada
import ActionButton from "../buttons/ActionButton.jsx"; // Botón con estilos
import PasswordRecoveryLink from "../auth/PasswordRecoveryLink.jsx"; // Enlace para recuperar contraseña

// Importa el servicio que realiza el login
import { loginUser } from "../../services/LoginService.js";

// Componente que representa el formulario de inicio de sesión
function LoginForm() {
  // Estado para almacenar los valores del formulario
  const [form, setForm] = useState({ username: "", password: "" });

  // Estado para mostrar errores de validación o autenticación
  const [error, setError] = useState("");

  // Estado para mostrar mensajes informativos (como verificación pendiente)
  const [status, setStatus] = useState("");

  // Hook para redireccionar a otras rutas
  const navigate = useNavigate();

  // Maneja cambios en los campos del formulario
  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value })); // Actualiza el campo correspondiente
    setError(""); // Limpia errores al escribir
    setStatus(""); // Limpia mensajes anteriores
  };

  // Maneja el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto
    setError("");
    setStatus("");

    try {
      // Llama al servicio de login con los datos del formulario
      const user = await loginUser(form); // Ya retorna response.data

      // Verifica si se recibió un token válido
      if (!user || typeof user.token !== "string") {
        setError("No se recibió token válido");
        return;
      }

      // Guarda el token en localStorage
      localStorage.setItem("token", user.token);

      // Verifica si la cuenta está verificada
      if (
        !user.is_verified ||
        user.is_verified === false ||
        user.is_verified === 0
      ) {
        setStatus("Tu cuenta aún no está verificada. Revisa tu correo.");
        navigate("/verification"); // Redirige a la página de verificación
        return;
      }

      // Redirige al home si todo está correcto
      navigate("/");
    } catch (error) {
      // Captura errores del backend y muestra mensaje
      const msg = error?.response?.data?.error || "Error al iniciar sesión";
      setError(msg);
    }
  };

  // Renderiza el formulario
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Campos de entrada */}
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

      {/* Mensaje de error */}
      {error && (
        <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
          {error}
        </p>
      )}

      {/* Mensaje de estado (ej. cuenta no verificada) */}
      {status && (
        <p className="text-sm text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded">
          {status}
        </p>
      )}

      {/* Enlace para recuperar contraseña */}
      <PasswordRecoveryLink className="text-left text-sm ml-1 mb-6" />

      {/* Botones de acción */}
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

// Exporta el componente para que pueda usarse en otras partes de la app
export default LoginForm;