// Importa el hook useNavigate para redireccionar programáticamente
import { useNavigate } from "react-router-dom";

// Importa el botón reutilizable con estilos personalizados
import ActionButton from "../buttons/ActionButton";

// Componente que muestra una tarjeta con información resumida de un plato
function DishCard({ id, title, description, image }) {
  // Hook para navegar a otra ruta dentro de la app
  const navigate = useNavigate();

  return (
    // Contenedor principal de la tarjeta:
    // - Fondo oscuro
    // - Bordes redondeados y sombra
    // - Ancho fijo de 72 (aprox. 18rem)
    // - Oculta el desbordamiento
    // - Diseño vertical con altura mínima
    <div className="bg-[#404040] rounded-lg shadow-md w-72 overflow-hidden flex flex-col min-h-[360px]">
      
      {/* Imagen del plato */}
      <img src={image} alt={title} className="w-full h-40 object-cover" />

      {/* Contenido textual y botón */}
      <div className="flex flex-col flex-grow p-4 justify-between">
        
        {/* Título y descripción del plato */}
        <div className="flex flex-col flex-grow">
          <h2 className="text-white text-xl font-bold">{title}</h2>
          <p className="text-gray-200 text-sm mt-1 flex-grow">
            {description}
          </p>
        </div>

        {/* Botón para ver más detalles */}
        <div className="pt-4">
          <ActionButton
            label="Detalles" // Texto del botón
            variant="primary" // Estilo visual del botón
            onClick={() => navigate(`/menu/${id}`)} // Navega a la ruta del plato
            className="w-full cursor-pointer" // Estilo adicional
          />
        </div>
      </div>
    </div>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishCard;