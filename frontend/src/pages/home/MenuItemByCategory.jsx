import DishListByCategory from "../../components/Dishes/DishListByCategory";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Footer from "../../components/HomeHeader/Footer";

function MenuByCategoriesPage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900 ">
      <HomeHeader />
      <DishListByCategory/>
      <Footer />
    </main>
  );
}

export default MenuByCategoriesPage;