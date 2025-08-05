// Importa el componente motion para animaciones
import { motion } from "framer-motion";

// Importa las variantes de animación para el contenedor y las tarjetas
import { containerVariants, cardVariants } from "../../animations/motionVariants";

// Importa el componente visual de cada plato
import DishCard from "./DishCard";

// Importa la función que obtiene los datos del menú desde el servicio
import { getMenuItems } from "../../services/menuService";

// Importa hooks de React para manejar estado y efectos
import { useEffect, useState } from "react";

// Componente que muestra una lista animada de platos del menú
function DishList() {
  // Estado para almacenar los platos obtenidos
  const [dishes, setDishes] = useState([]);

  // Estado para controlar si los datos están cargando
  const [loading, setLoading] = useState(true);

  // Estado para manejar errores en la carga
  const [error, setError] = useState("");

  // Efecto que se ejecuta al montar el componente para cargar los platos
  useEffect(() => {
    getMenuItems()
      .then((res) => setDishes(res.data)) // Guarda los datos en el estado
      .catch((error) => {
        console.error("Error al cargar menú:", error);
        setError("No se pudo cargar el menú"); // Muestra mensaje de error
      })
      .finally(() => setLoading(false)); // Finaliza la carga
  }, []);

  // Si está cargando, muestra mensaje de espera
  if (loading) return <p className="text-center p-6">Cargando menú…</p>;

  // Si hubo error, muestra mensaje de error
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  // Renderiza la sección del menú
  return (
    <section className="p-6 space-y-6">
      {/* Título del menú */}
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        Menú general
      </h2>

      {/* Contenedor animado de las tarjetas */}
      <motion.div
        className="flex flex-wrap gap-6 justify-center"
        variants={containerVariants} // Variantes de animación para el contenedor
        initial="hidden" // Estado inicial
        animate="visible" // Estado final
      >
        {/* Mapea cada plato y lo envuelve en una animación individual */}
        {dishes.map((dish) => (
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
        ))}
      </motion.div>
    </section>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default DishList;