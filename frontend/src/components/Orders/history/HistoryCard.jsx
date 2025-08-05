import OrderStatus from "./OrderStatus";       // Muestra el estado de la orden (ej. "En camino")
import OrderTotal from "./OrderTotal";         // Muestra el total pagado
import OrderDate from "./OrderDate";           // Muestra la fecha de creación
import ViewDetailsButton from "./ViewDetailsButton"; // Botón para ver más detalles
import OrderID from "./orderID";               // Muestra el ID de la orden

function HistoryCard({ order }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-4">
      {/* Encabezado con ID y estado */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <OrderID id={order.id} />
        <OrderStatus status={order.status} />
      </div>

      {/* Total pagado */}
      <OrderTotal amount={order.total} />

      {/* Fecha de creación */}
      <OrderDate date={order.created_at} />

      {/* Botón para ver detalles */}
      <ViewDetailsButton id={order.id} />
    </div>
  );
}

export default HistoryCard;