// HistoryPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Divider from "../../components/Divider/Divider";
import HistoryCard from "../../components/Orders/history/HistoryCard";
import Footer from "../../components/HomeHeader/Footer";

import { getAllUserOrders } from "../../services/historyService";
import { historyCardVariants, containerVariants } from "../../animations/motionVariants";

function HistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAllUserOrders()
      .then((res) => {
        const sortedOrders = res.data.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setOrders(sortedOrders);
      })
      .catch((error) =>
        setError(error.response?.data?.message || error.message)
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <main
      role="main"
      aria-labelledby="history-title"
      className="min-h-screen bg-orange-50 dark:bg-gray-900"
    >
      <h1 id="history-title" className="sr-only">
        Historial de pedidos
      </h1>

      <HomeHeader />

      <div className="max-w-[1100px] mx-auto p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Historial de pedidos
        </h2>

        <Divider />

        {/* Estado de carga */}
        {loading && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            Cargando pedidos...
          </p>
        )}

        {/* Estado de error */}
        {error && (
          <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded text-center">
            {error}
          </p>
        )}

        {/* Lista de pedidos */}
        {!loading && !error && (
          <motion.section
            className="w-full md:w-[65%] mx-auto space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence>
              {orders.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center space-y-4"
                >
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    No tienes pedidos registrados.
                  </p>
                  <button
                    onClick={() => navigate("/menu")}
                    className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
                  >
                    Ver menú
                  </button>
                </motion.div>
              ) : (
                orders.map((order) => (
                  <motion.div
                    key={order.id}
                    variants={historyCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <HistoryCard order={order} />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </motion.section>
        )}
      </div>

      <Footer />
    </main>
  );
}

export default HistoryPage;