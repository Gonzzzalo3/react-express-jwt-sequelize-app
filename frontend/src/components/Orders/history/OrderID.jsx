function OrderID({ id }) {
  return (
    <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
      Pedido n° <span className="text-gray-900 dark:text-white">{id}</span>
    </p>
  );
}

export default OrderID;