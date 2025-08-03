import DishList from "../../components/Dishes/DishList";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Footer from "../../components/HomeHeader/Footer";

function HomePage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900 ">
      <HomeHeader />
      <DishList />
      <Footer />
    </main>
  );
}

export default HomePage;