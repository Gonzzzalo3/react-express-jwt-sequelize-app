// Importa el botón personalizado y el hook de navegación de React Router
import ActionButton from "../buttons/ActionButton.jsx";
import { useNavigate } from "react-router-dom";

// Componente que muestra un mensaje de éxito tras el restablecimiento de contraseña
function SuccessResetCard() {
  // Hook para redirigir al usuario programáticamente
  const navigate = useNavigate();

  return (
    // Contenedor con espaciado vertical y texto centrado
    <div className="space-y-6 text-center">
      {/* Título principal con estilo destacado y soporte para modo oscuro */}
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
        ¡Contraseña actualizada!
      </h2>

      {/* Mensaje informativo con texto centrado y colores adaptables al modo oscuro */}
      <p className="text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        Tu contraseña se ha restablecido correctamente. Ya podés iniciar sesión y continuar usando la plataforma con normalidad.
      </p>

      {/* Botón de acción que redirige al usuario a la página de login */}
      <ActionButton
        label="Ir al login"         // Texto del botón
        variant="primary"           // Variante de estilo (definida en el componente ActionButton)
        onClick={() => navigate("/login")} // Acción al hacer clic: redirige al login
      />
    </div>
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default SuccessResetCard;