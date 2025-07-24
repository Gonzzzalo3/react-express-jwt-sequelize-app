import CartTotalLabel from "./CartTotalLabel";
import CartItemCount from "./CartItemCount";
import CartItemList from "./CartItemList";
import CartNote from "./CartNote";
import PayActionButton from "./PayActionButton";

function CartSummaryBox({ total, items = [], onConfirm }) {

    const itemCount = items.length;

  return (
    <aside className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6 w-full md:w-[320px] h-fit sticky top-6 space-y-4">
      <CartTotalLabel total={total} />
      <CartItemCount count={itemCount} />
      <CartItemList items={items} />
      <CartNote />
      <PayActionButton onClick={onConfirm} />
    </aside>
  );
}

export default CartSummaryBox;