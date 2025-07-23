import logo from "../../assets/logo.png";

function LogoButton() {
  return (
    <a
      href="/"
      className="inline-block no-underline transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFB085] rounded-md"
      aria-label="Ir al inicio"
    >
      <img
        src={logo}
        alt="Logo Gonzalo’s Restaurant"
        className="w-24 h-auto object-contain"
      />
    </a>
  );
}

export default LogoButton;