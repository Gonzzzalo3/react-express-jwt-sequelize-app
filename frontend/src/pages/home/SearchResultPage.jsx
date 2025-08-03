import HomeHeader from "../../components/HomeHeader/HomeHeader";
import SearchResults from "../../components/Dishes/SearchResults";
import Footer from "../../components/HomeHeader/Footer";

function SearchResultPage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900 ">
      <HomeHeader />
      <SearchResults />
      <Footer />
    </main>
  );
}

export default SearchResultPage;