import { useState } from "react";
import HomeHeader from "../../components/HomeHeader/HomeHeader";
import InputField from "../../components/inputs/InputField";
import ActionButton from "../../components/buttons/ActionButton";

function CartFormPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    direccion: "",
    detalles: "",
    metodo: "",
    tarjeta: {
      numero: "",
      titular: "",
      cvv: "",
      expiracion: "",
    },
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleTarjetaChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      tarjeta: { ...prev.tarjeta, [field]: value },
    }));
  };

  return (
    <main className="min-h-screen bg-orange-50 dark:bg-gray-900">
      <HomeHeader />
      <div className="mt-5">
        {/* Dirección de entrega */}
        {step === 1 && (
          <section className="max-w-xl mx-auto space-y-4">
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

            <ActionButton label="Siguiente" onClick={() => setStep(2)} />
          </section>
        )}

        {/* Método de pago */}
        {step === 2 && (
          <section className="max-w-xl mx-auto space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Método de pago
            </h2>

            <div className="flex gap-4">
              {["tarjeta", "efectivo", "yape"].map((method) => (
                <ActionButton
                  key={method}
                  label={method.charAt(0).toUpperCase() + method.slice(1)}
                  variant={form.metodo === method ? "success" : "secondary"}
                  onClick={() => handleChange("metodo", method)}
                />
              ))}
            </div>

            {/* Campos de tarjeta */}
            {form.metodo === "tarjeta" && (
              <div className="space-y-4">
                <InputField
                  label="Número de tarjeta"
                  name="numero"
                  value={form.tarjeta.numero}
                  onChange={(e) =>
                    handleTarjetaChange("numero", e.target.value)
                  }
                />
                <InputField
                  label="Nombre del titular"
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
                    onChange={(e) => handleTarjetaChange("cvv", e.target.value)}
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
              </div>
            )}

            {/* Yape QR */}
            {form.metodo === "yape" && (
              <div className="flex items-center justify-center bg-white dark:bg-gray-800 border rounded-lg py-6 shadow">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Yape_logo.svg/512px-Yape_logo.svg.png"
                  alt="QR Yape"
                  className="h-24"
                />
              </div>
            )}

            <ActionButton label="Siguiente" onClick={() => setStep(3)} />
          </section>
        )}

        {/* Resumen del pedido */}
        {step === 3 && (
          <section className="max-w-xl mx-auto space-y-4">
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
                <strong>Método de pago:</strong> {form.metodo}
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
            </div>

            <ActionButton
              label="Confirmar pedido"
              onClick={() => setStep(4)}
              variant="success"
            />
          </section>
        )}

        {/* Confirmación final */}
        {step === 4 && (
          <section className="max-w-xl mx-auto text-center space-y-6">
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
