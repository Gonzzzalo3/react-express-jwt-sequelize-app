import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

function LogoButton() {
  return (
    <Link
      to="/"
      className="inline-block no-underline transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFB085] rounded-md"
      aria-label="Ir al inicio"
    >
      <img
        src={logo}
        alt="Logo Gonzalo’s Restaurant"
        className="w-24 h-auto object-contain"
      />
    </Link>
  );
}

export default LogoButton;