function DishCard({ title, description, image }) {
  return (
    <div className="bg-[#404040] rounded-lg overflow-hidden shadow-md w-72">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-4 space-y-2">
        <h2 className="text-white text-xl font-bold">{title}</h2>
        <p className="text-gray-200 text-sm">{description}</p>
        <button className="mt-2 px-4 py-2 bg-[#70C0FF] text-white rounded hover:brightness-105 cursor-pointer">
          Detalles
        </button>
      </div>
    </div>
  );
}

export default DishCard;