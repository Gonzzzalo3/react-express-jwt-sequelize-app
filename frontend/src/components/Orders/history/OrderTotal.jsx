function OrderTotal({ amount }) {
  return (
    // Texto con estilo semibold y colores adaptados al tema
    <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
      Total:{" "}
      <span className="text-gray-900 dark:text-white">
        S/. {amount.toFixed(2)} {/* Formato con dos decimales */}
      </span>
    </p>
  );
}

export default OrderTotal;