import "./Navbar.css";
import logo from "/images/logosinfondo.png";

export default function Navbar() {

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="navbar">

      <div className="logo" onClick={() => handleScroll("inicio")}>
        <img src={logo} alt="Elaion logo" />
      </div>

      <nav className="nav-links">
        <span onClick={() => handleScroll("inicio")}>Inicio</span>
        <span onClick={() => handleScroll("como-funciona")}>Nuestro proceso</span>
        <span onClick={() => handleScroll("proyectos")}>Nuestros Productos</span>
        <span onClick={() => handleScroll("blog")}>Blog</span>

        <button 
          className="nav-button"
          onClick={() =>
            window.open(
              "https://wa.me/573145097104?text=Hola%20quiero%20hacer%20un%20pedido%20en%20Elaion%20Panadería",
              "_blank"
            )
          }
        >
          Pedir por WhatsApp
        </button>
      </nav>

    </header>
  );
}