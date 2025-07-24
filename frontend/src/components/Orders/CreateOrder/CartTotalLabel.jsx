function CartTotalLabel({ total }) {
  return (
    <p className="text-lg font-bold text-gray-900 dark:text-white">
      Total a pagar: <span className="text-blue-600 dark:text-blue-400">S/. {total.toFixed(2)}</span>
    </p>
  );
}
export default CartTotalLabel;