function SelectField({
  label,
  name,
  options = [],
  required = true,
  className = "",
  onChange,
}) {
  return (
    <div className={`space-y-1 ${className}`}>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        {label}
      </label>
      <select
        name={name}
        id={name}
        required={required}
        onChange={onChange} 
        className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pastel dark:focus:ring-pastel-dark"
      >
        <option value="">Seleccione una opción</option> {/* 👈 opción vacía */}
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectField;