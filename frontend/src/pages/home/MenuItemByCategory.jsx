import DishListByCategory from "../../components/Dishes/DishListByCategory";
import HomeHeader from "../../components/HomeHeader/HomeHeader";

function MenuByCategoriesPage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900 ">
      <HomeHeader />
      <DishListByCategory/>
    </main>
  );
}

export default MenuByCategoriesPage;