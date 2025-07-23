function DishDescription({ text }) {
  return (
    <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
      {text}
    </p>
  );
}

export default DishDescription;