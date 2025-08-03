function Footer() {
  return (
    <footer className="bg-[#FF934F] text-white dark:text-white py-6 mt-10 shadow-inner">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
        <p className="text-sm font-medium">
          © {new Date().getFullYear()} Gonzalo Cáceres. Todos los derechos reservados.
        </p>
        <p className="text-sm">Lima, Perú.</p>
        <div className="flex justify-center gap-6 text-sm">
          <a
            href="https://github.com/Gonzzzalo3"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/gonzzza_3/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;