function DishImage({ src, alt }) {
  return (
    <div className="w-full md:w-1/2">
      <img
        src={src}
        alt={alt}
        className="rounded-xl object-cover w-full h-72 md:h-96 shadow-md"
      />
    </div>
  );
}

export default DishImage;