// Importa motion para animaciones con Framer Motion
import { motion } from "framer-motion";

// Importa variantes de animación para contenedor y tarjetas
import {
  containerVariants,
  cardVariants,
} from "../../animations/motionVariants";

// Importa el componente visual de cada plato
import DishCard from "./DishCard";

// Importa el servicio que realiza la búsqueda de platos
import { getSearchResults } from "../../services/menuService";

// Importa hooks de React
import { useEffect, useState } from "react";

// Importa hook para acceder a la ubicación actual (URL)
import { useLocation } from "react-router-dom";

// Hook personalizado para extraer parámetros de búsqueda desde la URL
function useQuery() {
  return new URLSearchParams(useLocation().search);
}

// Componente que muestra los resultados de búsqueda de platos
function SearchResults() {
  // Extrae el valor del parámetro "query" desde la URL
  const query = useQuery().get("query") || "";

  // Estado para almacenar los resultados obtenidos
  const [results, setResults] = useState([]);

  // Estado para controlar si los datos están cargando
  const [loading, setLoading] = useState(true);

  // Estado para manejar errores en la búsqueda
  const [error, setError] = useState("");

  // Efecto que se ejecuta al montar el componente o cuando cambia el query
  useEffect(() => {
    if (!query) return; // Si no hay query, no hace la búsqueda

    getSearchResults(query)
      .then((res) => setResults(res.data)) // Guarda los resultados
      .catch((err) => {
        console.error("Error al buscar:", err);
        setError("No se pudo obtener resultados"); // Muestra mensaje de error
      })
      .finally(() => setLoading(false)); // Finaliza la carga
  }, [query]);

  // Si está cargando, muestra mensaje de espera
  if (loading) return <p className="text-center p-6">Buscando platos…</p>;

  // Si hubo error, muestra mensaje de error
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  // Renderiza la sección con los resultados
  return (
    <section className="p-6 space-y-6">
      {/* Título con el término buscado */}
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        Resultados para: "{query}"
      </h2>

      {/* Si no hay resultados, muestra mensaje */}
      {results.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-400">
          No se encontraron platos que coincidan.
          {/* Espaciado vertical extra (puede reemplazarse por margen o padding) */}
          <br/><br/><br/><br/><br/><br/><br/><br/>
        </p>
      ) : (
        // Contenedor animado de las tarjetas
        <motion.div
          className="flex flex-wrap gap-6 justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Mapea cada resultado y lo envuelve en una animación individual */}
          {results.map((dish) => (
            <motion.div
              key={dish.id}
              variants={cardVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Tarjeta del plato */}
              <DishCard
                id={dish.id}
                title={dish.name}
                description={dish.description}
                image={dish.image_url}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default SearchResults;