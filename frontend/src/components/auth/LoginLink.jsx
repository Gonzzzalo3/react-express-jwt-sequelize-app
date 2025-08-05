// Importa el componente Link de React Router para navegación interna
import { Link } from "react-router-dom";

// Componente reutilizable que muestra un enlace para volver al login
// Recibe una clase opcional como prop para personalización adicional
function PasswordRecoveryLink({ className = "" }) {
  return (
    // Contenedor con estilos de texto pequeño, color gris claro, centrado
    // Se combina con cualquier clase adicional pasada como prop
    <div className={`text-sm text-gray-500 dark:text-gray-300 text-center ${className}`}>
      {/* Enlace que redirige al usuario a la página de login */}
      <Link to="/login" className="hover:underline">
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </div>
  );
}

// Exporta el componente para que pueda ser usado en otras partes de la aplicación
export default PasswordRecoveryLink;