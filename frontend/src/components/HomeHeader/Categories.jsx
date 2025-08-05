// Importa hooks de React para manejar estado y efectos
import { useEffect, useState } from "react";

// Importa el servicio que obtiene todas las categorías
import { getAllCategories } from "../../services/categoriesService";

// Importa el hook para redireccionar a otras rutas
import { useNavigate } from "react-router-dom";

// Componente que muestra una lista de categorías como botones
function Categories() {
  // Estado para almacenar las categorías obtenidas
  const [categories, setCategories] = useState([]);

  // Estado para identificar la categoría seleccionada
  const [selectedId, setSelectedId] = useState(null);

  // Hook para redireccionar
  const navigate = useNavigate();

  // Efecto que se ejecuta al montar el componente para cargar las categorías
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await getAllCategories(); // Llama al servicio
        setCategories(res.data); // Guarda las categorías en el estado
      } catch (error) {
        console.error("Error al cargar categorías:", error); // Muestra error en consola
      }
    }

    fetchCategories(); // Ejecuta la función
  }, []);

  // Maneja el clic en una categoría
  const handleClick = (cat) => {
    setSelectedId(cat.id); // Marca la categoría como seleccionada
    navigate(`/menu/category/${encodeURIComponent(cat.name)}`); // Redirige a la vista filtrada por categoría
  };

  // Renderiza el contenedor de categorías
  return (
    <div className="w-full bg-[#FBCBAA] dark:bg-[#FFB78C] py-3 shadow-md">
      <div className="max-w-4xl mx-auto flex justify-center gap-4 flex-wrap">
        {/* Mapea cada categoría como botón */}
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleClick(cat)} // Maneja clic en categoría
            className={`text-sm font-medium px-4 py-2 rounded-full shadow-sm transition cursor-pointer
              ${
                selectedId === cat.id
                  ? "bg-[#FFE2C2] text-orange-800" // Estilo activo
                  : "bg-white hover:bg-[#FFE2C2]" // Estilo normal con hover
              }`}
          >
            {cat.name} {/* Nombre de la categoría */}
          </button>
        ))}
      </div>
    </div>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default Categories;