// Componente que muestra la imagen de un plato con manejo de error y estilos responsivos
function DishImage({ src, alt }) {
  // Ruta de imagen de respaldo en caso de que la imagen principal falle
  const fallback = "/assets/fallback.jpg";

  return (
    // Contenedor con ancho completo en móviles y mitad de ancho en pantallas medianas
    <div className="w-full md:w-1/2">
      <img
        // Usa la imagen proporcionada o la de respaldo si no hay src
        src={src || fallback}
        // Texto alternativo para accesibilidad, con valor por defecto si no hay alt
        alt={alt || "Imagen no disponible"}
        // Estilos visuales:
        // - Bordes redondeados
        // - Imagen recortada para cubrir el contenedor
        // - Altura fija en móviles y mayor en pantallas medianas
        // - Sombra para dar profundidad
        className="rounded-xl object-cover w-full h-72 md:h-96 shadow-md"
        // Si ocurre un error al cargar la imagen, se reemplaza por la imagen de respaldo
        onError={(e) => (e.currentTarget.src = fallback)}
      />
    </div>
  );
}

// Exporta el componente para que pueda usarse en otros módulos
export default DishImage;