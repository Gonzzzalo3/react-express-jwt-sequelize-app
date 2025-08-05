function InfoCard({ label, value, editable, onEdit }) {
  return (
    <div className="bg-gray-900 p-5 rounded-lg border border-gray-700 flex flex-col justify-between">
      {/* Etiqueta y valor */}
      <div>
        <p className="text-xs font-medium uppercase text-gray-400">{label}</p>
        <p className="mt-1 text-base text-white">{value}</p>
      </div>

      {/* Botón de edición si es editable */}
      {editable && (
        <button
          onClick={onEdit}
          className="self-end text-sm text-blue-400 hover:underline mt-4"
          aria-label={`Editar ${label}`}
        >
          Edit
        </button>
      )}
    </div>
  );
}

export default InfoCard;