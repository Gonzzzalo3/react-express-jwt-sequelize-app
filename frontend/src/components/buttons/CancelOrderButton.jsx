// Importa hooks de React y React Router, servicio de cancelación y un ícono visual
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cancelOrder } from "../../services/historyService";
import { FaTimesCircle } from "react-icons/fa";

// Componente que permite cancelar un pedido específico
// Recibe el ID del pedido y una función opcional para manejar la cancelación
function CancelOrderButton({ orderId, onCancel }) {
  // Estado local para controlar si la acción está en curso
  const [loading, setLoading] = useState(false);

  // Hook para redirigir al historial después de cancelar
  const navigate = useNavigate();

  // Función que maneja el clic en el botón
  const handleClick = async () => {
    // Muestra confirmación antes de proceder
    const confirmCancel = confirm("¿Estás seguro de que querés cancelar este pedido?");
    if (!confirmCancel) return;

    setLoading(true); // Activa estado de carga

    try {
      // Llama al servicio para cancelar el pedido
      const res = await cancelOrder(orderId);

      // Ejecuta callback opcional con el pedido actualizado
      onCancel?.(res.data.order);

      // Muestra mensaje de éxito y redirige al historial
      alert("Pedido cancelado correctamente.");
      navigate("/history");
    } catch (err) {
      // Manejo de errores: muestra mensaje y loguea en consola
      console.error("Error al cancelar pedido:", err);
      alert("No se pudo cancelar el pedido.");
    } finally {
      setLoading(false); // Restablece estado de carga
    }
  };

  return (
    // Botón con estilos dinámicos según el estado de carga
    <button
      onClick={handleClick}
      disabled={loading} // Desactiva el botón mientras se procesa
      className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition
        ${loading ? "bg-red-400 cursor-not-allowed opacity-60" : "bg-red-600 hover:bg-red-700"}
        text-white shadow-sm`}
    >
      {/* Ícono visual de cancelación */}
      <FaTimesCircle className="text-base" />

      {/* Texto dinámico según el estado */}
      {loading ? "Cancelando…" : "Cancelar pedido"}
    </button>
  );
}

// Exporta el componente para su uso en otras partes de la aplicación
export default CancelOrderButton;