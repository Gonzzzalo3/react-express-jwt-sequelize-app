import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Divider from "../../components/Divider/Divider";
import HistoryCard from "../../components/Orders/history/HistoryCard";

const orders = [
  {
    id: 1923,
    status: "entregado",
    total: 42.9,
    created_at: "2025-07-20T13:45:00Z",
  },
  {
    id: 1924,
    status: "pendiente",
    total: 38.5,
    created_at: "2025-07-22T09:15:00Z",
  },
];

function HistoryPage() {
  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />

      <div className="max-w-[1100px] mx-auto p-6 space-y-6">
        {/* Título de sección */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Historial de pedidos
        </h2>

        {/* Línea divisora */}
        <Divider />

        {/* Listado de pedidos abreviado al 65% */}
        <section className="w-full md:w-[65%] mx-auto space-y-4">
          {orders.map((order) => (
            <HistoryCard key={order.id} order={order} />
          ))}
        </section>
      </div>
    </main>
  );
}

export default HistoryPage;