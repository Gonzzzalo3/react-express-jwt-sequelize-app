import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cancelOrder } from "../../services/historyService";
import { FaTimesCircle } from "react-icons/fa";

function CancelOrderButton({ orderId, onCancel }) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleClick = async () => {
    const confirmCancel = confirm("¿Estás seguro de que querés cancelar este pedido?");
    if (!confirmCancel) return;

    setLoading(true);
    try {
      const res = await cancelOrder(orderId);
      onCancel?.(res.data.order);
      alert("Pedido cancelado correctamente.");
      navigate("/history");
    } catch (err) {
      console.error("Error al cancelar pedido:", err);
      alert("No se pudo cancelar el pedido.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition
        ${loading ? "bg-red-400 cursor-not-allowed opacity-60" : "bg-red-600 hover:bg-red-700"}
        text-white shadow-sm`}
    >
      <FaTimesCircle className="text-base" />
      {loading ? "Cancelando…" : "Cancelar pedido"}
    </button>
  );
}

export default CancelOrderButton;