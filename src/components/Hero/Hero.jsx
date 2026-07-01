import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="inicio">
  <div className="hero-overlay"></div>

  <div className="hero-content">
    <h1 className="fade-up">
      Elaion Panadería Artesanal
    </h1>

    <p className="fade-up delay">
      Pan con propósito, hecho con paciencia, fe y excelencia. <br />
      Cada masa es un proceso, cada horno una historia, cada entrega una bendición.
    </p>

    <div className="hero-buttons fade-up delay2">
      <button 
        className="btn primary"
        onClick={() => window.open(
          "https://wa.me/573001234567?text=Hola%20quiero%20hacer%20un%20pedido%20en%20Elaion%20Panadería",
          "_blank"
        )}
      >
        Pedir por WhatsApp
      </button>

      <button 
        className="btn secondary"
        onClick={() => document.getElementById("proyectos").scrollIntoView({ behavior: "smooth" })}
      >
        Ver productos
      </button>
    </div>
  </div>
</section>
  );
};

export default Hero;