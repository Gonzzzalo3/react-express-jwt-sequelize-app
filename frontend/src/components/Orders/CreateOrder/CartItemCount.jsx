function CartItemCount({ count }) {
  return (
    <p className="text-sm text-gray-600 dark:text-gray-400">
      Ítems en carrito: {count}
    </p>
  );
}
export default CartItemCount;