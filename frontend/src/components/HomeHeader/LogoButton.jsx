// Importa la imagen del logo desde la carpeta de assets
import logo from "../../assets/logo.png";

// Importa el componente Link para navegación interna
import { Link } from "react-router-dom";

// Componente que representa el botón del logo, que redirige al inicio
function LogoButton() {
  return (
    // Enlace que redirige a la página principal
    <Link
      to="/" // Ruta destino
      className="inline-block no-underline transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFB085] rounded-md"
      aria-label="Ir al inicio" // Mejora accesibilidad para lectores de pantalla
    >
      {/* Imagen del logo con estilos visuales */}
      <img
        src={logo} // Ruta de la imagen
        alt="Logo Gonzalo’s Restaurant" // Texto alternativo para accesibilidad
        className="w-24 h-auto object-contain" // Tamaño fijo y ajuste proporcional
      />
    </Link>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default LogoButton;