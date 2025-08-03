import HomeHeader from "../../components/HomeHeader/HomeHeader";
import Divider from "../../components/Divider/Divider";
import HistoryCard from "../../components/Orders/history/HistoryCard";
import { historyCardVariants, containerVariants } from "../../animations/motionVariants";
import { useState, useEffect } from "react";
import { getAllUserOrders } from "../../services/historyService";
import { motion } from "framer-motion";
import Footer from "../../components/HomeHeader/Footer";

function HistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllUserOrders()
      .then((res) => setOrders(res.data))
      .catch((error) => setError(error.response?.data?.message || error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />

      <div className="max-w-[1100px] mx-auto p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Historial de pedidos
        </h2>

        <Divider />

        <motion.section
          className="w-full md:w-[65%] mx-auto space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {orders.map((order) => (
            <motion.div key={order.id} variants={historyCardVariants}>
              <HistoryCard order={order} />
            </motion.div>
          ))}
        </motion.section>
      </div>
      <Footer/>
    </main>
  );
}

export default HistoryPage;