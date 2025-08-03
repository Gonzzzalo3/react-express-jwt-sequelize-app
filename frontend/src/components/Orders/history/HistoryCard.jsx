import OrderStatus from "./OrderStatus";
import OrderTotal from "./OrderTotal";
import OrderDate from "./OrderDate";
import ViewDetailsButton from "./ViewDetailsButton";
import OrderID from "./orderID";

function HistoryCard({ order }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-4">
      {/* Encabezado con ID y estado */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <OrderID id={order.id} />
        <OrderStatus status={order.status} />
      </div>

      <OrderTotal amount={order.total} />
      <OrderDate date={order.created_at} />
      <ViewDetailsButton id={order.id} />
    </div>
  );
}

export default HistoryCard;