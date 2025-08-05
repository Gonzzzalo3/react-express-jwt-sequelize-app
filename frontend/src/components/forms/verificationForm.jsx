// Importa hooks de React y navegación de React Router
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Importa componentes reutilizables
import InputField from "../inputs/InputField.jsx"; // Campo de entrada
import ActionButton from "../buttons/ActionButton.jsx"; // Botón con estilos

// Importa el servicio que verifica la cuenta
import { verifyAccount } from "../../services/LoginService.js";

// Componente que representa el formulario de verificación de cuenta
function VerificationForm() {
  // Estado para almacenar el código ingresado por el usuario
  const [code, setCode] = useState("");

  // Estado para mostrar errores si la verificación falla
  const [error, setError] = useState("");

  // Estado para mostrar mensajes de éxito
  const [status, setStatus] = useState("");

  // Hook para redireccionar a otras rutas
  const navigate = useNavigate();

  // Maneja el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto
    setError("");
    setStatus("");

    try {
      // Llama al servicio de verificación con el código ingresado
      await verifyAccount(code);

      // Muestra mensaje de éxito y redirige al home
      setStatus("Cuenta verificada correctamente.");
      navigate("/");
    } catch (err) {
      // Captura errores del backend y muestra mensaje
      const msg = err?.response?.data?.error || "Error al verificar";
      setError(msg);
    }
  };

  // Renderiza el formulario
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Contenido informativo */}
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Verificación de cuenta
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Te enviamos un código a tu correo electrónico.
            <br className="md:hidden" />
            Ingresa el código para activar tu cuenta.
          </p>
        </div>

        {/* Campo para ingresar el código */}
        <InputField
          label="Código de verificación"
          name="verificationCode"
          placeholder="Ej. 123456"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />

        {/* Mensaje de error */}
        {error && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {error}
          </p>
        )}

        {/* Mensaje de éxito */}
        {status && (
          <p className="text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-2 rounded">
            {status}
          </p>
        )}
      </div>

      {/* Botones de acción */}
      <div className="flex justify-end gap-3 pt-4">
        <ActionButton
          label="Volver"
          variant="secondary"
          onClick={() => navigate("/login")} // Redirige al login
        />
        <ActionButton label="Siguiente" type="submit" variant="primary" />
      </div>
    </form>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default VerificationForm;