import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext();
const STORAGE_KEY = "my_app_cart";

export function CartProvider({ children }) {
  // Inicializa el carrito desde localStorage
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  // Guarda el carrito en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Agrega un ítem al carrito (o actualiza cantidad si ya existe)
  const addItem = (item) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: (i.quantity || 1) + (item.quantity || 1) }
            : i
        );
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  };

  // Actualiza la cantidad de un ítem
  const updateQuantity = (id, quantity) =>
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));

  // Elimina un ítem por ID
  const removeItem = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  // Vacía el carrito
  const clearCart = () => setCart([]);

  // Calcula el total del carrito
  const total = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
        0
      ),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{ cart, addItem, updateQuantity, removeItem, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook para consumir el contexto
export const useCart = () => useContext(CartContext);