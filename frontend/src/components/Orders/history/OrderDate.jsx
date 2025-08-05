function OrderDate({ date }) {
  // Formatea la fecha en español de Perú con estilo largo
  const formatted = new Date(date).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    // Muestra la fecha con estilos adaptados al modo claro/oscuro
    <p className="text-sm text-gray-500 dark:text-gray-400">
      Fecha: {formatted}
    </p>
  );
}

export default OrderDate;