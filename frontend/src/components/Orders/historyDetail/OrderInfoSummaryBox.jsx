import OrderShippingInfo from "./OrderShippingInfo";
import OrderPaymentInfo from "./OrderPaymentInfo";
import Divider from "../../Divider/Divider";

function OrderInfoSummaryBox({ address, details, method, masked, total }) {
  return (
    <aside className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6 w-full md:w-[320px] h-fit sticky top-6 space-y-4">
      <OrderShippingInfo address={address} details={details} />
      <Divider />
      <OrderPaymentInfo method={method} masked={masked} total={total} />
    </aside>
  );
}

export default OrderInfoSummaryBox;