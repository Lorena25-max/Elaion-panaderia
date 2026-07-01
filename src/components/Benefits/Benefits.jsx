import { useEffect, useRef, useState } from "react";
import "./Benefits.css";

const testimonials = [
  { name: "María", text: "El mejor pan que he probado. Se siente completamente diferente." },
  { name: "Carlos", text: "No es solo comida, es una experiencia completa." },
  { name: "Laura", text: "Las galletas son otro nivel. Volvería sin pensarlo." },
  { name: "Andrés", text: "Se siente el amor y la dedicación en cada producto." },
  { name: "Valentina", text: "Desde que probé este pan, no quiero otro." },
];

const Benefits = () => {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [centerIndex, setCenterIndex] = useState(0);

  const extended = [...testimonials, ...testimonials];

  useEffect(() => {
    let position = 0;
    let animationFrame;

    const animate = () => {
      if (!isPaused) {
        position -= 1.3;

        const trackWidth = trackRef.current.scrollWidth / 2;

        if (Math.abs(position) >= trackWidth) {
          position = 0;
        }

        trackRef.current.style.transform = `translateX(${position}px)`;

        // calcular tarjeta central (aprox)
        const cardWidth = 320; // ajusta si cambias tamaño
        const index = Math.abs(Math.floor(position / cardWidth)) % testimonials.length;
        setCenterIndex(index);
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [isPaused]);

  return (
    <section className="testimonials">
      <h2>Lo que dicen nuestros clientes</h2>

      <div
        className="slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="track" ref={trackRef}>
          {extended.map((item, i) => {
            const realIndex = i % testimonials.length;
            const isCenter = realIndex === centerIndex;

            return (
              <div
                className={`testimonial-card ${isCenter ? "center" : ""}`}
                key={i}
              >
                <div className="stars">★★★★★</div>
                <p>“{item.text}”</p>
                <span>— {item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;