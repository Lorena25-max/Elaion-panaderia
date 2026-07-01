import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* MARCA */}
        <div className="footer-brand">
          <h3>Elaion</h3>
          <p>
            Pan que nutre el cuerpo, propósito que alimenta el alma.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <a href="#inicio">Inicio</a>
          <a href="#como-funciona">Nuestro proceso</a>
          <a href="#proyectos">Productos</a>
          <a href="#blog">Blog</a>
        </div>

        {/* CONTACTO */}
        <div className="footer-contact">
          <p>📍 Medellín, Colombia</p>
          <p>📞 +57 314 509 71 04</p>
          <p>📧 elaion178@gmail.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Elaion • Hecho con propósito</p>
      </div>
    </footer>
  );
};

export default Footer;