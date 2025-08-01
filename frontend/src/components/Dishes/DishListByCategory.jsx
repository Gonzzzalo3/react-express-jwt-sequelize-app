import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMenuByCategory } from "../../services/menuService";
import DishCard from "./DishCard";

function DishListByCategory() {
  const { name } = useParams();
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDishes() {
      try {
        const res = await getMenuByCategory(name);
        setDishes(res.data);
      } catch (err) {
        console.error("Error al cargar platos:", err);
        setError("No se pudo cargar esta categoría.");
      } finally {
        setLoading(false);
      }
    }

    fetchDishes();
  }, [name]);

  if (loading) return <p className="text-center p-6">Cargando platos…</p>;
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  return (
    <section className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        {decodeURIComponent(name)}
      </h2>

      <div className="flex flex-wrap gap-6 justify-center">
        {dishes.length === 0 ? (
          <p className="text-gray-400">No hay platos en esta categoría.</p>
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

export default DishListByCategory;