import { useState } from "react";

function QuantityController({ price, onTotalChange }) {
  const [qty, setQty] = useState(1);

  const updateQty = (newQty) => {
    setQty(newQty);
    onTotalChange(newQty * price);
  };

  const increase = () => updateQty(qty + 1);
  const decrease = () => updateQty(Math.max(1, qty - 1));

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={decrease}
        className="w-8 h-8 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white text-lg font-bold flex items-center justify-center cursor-pointer"
      >
        –
      </button>
      <span className="text-base text-gray-900 dark:text-white font-medium">
        {qty}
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