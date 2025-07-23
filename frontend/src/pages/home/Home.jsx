import DishList from "../../components/Dishes/DishList";
import HomeHeader from "../../components/HomeHeader/HomeHeader";

function HomePage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900 ">
      <HomeHeader />
      <DishList />
    </main>
  );
}

export default HomePage;