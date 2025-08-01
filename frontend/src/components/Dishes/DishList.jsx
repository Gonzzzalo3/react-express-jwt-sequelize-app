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
    <section className="flex flex-wrap gap-6 justify-center p-6">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          id={dish.id}
          title={dish.name} // ← usamos name como título
          description={dish.description}
          image={dish.image_url}
        />
      ))}
    </section>
  );
}

export default DishList;