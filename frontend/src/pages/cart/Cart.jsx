import HomeHeader from "../../components/HomeHeader/HomeHeader";
import CartItemCard from "../../components/Orders/CreateOrder/CartItemCard";
import CartSummaryBox from "../../components/Orders/CreateOrder/CartSumaryBox";
import Divider from "../../components/Divider/Divider";
import { useCart } from "../../contexts/CartContext";

function CartPage() {
  const { cart, total, updateQuantity, removeItem, clearCart } = useCart();

  const handleConfirm = () => {
    console.log("Confirmar pedido:", cart);
    clearCart();
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />

      <div className="max-w-[1100px] mx-auto p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Tu carrito
        </h2>

        <Divider />

        <div className="mt-6 flex flex-col-reverse md:flex-row gap-10 items-start">
          {/* LISTADO DE ÍTEMS */}
          <section className="flex-1 space-y-4">
            {cart.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-300">
                Tu carrito está vacío.
              </p>
            ) : (
              cart.map((dish, idx) => (
                <CartItemCard
                  key={dish.id ?? idx}
                  dish={dish}
                  onQuantityChange={(qty) =>
                    updateQuantity(dish.id, qty)
                  }
                  onRemove={() => removeItem(dish.id)}
                />
              ))
            )}
          </section>

          {/* RESUMEN Y CONFIRMACIÓN */}
          <CartSummaryBox
            total={total}
            items={cart}
            onConfirm={handleConfirm}
          />
        </div>
      </div>
    </main>
  );
}

export default CartPage;