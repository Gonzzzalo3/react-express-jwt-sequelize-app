// Importa hooks de React
import { useState, useEffect, useRef } from "react";

// Importa herramientas de navegación
import { useNavigate } from "react-router-dom";

// Importa ícono de búsqueda
import { FiSearch } from "react-icons/fi";

// Importa el servicio que realiza búsquedas
import { getSearchResults } from "../../services/menuService";

// Componente que representa la barra de búsqueda con sugerencias
function SearchBar() {
  // Estado para el texto ingresado por el usuario
  const [search, setSearch] = useState("");

  // Estado para almacenar sugerencias de búsqueda
  const [suggestions, setSuggestions] = useState([]);

  // Hook para redireccionar
  const navigate = useNavigate();

  // Referencia al contenedor para detectar clics fuera
  const containerRef = useRef(null);

  // Efecto que obtiene sugerencias cuando cambia el texto de búsqueda
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (search.trim().length === 0) {
        setSuggestions([]); // Si no hay texto, limpia sugerencias
        return;
      }

      try {
        const res = await getSearchResults(search); // Llama al servicio
        setSuggestions(res.data.slice(0, 5)); // Muestra solo las primeras 5 sugerencias
      } catch (err) {
        console.error("Error al buscar:", err);
        setSuggestions([]); // Limpia sugerencias en caso de error
      }
    };

    // Aplica un pequeño retraso para evitar llamadas excesivas
    const delay = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(delay); // Limpia el timeout si el usuario sigue escribiendo
  }, [search]);

  // Efecto que cierra las sugerencias si se hace clic fuera del contenedor
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSuggestions([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Maneja el envío del formulario de búsqueda
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/buscar?query=${encodeURIComponent(search.trim())}`); // Redirige a la página de resultados
    }
  };

  // Maneja la selección de una sugerencia
  const handleSelect = (id) => {
    navigate(`/menu/${id}`); // Redirige al detalle del plato
    setSearch(""); // Limpia el campo
    setSuggestions([]); // Cierra las sugerencias
  };

  // Renderiza la barra de búsqueda y las sugerencias
  return (
    <div ref={containerRef} className="relative flex-grow max-w-4xl px-6">
      <form onSubmit={handleSearch}>
        <div className="relative">
          {/* Campo de entrada */}
          <input
            type="text"
            name="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pastel dark:focus:ring-pastel-dark"
          />

          {/* Botón de búsqueda */}
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 cursor-pointer"
            aria-label="Buscar"
          >
            <FiSearch size={20} />
          </button>
        </div>
      </form>

      {/* Lista de sugerencias */}
      {suggestions.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded shadow">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-900 cursor-pointer transition-colors duration-150"
            >
              {/* Imagen del plato si está disponible */}
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={`${item.name} icon`}
                  className="w-6 h-6 mr-3 rounded-full object-cover border border-gray-300 dark:border-gray-600"
                />
              ) : (
                <div className="w-6 h-6 mr-3 rounded-full bg-gray-300" />
              )}
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default SearchBar;