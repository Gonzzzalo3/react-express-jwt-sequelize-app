// Importa hooks de React para manejar estado y efectos
import { useEffect, useState } from "react";

// Importa el hook para acceder a parámetros de la URL
import { useParams } from "react-router-dom";

// Importa el servicio que obtiene platos por categoría
import { getMenuByCategory } from "../../services/menuService";

// Importa el componente visual de cada plato
import DishCard from "./DishCard";

// Importa herramientas de animación
import { motion } from "framer-motion";
import { containerVariants, cardVariants } from "../../animations/motionVariants";

// Componente que muestra una lista de platos filtrados por categoría
function DishListByCategory() {
  // Extrae el nombre de la categoría desde la URL
  const { name } = useParams();

  // Estado para almacenar los platos obtenidos
  const [dishes, setDishes] = useState([]);

  // Estado para controlar si los datos están cargando
  const [loading, setLoading] = useState(true);

  // Estado para manejar errores en la carga
  const [error, setError] = useState("");

  // Efecto que se ejecuta al montar el componente o cuando cambia la categoría
  useEffect(() => {
    async function fetchDishes() {
      try {
        // Llama al servicio para obtener platos por categoría
        const res = await getMenuByCategory(name);
        setDishes(res.data); // Guarda los datos en el estado
      } catch (err) {
        console.error("Error al cargar platos:", err);
        setError("No se pudo cargar esta categoría."); // Muestra mensaje de error
      } finally {
        setLoading(false); // Finaliza la carga
      }
    }

    fetchDishes(); // Ejecuta la función
  }, [name]); // Se vuelve a ejecutar si cambia el nombre de la categoría

  // Si está cargando, muestra mensaje de espera
  if (loading) return <p className="text-center p-6">Cargando platos…</p>;

  // Si hubo error, muestra mensaje de error
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  // Renderiza la sección con los platos de la categoría
  return (
    <section className="p-6 space-y-6">
      {/* Título con el nombre de la categoría */}
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        {decodeURIComponent(name)} {/* Decodifica el nombre si viene con caracteres especiales */}
      </h2>

      {/* Contenedor animado de las tarjetas */}
      <motion.div
        className="flex flex-wrap gap-6 justify-center"
        variants={containerVariants} // Variantes de animación para el contenedor
        initial="hidden" // Estado inicial
        animate="visible" // Estado final
      >
        {/* Si no hay platos, muestra mensaje */}
        {dishes.length === 0 ? (
          <p className="text-gray-400">No hay platos en esta categoría.</p>
        ) : (
          // Mapea cada plato y lo envuelve en una animación individual
          dishes.map((dish) => (
            <motion.div
              key={dish.id}
              variants={cardVariants} // Variantes de animación para cada tarjeta
              transition={{ duration: 0.5, ease: "easeOut" }} // Configuración de transición
            >
              {/* Tarjeta del plato */}
              <DishCard
                id={dish.id}
                title={dish.name}
                description={dish.description}
                image={dish.image_url}
              />
            </motion.div>
          ))
        )}
      </motion.div>
    </section>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishListByCategory;