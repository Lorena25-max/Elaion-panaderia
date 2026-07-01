import "./ProjectPreview.css";

const ProjectPreview = () => {
  const projects = [
    {
      id: 1,
      name: "🫓 Hogazza clásica",
      location: "Masa madre tradicional, corteza dorada y sabor profundo.",
      return: "500gr",
      image:
        "/images/panclasico.png",
    },
    {
      id: 2,
      name: "🧀 Hogazza de cheddar y jalapeño",
      location: "Un equilibrio entre lo cremoso y un toque sutilmente picante.",
      return: "500gr",
      image:
        "/images/panjalapeño.png",
    },
    {
      id: 3,
      name: "🥓 Hogazza de mozzarella y tocineta",
      location: "Suave, fundente y con un sabor irresistible.",
      return: "22%",
      image:
        "/images/pantocineta.png",
    },
    {
      id: 4,
      name: "🍫 Hogazza de chocolate",
      location: "Delicioso pan artesanal con trozos de chocolate",
      return: "22%",
      image:
        "/images/pandechocolate.png",
    },
    {
      id: 5,
      name: "🍪 Galletas estilo New York",
      location: "Crujientes por fuera, suaves por dentro. Intensamente deliciosas.",
      return: "100gr",
      image:
        "/images/galletasny.png",
    },
    {
      id: 6,
      name: "🍩 Rollos de canela",
      location: "Aromáticos, esponjosos y llenos de calidez en cada bocado.",
      return: "22%",
      image:
        "/images/rollosdecanela.png",
    },
  ];

  return (
    <section className="projects">
      <div className="projects-container">
        <h2>Nuestros Productos</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              
            <div className="project-image">
                <img src={project.image} alt={project.name} />
                <div className="project-overlay">
                    <button
                    onClick={() => window.open("https://wa.me/573145097104?text=Hola%20quiero%20este%20producto","_blank")}>
                        Pedir
                    </button>
                </div>
            </div>

              <div className="project-info">
                <h3>{project.name}</h3>
                <p>{project.location}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectPreview;