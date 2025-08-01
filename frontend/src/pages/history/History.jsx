import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Divider from "../../components/Divider/Divider";
import HistoryCard from "../../components/Orders/history/HistoryCard";
import { useState, useEffect } from "react";
import { getAllUserOrders } from "../../services/historyService";

function HistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllUserOrders()
      .then((res) => setOrders(res.data))
      .catch((error) => setError(err.response?.data?.message || error.message))
      .finally(() => setLoading(false));
  }, []);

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
