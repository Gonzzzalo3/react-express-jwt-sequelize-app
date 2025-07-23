import { useState } from "react";

function DishQuantitySelector() {
  const [qty, setQty] = useState(1);

  const increase = () => setQty(qty + 1);
  const decrease = () => setQty(Math.max(1, qty - 1));

  return (
    <div className="flex items-center gap-4 mt-6">
      <button
        onClick={decrease}
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg cursor-pointer shadow-sm transition"
      >
        –
      </button>
      <span className="text-xl font-semibold text-gray-900 dark:text-white">
        {qty}
      </span>
      <button
        onClick={increase}
        className="px-4 py-2 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white font-bold text-lg cursor-pointer shadow-sm transition"
      >
        +
      </button>
    </div>
  );
}

export default DishQuantitySelector;