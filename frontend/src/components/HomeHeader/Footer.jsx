// Componente que representa el pie de página de la aplicación
function Footer() {
  return (
    // Contenedor principal del footer con estilos visuales:
    // - Fondo naranja
    // - Texto blanco en modo claro y oscuro
    // - Espaciado vertical y sombra interna
    <footer className="bg-[#FF934F] text-white dark:text-white py-6 mt-10 shadow-inner">
      
      {/* Contenido centrado y con espaciado entre elementos */}
      <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
        
        {/* Texto de derechos reservados con año dinámico */}
        <p className="text-sm font-medium">
          © {new Date().getFullYear()} Gonzalo Cáceres. Todos los derechos reservados.
        </p>

        {/* Ubicación geográfica */}
        <p className="text-sm">Lima, Perú.</p>

        {/* Enlaces a redes sociales */}
        <div className="flex justify-center gap-6 text-sm">
          <a
            href="https://github.com/Gonzzzalo3" // Enlace a GitHub
            target="_blank" // Abre en nueva pestaña
            rel="noopener noreferrer" // Seguridad y rendimiento
            className="hover:underline" // Subrayado al pasar el cursor
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/gonzzza_3/" // Enlace a Instagram
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default Footer;