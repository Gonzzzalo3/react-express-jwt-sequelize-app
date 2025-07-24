function OrderShippingInfo({ address, details }) {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Dirección de envío</h2>
      <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Dirección:</strong> {address}</p>
      <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Detalles adicionales:</strong> {details || "—"}</p>
    </div>
  );
}

export default OrderShippingInfo;