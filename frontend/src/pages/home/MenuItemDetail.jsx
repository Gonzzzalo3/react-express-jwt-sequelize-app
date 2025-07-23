import { useParams } from "react-router-dom";
import DishDetailLayout from "../../components/Dishes/DishDetail/DishDetailLayout";
import HomeHeader from "../../components/HomeHeader/HomeHeader";

function MenuItemDetailPage() {
  const { id } = useParams();

  const sampleDish = {
    id,
    name: "Ají de Gallina",
    description:
      "Guiso cremoso peruano con pollo deshilachado, ají amarillo, pan y nueces. Acompañado de arroz y huevo.",
    image:
      "https://comidaperuana.online/wp-content/uploads/2022/08/receta-de-aji-de-gallina.jpg",
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />
      <DishDetailLayout dish={sampleDish} />
    </main>
  );
}

export default MenuItemDetailPage;
