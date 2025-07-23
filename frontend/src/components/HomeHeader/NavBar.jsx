import CartButton from "./CartButton";
import HamburgerMenu from "./HamburgerMenu";
import LogoButton from "./LogoButton";
import ProfileIcon from "./ProfileIcon";
import SearchBar from "./SearchBar";


function NavBar(){

  return (
    <nav className="w-full h-[135px] flex items-center justify-between gap-6 px-12 bg-[#FF934F] dark:bg-[#FF934F] shadow-md ">
      <HamburgerMenu />
      <LogoButton />
      <SearchBar />
      <CartButton />
      <ProfileIcon />
    </nav>
  );
}

export default NavBar;
