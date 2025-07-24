function OrderDate({ date }) {
  const formatted = new Date(date).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <p className="text-sm text-gray-500 dark:text-gray-400">Fecha: {formatted}</p>
  );
}

export default OrderDate;