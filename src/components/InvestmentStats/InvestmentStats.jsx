import "./InvestmentStats.css";

const Benefits = () => {
  const benefits = [
    {
      title: "Mejor digestión",
      description:
        "La fermentación natural facilita la digestión y cuida tu microbiota.",
      icon: "🌿",
    },
    {
      title: "Nutrición real",
      description:
        "Mayor absorción de minerales y nutrientes esenciales para tu cuerpo.",
      icon: "✨",
    },
    {
      title: "Sin procesos artificiales",
      description:
        "Pan hecho con tiempo, sin químicos ni levaduras industriales.",
      icon: "🍞",
    },
    {
      title: "Conexión y calma",
      description:
        "El proceso lento invita a disfrutar, compartir y vivir con intención.",
      icon: "🤍",
    },
    {
      title: "Honra el cuerpo",
      description:
        "Alimentos que respetan tu salud y lo que Dios diseñó para ti.",
      icon: "🙏",
    },
    {
      title: "Experiencia diferente",
      description:
        "Sabor, textura y aroma que transforman algo simple en especial.",
      icon: "🌾",
    },
  ];

  return (
    <section className="benefits">
      <h2>Más que pan, una experiencia que nutre</h2>
      <p className="verse">
        “No solo de pan vivirá el hombre, sino de toda palabra que sale de la boca de Dios.” <br />
        <span>Mateo 4:4</span>
        </p>

      <div className="benefits-container">
        {benefits.map((item, index) => (
          <div className="benefit-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;