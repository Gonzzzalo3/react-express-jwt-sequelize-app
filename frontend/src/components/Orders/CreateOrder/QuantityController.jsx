function QuantityController({ quantity, onQuantityChange }) {
  // Disminuye la cantidad, pero nunca por debajo de 1
  const decrease = () => {
    const newQty = Math.max(1, quantity - 1);
    onQuantityChange(newQty);
  };

  // Aumenta la cantidad en 1
  const increase = () => {
    onQuantityChange(quantity + 1);
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      {/* Botón para disminuir */}
      <button
        onClick={decrease}
        className="w-8 h-8 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white text-lg font-bold flex items-center justify-center cursor-pointer"
        aria-label="Disminuir cantidad"
      >
        –
      </button>

      {/* Muestra la cantidad actual */}
      <span className="text-base text-gray-900 dark:text-white font-medium">
        {quantity}
      </span>

      {/* Botón para aumentar */}
      <button
        onClick={increase}
        className="w-8 h-8 rounded-full bg-[#70C0FF] hover:bg-[#57B2FF] text-white text-lg font-bold flex items-center justify-center cursor-pointer"
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}

export default QuantityController;