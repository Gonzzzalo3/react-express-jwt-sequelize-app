import { ShoppingCartIcon } from "@heroicons/react/24/outline";

function CartButton() {
  return (
    <button
      className="flex items-center gap-2 px-4 py-3 bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white rounded-md shadow-sm transition-colors"
      aria-label="Abrir carrito"
    >
      <ShoppingCartIcon className="w-6 h-6" />
      <span className="text-base font-semibold">Carrito</span>
    </button>
  );
}

export default CartButton;
