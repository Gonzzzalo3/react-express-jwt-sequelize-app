function OrderPaymentInfo({ method, masked, total }) {
  // Etiquetas por tipo de método de pago
  const methodLabel = {
    tarjeta: `Tarjeta: ${masked}`,       // Ej. "Tarjeta: ****1234"
    yape: "Pago por Yape",
    efectivo: "Pago en efectivo",
  };

  return (
    <div className="space-y-2">
      {/* Título de la sección */}
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Pago</h2>

      {/* Método de pago */}
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <strong>Método:</strong> {methodLabel[method]}
      </p>

      {/* Total pagado */}
      <p className="text-sm font-bold text-gray-900 dark:text-white">
        Total pagado: S/. {total.toFixed(2)}
      </p>
    </div>
  );
}

export default OrderPaymentInfo;