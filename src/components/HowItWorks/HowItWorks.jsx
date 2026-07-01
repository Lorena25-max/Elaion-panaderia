import { useEffect, useRef } from "react";
import "./HowItWorks.css";

const HowItWorks = () => {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));
  }, []);

  const steps = [
    {
      title: "Origen",
      description:
        "Todo comienza con lo esencial: ingredientes simples que honran la pureza y el verdadero sabor del pan.",
      image: "/images/proceso1.png",
      verse: "El pan nuestro de cada día…",
    },
    {
      title: "Fermentación",
      description:
        "La masa madre despierta vida, nutrición y un sabor profundo que no se puede apresurar.",
      image: "/images/proceso2.png",
      verse: "Todo tiene su tiempo…",
    },
    {
      title: "Trabajo a mano",
      description:
        "Cada masa es trabajada con paciencia, dedicación y cuidado artesanal.",
      image: "/images/proceso3.png",
      verse: "Mejor es lo poco con justicia…",
    },
    {
      title: "Horneado",
      description:
        "El calor transforma lo simple en algo extraordinario: textura, aroma y carácter.",
      image: "/images/proceso4.png",
      verse: "Yo hago nuevas todas las cosas.",
    },
    {
      title: "Para compartir",
      description:
        "Creamos pan para reunir, conectar y bendecir momentos alrededor de la mesa.",
      image: "/images/proceso5.png",
      verse: "Cuán bueno es habitar juntos en armonía.",
    },
  ];

  return (
    <section className="how">
      <h2>Un proceso vivo, hecho con tiempo y propósito</h2>

      <div className="timeline">
        {steps.map((step, index) => (
          <div
            className="timeline-item"
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
            style={{ transitionDelay: `${index * 0.2}s` }}
          >
            <div className="timeline-image">
              <img src={step.image} alt={step.title} />
            </div>

            <div className="timeline-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="mini-verse">{step.verse}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="closing">
        Cada pan cuenta una historia… y queremos que seas parte de ella.
      </p>
    </section>
  );
};

export default HowItWorks;