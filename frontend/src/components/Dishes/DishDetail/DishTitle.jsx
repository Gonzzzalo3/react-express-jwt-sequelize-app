function DishTitle({ name }) {
  return (
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-wide">
      {name}
    </h1>
  );
}

export default DishTitle;