import { motion } from "framer-motion";
import {
  containerVariants,
  cardVariants,
} from "../../animations/motionVariants";
import DishCard from "./DishCard";
import { getSearchResults } from "../../services/menuService";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults() {
  const query = useQuery().get("query") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;

    getSearchResults(query)
      .then((res) => setResults(res.data))
      .catch((err) => {
        console.error("Error al buscar:", err);
        setError("No se pudo obtener resultados");
      })
      .finally(() => setLoading(false));
  }, [query]);


  if (loading) return <p className="text-center p-6">Buscando platos…</p>;
  if (error) return <p className="text-red-500 text-center p-6">{error}</p>;

  return (
    <section className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center text-orange-700 dark:text-orange-400">
        Resultados para: "{query}"
      </h2>

      {results.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-400">
          No se encontraron platos que coincidan.
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
        </p>
      ) : (
        <motion.div
          className="flex flex-wrap gap-6 justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {results.map((dish) => (
            <motion.div
              key={dish.id}
              variants={cardVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <DishCard
                id={dish.id}
                title={dish.name}
                description={dish.description}
                image={dish.image_url}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}

export default SearchResults;
