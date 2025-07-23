function Categories() {
  const categories = ["Postres", "Snacks", "Bebidas", "Pastelitos"];
  
  return (
    <div className="flex items-center justify-between gap-4 px-120 py-2 bg-[#FBCBAA] dark:bg-[FFB78C] overflow-x-auto">
      {categories.map((cat) => (
        <button key={cat} className="text-sm font-medium px-4 py-2 rounded-full bg-white shadow-sm hover:bg-[#FFE2C2] transition cursor-pointer">
          {cat}
        </button>
      ))}
    </div>
  );

}

export default Categories;