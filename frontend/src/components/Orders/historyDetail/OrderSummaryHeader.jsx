function OrderSummaryHeader({ id, date, status }) {
  // Formatea la fecha y hora en español de Perú
  const formatted = new Date(date).toLocaleString("es-PE", {
    dateStyle: "long",
    timeStyle: "short",
  });

  // Colores por estado
  const statusColors = {
    entregado: "bg-green-100 text-green-800",
    pendiente: "bg-yellow-100 text-yellow-800",
    cancelado: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-1">
      {/* ID del pedido */}
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Pedido n° <span className="text-gray-900 dark:text-white">{id}</span>
      </p>

      {/* Fecha y hora */}
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Fecha: {formatted}
      </p>

      {/* Estado con color contextual */}
      <span
        className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
          statusColors[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        Estado: {status}
      </span>
    </div>
  );
}

export default OrderSummaryHeader;