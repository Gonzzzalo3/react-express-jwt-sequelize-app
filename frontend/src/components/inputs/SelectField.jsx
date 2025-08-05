// Componente que representa un campo de selección (dropdown) con etiqueta y opciones dinámicas
function SelectField({
  label,         // Texto de la etiqueta
  name,          // Nombre del campo (usado en name y id)
  options = [],  // Lista de opciones disponibles
  required = true, // Si el campo es obligatorio
  className = "",  // Clases adicionales para el contenedor
  onChange        // Función que maneja el cambio de selección
}) {
  return (
    // Contenedor con espaciado vertical y clases personalizables
    <div className={`space-y-1 ${className}`}>
      
      {/* Etiqueta del campo */}
      <label
        htmlFor={name} // Asocia la etiqueta con el select
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        {label}
      </label>

      {/* Campo de selección */}
      <select
        name={name} // Nombre del campo
        id={name}   // ID para asociar con la etiqueta
        required={required} // Si es obligatorio
        onChange={onChange} // Maneja cambios en la selección
        className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pastel dark:focus:ring-pastel-dark"
      >
        {/* Opción vacía por defecto */}
        <option value="">Seleccione una opción</option>

        {/* Mapea las opciones dinámicamente */}
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

// Exporta el componente para que pueda usarse en otros formularios
export default SelectField;