import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getOrderDetails } from "../../services/historyService";

import { fadeUp, staggerContainer } from "../../animations/motionVariants";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import OrderSummaryHeader from "../../components/Orders/historyDetail/OrderSummaryHeader";
import OrderProductList from "../../components/Orders/historyDetail/OrderProductList";
import OrderInfoSummaryBox from "../../components/Orders/historyDetail/OrderInfoSummaryBox";
import Divider from "../../components/Divider/Divider";
import CancelOrderButton from "../../components/buttons/CancelOrderButton";
import Footer from "../../components/HomeHeader/Footer";

export default function OrderDetailPage() {
  const { id } = useParams();
  const orderId = parseInt(id, 10);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId || isNaN(orderId)) {
      setError({ message: "ID de pedido inválido" });
      setLoading(false);
      return;
    }

    getOrderDetails(orderId)
      .then(({ data }) => {
        setOrder(data);
      })
      .catch((err) => {
        setError(err.response?.data || { message: err.message });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [orderId]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">Cargando pedido…</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen text-center p-6">
        <h2 className="text-xl font-semibold text-red-600">Error</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {error.message || "Ocurrió un error."}
        </p>
      </main>
    );
  }

  if (!order || !Array.isArray(order.items)) {
    return (
      <main className="min-h-screen bg-orange-50 dark:bg-gray-900 p-6 text-center">
        <h2 className="text-xl font-semibold text-red-600">
          Pedido no encontrado
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Verificá que el número de pedido sea correcto.
        </p>
      </main>
    );
  }

  const products = order.items.map((item) => ({
    id: item.id,
    name: item.name || "Producto sin nombre",
    quantity: item.quantity || 0,
    price: parseFloat(item.unit_price) || 0,
    image: item.image_url || "",
  }));

  const totalPaid = parseFloat(order.total) || 0;
  const address = order.delivery_address || "Sin dirección";
  const details = order.additional_details || "";
  const payment = {
    method: order.payment_method || "No especificado",
    masked:
      order.payment_method === "tarjeta" && order.card_last4
        ? `xxxx.xxxx.xxxx.${order.card_last4}`
        : "—",
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />

      <motion.div
        className="max-w-[1100px] mx-auto p-6 space-y-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <OrderSummaryHeader
            id={order.id}
            date={order.created_at}
            status={order.status}
          />
        </motion.div>

        {order.status === "pendiente" && (
          <motion.div variants={fadeUp} className="text-left">
            <CancelOrderButton
              orderId={order.id}
              onCancel={(updatedOrder) => setOrder(updatedOrder)}
            />
          </motion.div>
        )}

        <motion.div variants={fadeUp}>
          <Divider />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-col-reverse md:flex-row gap-10 items-start"
        >
          <section className="flex-1 space-y-4">
            {products.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400">
                Este pedido no tiene productos registrados.
              </p>
            ) : (
              <OrderProductList products={products} />
            )}
          </section>

          <OrderInfoSummaryBox
            address={address}
            details={details}
            method={payment.method}
            masked={payment.masked}
            total={totalPaid}
          />
        </motion.div>
      </motion.div>
      <Footer/>
    </main>
  );
}
