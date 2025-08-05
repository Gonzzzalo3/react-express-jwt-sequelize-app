import OrderShippingInfo from "./OrderShippingInfo";     // Muestra dirección y detalles de envío
import OrderPaymentInfo from "./OrderPaymentInfo";       // Muestra método de pago, tarjeta enmascarada y total
import Divider from "../../Divider/Divider";             // Separador visual

function OrderInfoSummaryBox({ address, details, method, masked, total }) {
  return (
    <aside
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
                 rounded-lg shadow-sm p-6 w-full md:w-[320px] h-fit sticky top-6 space-y-4"
      aria-label="Resumen de información del pedido"
    >
      {/* Información de envío */}
      <OrderShippingInfo address={address} details={details} />

      {/* Separador */}
      <Divider />

      {/* Información de pago */}
      <OrderPaymentInfo method={method} masked={masked} total={total} />
    </aside>
  );
}

export default OrderInfoSummaryBox;