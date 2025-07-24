function DishTotal({ amount }) {
  return (
    <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-2">
      Total: <span className="text-gray-900 dark:text-white">S/. {amount.toFixed(2)}</span>
    </p>
  );
}

export default DishTotal;