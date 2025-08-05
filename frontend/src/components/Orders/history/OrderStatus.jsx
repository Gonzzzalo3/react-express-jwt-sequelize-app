function OrderStatus({ status }) {
  // Mapa de colores por estado
  const statusColors = {
    entregado: "bg-green-100 text-green-800",
    pendiente: "bg-yellow-100 text-yellow-800",
    cancelado: "bg-red-100 text-red-800",
  };

  return (
    // Etiqueta con estilos dinámicos según el estado
    <span
      className={`text-sm font-medium px-3 py-1 rounded-full ${
        statusColors[status] || "bg-gray-100 text-gray-800"
      }`}
    >
      Estado: {status}
    </span>
  );
}

export default OrderStatus;