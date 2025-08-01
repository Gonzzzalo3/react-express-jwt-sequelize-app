import { useEffect, useState } from "react";
import { getAllCategories } from "../../services/categoriesService";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await getAllCategories();
        setCategories(res.data);
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }
    }

    fetchCategories();
  }, []);

  return (
    <div className="w-full bg-[#FBCBAA] dark:bg-[#FFB78C] py-3 shadow-md">
      <div className="max-w-4xl mx-auto flex justify-center gap-4 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedId(cat.id)}
            className={`text-sm font-medium px-4 py-2 rounded-full shadow-sm transition cursor-pointer
              ${
                selectedId === cat.id
                  ? "bg-[#FFE2C2] text-orange-800"
                  : "bg-white hover:bg-[#FFE2C2]"
              }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;