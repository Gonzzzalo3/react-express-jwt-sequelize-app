import { motion } from "framer-motion";
import { containerVariants, cardVariants } from "../../animations/motionVariants";
import DishCard from "./DishCard";
import { getMenuItems } from "../../services/menuService";
import { useEffect, useState } from "react";

function DishList() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMenuItems()
      .then((res) => setDishes(res.data))
      .catch((error) => {
        console.error("Error al cargar menú:", error);
        setError("No se pudo cargar el menú");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center p-6">Cargando menú…</p>;
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  return (
    <section className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        Menú general
      </h2>

      <motion.div
        className="flex flex-wrap gap-6 justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {dishes.map((dish) => (
          <motion.div
            key={dish.id}
            variants={cardVariants}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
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

export default DishList;