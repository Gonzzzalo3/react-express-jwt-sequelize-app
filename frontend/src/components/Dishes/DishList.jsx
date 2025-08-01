import DishCard from "./DishCard";
import { getMenuItems } from "../../services/menuService";
import { useEffect, useState } from "react";

function DishList() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMenuItems()
      .then((res) => {
        setDishes(res.data);
      })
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

      <div className="flex flex-wrap gap-6 justify-center">
        {dishes.length === 0 ? (
          <p className="text-gray-400">No hay platos disponibles.</p>
        ) : (
          dishes.map((dish) => (
            <DishCard
              key={dish.id}
              id={dish.id}
              title={dish.name}
              description={dish.description}
              image={dish.image_url}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default DishList;