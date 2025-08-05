// Importa los componentes que conforman el encabezado de la página principal
import Categories from "./Categories"; // Componente que muestra las categorías del menú
import NavBar from "./NavBar"; // Componente de navegación principal

// Componente que representa el encabezado de la página de inicio
function HomeHeader() {
  return (
    // Contenedor semántico <header> para el encabezado
    <header className="">
      {/* Barra de navegación superior */}
      <NavBar />

      {/* Lista de categorías debajo de la barra de navegación */}
      <Categories />
    </header>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default HomeHeader;