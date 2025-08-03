// DishQuantitySelector.jsx
function DishQuantitySelector({ quantity, onQuantityChange }) {
  const decrease = () => onQuantityChange(Math.max(1, quantity - 1));
  const increase = () => onQuantityChange(quantity + 1);

  return (
    <div className="flex items-center gap-4 mt-6">
      <button
        onClick={decrease}
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg shadow-sm transition cursor-pointer"
      >
        –
      </button>
      <span className="text-xl font-semibold text-gray-900 dark:text-white">
        {quantity}
      </span>
      <button
        onClick={increase}
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg shadow-sm transition cursor-pointer"
      >
        +
      </button>
    </div>
  );
}

export default DishQuantitySelector;