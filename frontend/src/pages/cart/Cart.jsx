import HomeHeader from "../../components/HomeHeader/HomeHeader";
import CartItemCard from "../../components/Orders/CreateOrder/CartItemCard";
import CartSummaryBox from "../../components/Orders/CreateOrder/CartSumaryBox";
import Divider from "../../components/Divider/Divider";

const sampleCart = [
  {
    id: 1001,
    name: "Ají de Gallina",
    price: 24.5,
    image: "https://bing.com/th?id=OSK.9a00536c3324a7c0cdd3b249b8b15e11",
  },
  {
    id: 1002,
    name: "Causa Limeña",
    price: 16.5,
    image:
      "https://th.bing.com/th/id/R.5500436ecfdd031d35faffff2506b575?rik=Z3YbGXU%2bsAML9g&riu=http%3a%2f%2fblog.redbus.pe%2fwp-content%2fuploads%2f2018%2f07%2fCausa-Lime%c3%b1a-Jamear.jpg&ehk=NE8Ucno32cv5IDseGA2SVzxZAVb6CYu3IuHb8F%2fKmII%3d&risl=&pid=ImgRaw&r=0",
  },
];

function CartPage() {
  const total = sampleCart.reduce((acc, item) => acc + item.price, 0);

  const handleConfirm = () => {
    console.log("Confirmar pedido:", total);
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />

      <div className="max-w-[1100px] mx-auto p-6 space-y-6">
        {/* Título de sección */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Tu carrito
        </h2>

        {/* Línea divisora */}
        <Divider />

        {/* Flex layout: lista a la izquierda y resumen a la derecha */}
        <div className="mt-6 flex flex-col-reverse md:flex-row gap-10 items-start">
          {/* Lista de ítems */}
          <section className="flex-1 space-y-4">
            {sampleCart.map((dish) => (
              <CartItemCard key={dish.id} dish={dish} />
            ))}
          </section>

          {/* Tarjeta lateral de resumen */}
          <CartSummaryBox
            total={total}
            items={sampleCart}
            onConfirm={handleConfirm}
          />
        </div>
      </div>
    </main>
  );
}

export default CartPage;