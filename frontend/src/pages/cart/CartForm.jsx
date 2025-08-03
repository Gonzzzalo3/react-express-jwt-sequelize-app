import { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import InputField from "../../components/inputs/InputField";
import ActionButton from "../../components/buttons/ActionButton";
import { createOrder } from "../../services/historyService";
import Footer from "../../components/HomeHeader/Footer";

function CartFormPage() {
  const { cart, total, clearCart } = useCart();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    direccion: "",
    detalles: "",
    metodo: "tarjeta",
    tarjeta: {
      numero: "",
      titular: "",
      cvv: "",
      expiracion: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleTarjetaChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      tarjeta: { ...prev.tarjeta, [field]: value },
    }));
  };

  const handleConfirm = async () => {
    setError(null);

    if (!form.direccion.trim()) {
      setError("Indica tu dirección de entrega.");
      setStep(1);
      return;
    }
    if (!form.metodo) {
      setError("Selecciona un método de pago.");
      setStep(2);
      return;
    }
    if (form.metodo === "tarjeta") {
      const { numero, titular, cvv, expiracion } = form.tarjeta;
      if (!numero || !titular || !cvv || !expiracion) {
        setError("Completa los datos de tu tarjeta.");
        return;
      }
    }
    if (cart.length === 0) {
      setError("Tu carrito está vacío.");
      setStep(1);
      return;
    }

    const payload = {
      delivery_address: form.direccion,
      payment_method: form.metodo,
      additional_details: form.detalles,
      items: cart.map((dish) => ({
        menu_item_id: dish.id,
        quantity: dish.quantity || 1,
      })),
    };

    try {
      setLoading(true);
      const data = await createOrder(payload);
      console.log("Orden creada:", data);
      clearCart();
      setStep(4);
    } catch (err) {
      console.error(err);
      setError(err.message || "Error al crear la orden.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />
      <div className="mt-5 max-w-xl mx-auto space-y-4">
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Paso 1: Dirección */}
        {step === 1 && (
          <>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Dirección de entrega
            </h2>
            <InputField
              label="Dirección"
              name="direccion"
              value={form.direccion}
              onChange={(e) => handleChange("direccion", e.target.value)}
            />
            <InputField
              label="Detalles adicionales"
              name="detalles"
              value={form.detalles}
              onChange={(e) => handleChange("detalles", e.target.value)}
            />
            <div className="flex justify-end">
              <ActionButton
                label="Siguiente"
                onClick={() => setStep(2)}
                disabled={loading}
              />
            </div>
          </>
        )}

        {/* Paso 2: Pago */}
        {step === 2 && (
          <>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Método de pago
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Puedes ingresar cualquier dato, son referenciales únicamente.
            </p>

            <div className="flex gap-4">
              {["tarjeta", "efectivo", "yape"].map((method) => (
                <ActionButton
                  key={method}
                  label={method.charAt(0).toUpperCase() + method.slice(1)}
                  variant={form.metodo === method ? "success" : "secondary"}
                  onClick={() => handleChange("metodo", method)}
                  disabled={loading}
                />
              ))}
            </div>

            {/* Campos de tarjeta */}
            <div
              className={`space-y-4 mt-4 transition-opacity duration-300 ${
                form.metodo === "efectivo" ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              {form.metodo === "tarjeta" && (
                <>
                  <InputField
                    label="Número de tarjeta"
                    name="numero"
                    value={form.tarjeta.numero}
                    onChange={(e) =>
                      handleTarjetaChange("numero", e.target.value)
                    }
                  />
                  <InputField
                    label="Titular"
                    name="titular"
                    value={form.tarjeta.titular}
                    onChange={(e) =>
                      handleTarjetaChange("titular", e.target.value)
                    }
                  />
                  <div className="flex gap-4">
                    <InputField
                      label="CVV"
                      name="cvv"
                      value={form.tarjeta.cvv}
                      onChange={(e) =>
                        handleTarjetaChange("cvv", e.target.value)
                      }
                      className="w-1/2"
                    />
                    <InputField
                      label="Expiración"
                      name="expiracion"
                      value={form.tarjeta.expiracion}
                      onChange={(e) =>
                        handleTarjetaChange("expiracion", e.target.value)
                      }
                      className="w-1/2"
                      placeholder="MM/AA"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Imagen de Yape */}
            {form.metodo === "yape" && (
              <div className="mt-4 text-center">
                <img
                  src="/src/assets/yape.png"
                  alt="Pago con Yape"
                  className="w-40 mx-auto rounded shadow"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Escanea el código con tu app de Yape.
                </p>
              </div>
            )}

            <div className="flex justify-between mt-6">
              <ActionButton
                label="Atrás"
                variant="secondary"
                onClick={() => setStep(1)}
                disabled={loading}
              />
              <ActionButton
                label="Siguiente"
                onClick={() => setStep(3)}
                disabled={loading}
              />
            </div>
          </>
        )}

        {/* Paso 3: Resumen */}
        {step === 3 && (
          <>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Resumen
            </h2>
            <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
              <p>
                <strong>Dirección:</strong> {form.direccion}
              </p>
              <p>
                <strong>Detalles:</strong> {form.detalles || "—"}
              </p>
              <p>
                <strong>Método:</strong> {form.metodo}
              </p>
              {form.metodo === "tarjeta" && (
                <>
                  <p>
                    <strong>Tarjeta:</strong> ••••{" "}
                    {form.tarjeta.numero.slice(-4)}
                  </p>
                  <p>
                    <strong>Titular:</strong> {form.tarjeta.titular}
                  </p>
                </>
              )}
              <p>
                <strong>Total a pagar:</strong> S/. {total.toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <ActionButton
                label="Atrás"
                variant="secondary"
                onClick={() => setStep(2)}
                disabled={loading}
              />
              <ActionButton
                label="Confirmar pedido"
                variant="success"
                onClick={handleConfirm}
                disabled={loading}
              />
            </div>
          </>
        )}

        {/* Paso 4: Confirmación */}
        {step === 4 && (
          <section className="text-center space-y-6">
            <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">
              ¡Pedido confirmado!
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Gracias por tu compra. Estás a un paso de disfrutarla.
            </p>
            <ActionButton
              label="Volver al inicio"
              onClick={() => (window.location.href = "/")}
            />
          </section>
        )}
      </div>
    </main>
  );
}

export default CartFormPage;