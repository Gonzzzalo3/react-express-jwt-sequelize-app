// Componente de encabezado fijo para la vista de autenticación
// Muestra el nombre del restaurante con estilos llamativos y soporte para modo oscuro

function AuthHeader() {
  return (
    // Etiqueta <header> con estilos de ancho completo, fondo naranja, texto blanco,
    // padding generoso, sombra, posición fija en la parte superior y alto z-index
    <header
      role="banner" // Mejora la accesibilidad indicando que es un encabezado principal
      className="w-full bg-[#FF934F] dark:bg-[#FF934F] text-white py-10 px-10 shadow fixed top-0 left-0 z-50 text-center"
    >
      {/* Título principal con tamaño grande, negrita y espaciado ajustado */}
      <h1 className="text-6xl font-bold tracking-tight">
        Gonzalo's{" "}
        {/* Parte del título con color rojo que cambia en modo oscuro */}
        <span className="text-red-800 dark:text-red-400">Restaurant</span>
      </h1>
    </header>
  );
}

export default AuthHeader; // Exportación del componente para su uso en otras partes de la app