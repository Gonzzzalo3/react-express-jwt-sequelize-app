// Componente que muestra la imagen de un plato con estilos visuales
function DishImage({ src, alt }) {
  return (
    // Imagen con:
    // - Tamaño fijo (24x24)
    // - Recorte proporcional del contenido (object-cover)
    // - Bordes redondeados
    // - Sombra ligera
    <img
      src={src}       // Ruta de la imagen
      alt={alt}       // Texto alternativo para accesibilidad
      className="w-24 h-24 object-cover rounded-md shadow-sm"
    />
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishImage;