function DishImage({ src, alt }) {
  const fallback = "/assets/fallback.jpg";

  return (
    <div className="w-full md:w-1/2">
      <img
        src={src || fallback}
        alt={alt || "Imagen no disponible"}
        className="rounded-xl object-cover w-full h-72 md:h-96 shadow-md"
        onError={(e) => (e.currentTarget.src = fallback)}
      />
    </div>
  );
}

export default DishImage;