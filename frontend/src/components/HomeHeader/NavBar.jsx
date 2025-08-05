// Importa los componentes que conforman la barra de navegación
import CartButton from "./CartButton"; // Botón para acceder al carrito
import LogoButton from "./LogoButton"; // Botón con el logo que redirige al inicio
import ProfileMenu from "./ProfileMenu"; // Menú de perfil del usuario
import SearchBar from "./SearchBar"; // Barra de búsqueda

// Componente que representa la barra de navegación principal
function NavBar() {
  return (
    // Contenedor <nav> con estilos visuales:
    // - Ancho completo y altura fija
    // - Flexbox para distribuir los elementos horizontalmente
    // - Espaciado interno y entre elementos
    // - Fondo naranja con sombra
    <nav className="w-full h-[135px] flex items-center justify-between gap-6 px-12 bg-[#FF934F] dark:bg-[#FF934F] shadow-md">
      {/* Botón con el logo que redirige al home */}
      <LogoButton />

      {/* Barra de búsqueda para encontrar platos */}
      <SearchBar />

      {/* Botón para acceder al carrito */}
      <CartButton />

      {/* Menú de perfil del usuario (login, logout, etc.) */}
      <ProfileMenu />
    </nav>
  );
}

// Exporta el componente para que pueda usarse en otras partes de la app
export default NavBar;