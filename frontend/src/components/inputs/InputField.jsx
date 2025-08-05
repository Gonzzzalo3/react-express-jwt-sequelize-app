// Componente que representa un campo de entrada con etiqueta y estilos adaptativos
function InputField({
  label,         // Texto de la etiqueta
  name,          // Nombre del campo (usado en el atributo name y id)
  type = "text", // Tipo de input (por defecto: texto)
  placeholder = "", // Texto de ayuda dentro del campo
  required = true,  // Si el campo es obligatorio
  className = "",   // Clases adicionales para el contenedor
  value,            // Valor actual del campo
  onChange          // Función que maneja el cambio de valor
}) {
  return (
    // Contenedor con espaciado vertical y clases personalizables
    <div className={`space-y-1 ${className}`}>
      
      {/* Etiqueta del campo */}
      <label
        htmlFor={name} // Asocia la etiqueta con el input
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        {label}
      </label>

      {/* Campo de entrada */}
      <input
        type={type} // Tipo de input (text, password, email, etc.)
        name={name} // Nombre del campo
        id={name}   // ID para asociar con la etiqueta
        required={required} // Si es obligatorio
        placeholder={placeholder} // Texto de ayuda
        value={value} // Valor actual
        onChange={onChange} // Maneja cambios en el campo
        className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pastel dark:focus:ring-pastel-dark"
      />
    </div>
  );
}

// Exporta el componente para que pueda usarse en otros formularios
export default InputField;