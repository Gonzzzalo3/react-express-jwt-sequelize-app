function DishImage({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-24 h-24 object-cover rounded-md shadow-sm"
    />
  );
}

export default DishImage;