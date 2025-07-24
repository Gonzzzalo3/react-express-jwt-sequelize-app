function OrderPaymentInfo({ method, masked, total }) {
  const methodLabel = {
    tarjeta: `Tarjeta: ${masked}`,
    yape: "Pago por Yape",
    efectivo: "Pago en efectivo",
  };

  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Pago</h2>
      <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Método:</strong> {methodLabel[method]}</p>
      <p className="text-sm font-bold text-gray-900 dark:text-white">Total pagado: S/. {total.toFixed(2)}</p>
    </div>
  );
}

export default OrderPaymentInfo;