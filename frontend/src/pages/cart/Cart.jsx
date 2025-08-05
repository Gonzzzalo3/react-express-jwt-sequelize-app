import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../animations/motionVariants";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import CartItemCard from "../../components/Orders/CreateOrder/CartItemCard";
import CartSummaryBox from "../../components/Orders/CreateOrder/CartSumaryBox";
import Divider from "../../components/Divider/Divider";
import { useCart } from "../../contexts/CartContext";
import Footer from "../../components/HomeHeader/Footer";

function CartPage() {
  const { cart, total, updateQuantity, removeItem, clearCart } = useCart();

  const handleConfirm = () => {
    console.log("Confirmar pedido:", cart);
    clearCart(); // Limpia el carrito después de confirmar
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
        {/* Título */}
        <motion.h2
          className="text-xl font-bold text-gray-900 dark:text-white"
          variants={fadeUp}
        >
          Tu carrito
        </motion.h2>

        {/* Separador visual */}
        <motion.div variants={fadeUp}>
          <Divider />
        </motion.div>

        {/* Contenido principal: ítems + resumen */}
        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-col-reverse md:flex-row gap-10 items-start"
        >
          {/* Listado de ítems */}
          <section className="flex-1 space-y-4">
            {cart.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-300">
                Tu carrito está vacío.
              </p>
            ) : (
              cart.map((dish, idx) => (
                <motion.div key={dish.id ?? idx} variants={fadeUp}>
                  <CartItemCard
                    dish={dish}
                    onQuantityChange={(qty) => updateQuantity(dish.id, qty)}
                    onRemove={() => removeItem(dish.id)}
                  />
                </motion.div>
              ))
            )}
          </section>

          {/* Resumen y botón de confirmación */}
          <motion.div variants={fadeUp}>
            <CartSummaryBox
              total={total}
              items={cart}
              onConfirm={handleConfirm}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <Footer />
    </main>
  );
}

export default CartPage;