import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cancelOrder } from "../../services/historyService";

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
      className={`bg-red-600 text-white px-4 py-2 rounded transition shadow-sm hover:bg-red-700 ${
        loading ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {loading ? "Cancelando..." : "Cancelar pedido"}
    </button>
  );
}

export default CancelOrderButton;