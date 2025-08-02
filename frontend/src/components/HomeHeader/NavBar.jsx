import CartButton from "./CartButton";
import LogoButton from "./LogoButton";
import ProfileMenu from "./ProfileMenu";
import SearchBar from "./SearchBar";

function NavBar() {
  return (
    <nav className="w-full h-[135px] flex items-center justify-between gap-6 px-12 bg-[#FF934F] dark:bg-[#FF934F] shadow-md">
      <LogoButton />
      <SearchBar />
      <CartButton />
      <ProfileMenu />
    </nav>
  );
}

export default NavBar;