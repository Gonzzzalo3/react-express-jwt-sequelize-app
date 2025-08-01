// src/components/Orders/CreateOrder/QuantityController.jsx
function QuantityController({ quantity, onQuantityChange }) {
  const decrease = () => {
    const newQty = Math.max(1, quantity - 1);
    onQuantityChange(newQty);
  };

  const increase = () => {
    onQuantityChange(quantity + 1);
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={decrease}
        className="w-8 h-8 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white text-lg font-bold flex items-center justify-center cursor-pointer"
      >
        –
      </button>
      <span className="text-base text-gray-900 dark:text-white font-medium">
        {quantity}
      </span>
      <button
        onClick={increase}
        className="w-8 h-8 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white text-lg font-bold flex items-center justify-center cursor-pointer"
      >
        +
      </button>
    </div>
  );
}

export default QuantityController;