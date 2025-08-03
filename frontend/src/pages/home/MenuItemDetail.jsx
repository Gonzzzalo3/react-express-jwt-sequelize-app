import { useParams } from "react-router-dom";
import DishDetailLayout from "../../components/Dishes/DishDetail/DishDetailLayout";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import { useEffect, useState } from "react";
import { getMenuItemDetail } from "../../services/menuService";
import Footer from "../../components/HomeHeader/Footer";

function MenuItemDetailPage() {
  const { id } = useParams();
  const [dish, setDish] = useState(null);

  useEffect(() => {
    async function loadDish() {
      try {
        const res = await getMenuItemDetail(id);
        console.log("Respuesta del backend:", res.data);
        setDish(res.data);
      } catch (error) {
        console.error("Error:", error);
      }
    }

    loadDish();
  }, [id]);

  if (!dish) {
    return <p className="p-6 text-center text-gray-500">Cargando plato...</p>;
  }

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />
      <DishDetailLayout dish={dish} />
      <Footer />
    </main>
  );
}

export default MenuItemDetailPage;
