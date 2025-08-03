import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { getSearchResults } from "../../services/menuService";

function SearchBar() {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (search.trim().length === 0) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await getSearchResults(search);
        setSuggestions(res.data.slice(0, 5));
      } catch (err) {
        console.error("Error al buscar:", err);
        setSuggestions([]);
      }
    };

    const delay = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(delay);
  }, [search]);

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

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/buscar?query=${encodeURIComponent(search.trim())}`);
    }
  };

  const handleSelect = (id) => {
    navigate(`/menu/${id}`);
    setSearch("");
    setSuggestions([]);
  };

  return (
    <div ref={containerRef} className="relative flex-grow max-w-4xl px-6">
      <form onSubmit={handleSearch}>
        <div className="relative">
          <input
            type="text"
            name="search"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pastel dark:focus:ring-pastel-dark"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 cursor-pointer"
            aria-label="Buscar"
          >
            <FiSearch size={20} />
          </button>
        </div>
      </form>

      {suggestions.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded shadow">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-900 cursor-pointer transition-colors duration-150"
            >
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

export default SearchBar;