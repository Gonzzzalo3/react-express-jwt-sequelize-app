function OrderProductItem({ product }) {
  const { name, quantity, price, image } = product;
  const total = quantity * price;

  return (
    <div className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-lg p-4 border dark:border-gray-700 shadow-sm">
      {/* Imagen del producto */}
      <img
        src={image}
        alt={name}
        className="w-16 h-16 object-cover rounded-md"
      />

      {/* Información del producto */}
      <div className="flex-1 space-y-1">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Cantidad: {quantity}
        </p>
      </div>

      {/* Total por producto */}
      <p className="text-sm font-bold text-gray-900 dark:text-white">
        S/. {total.toFixed(2)}
      </p>
    </div>
  );
}

export default OrderProductItem;