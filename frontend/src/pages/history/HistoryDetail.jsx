import { useParams } from "react-router-dom";
import OrderSummaryHeader from "../../components/Orders/historyDetail/OrderSummaryHeader";
import OrderProductList from "../../components/Orders/historyDetail/OrderProductList";
import OrderInfoSummaryBox from "../../components/Orders/historyDetail/OrderInfoSummaryBox";
import Divider from "../../components/Divider/Divider";
import HomeHeader from "../../components/HomeHeader/HomeHeader";

// Simulación de pedidos existentes
const mockOrders = [
  {
    id: 1923,
    status: "entregado",
    created_at: "2025-07-23T14:10:00Z",
    products: [
      {
        id: 1,
        name: "Ají de Gallina",
        quantity: 1,
        price: 24.5,
        image: "https://source.unsplash.com/100x100/?chicken",
      },
      {
        id: 2,
        name: "Causa Limeña",
        quantity: 2,
        price: 16.5,
        image: "https://source.unsplash.com/100x100/?causa",
      },
    ],
    address: "Av. La Mar 555",
    details: "Departamento 302, timbre bajo",
    payment: {
      method: "tarjeta",
      masked: "xxxx.xxxx.xxxx.2302",
    },
  },
  // Podés agregar más pedidos acá
];

function OrderDetailPage() {
  const { id } = useParams();
  const orderId = parseInt(id); // Convertimos a número
  const order = mockOrders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <main className="min-h-screen bg-orange-50 dark:bg-gray-900 p-6 text-center">
        <h2 className="text-xl font-semibold text-red-600 dark:text-red-400">
          Pedido no encontrado
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Verificá que el número de pedido sea correcto.
        </p>
      </main>
    );
  }

  const totalPaid = order.products.reduce(
    (acc, p) => acc + p.quantity * p.price,
    0
  );

  return (
  <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
    <HomeHeader />

    <div className="max-w-[1100px] mx-auto p-6 space-y-6">
      <OrderSummaryHeader
        id={order.id}
        date={order.created_at}
        status={order.status}
      />

      <Divider />

      <div className="mt-6 flex flex-col-reverse md:flex-row gap-10 items-start">
        <section className="flex-1 space-y-4">
          <OrderProductList products={order.products} />
        </section>

        <OrderInfoSummaryBox
          address={order.address}
          details={order.details}
          method={order.payment.method}
          masked={order.payment.masked}
          total={totalPaid}
        />
      </div>
    </div>
  </main>
);

}

export default OrderDetailPage;
