import { useState } from "react";
import InputField from "../inputs/InputField";

function SearchBar() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Buscando:", search);
  };

  return (
    <form onSubmit={handleSearch} className="flex-grow max-w-4xl px-6">
      <InputField
        name="search"
        placeholder="Buscar productos..."
        label=""
        required={false}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="py-4 text-lg"
      />
    </form>
  );
}

export default SearchBar;