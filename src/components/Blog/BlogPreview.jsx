import "./BlogPreview.css";
import { Link, useNavigate } from "react-router-dom";

const BlogPreview = () => {
  const navigate = useNavigate();

  const posts = [
    {
      title: "El valor de lo simple",
      slug: "valor-de-lo-simple",
      excerpt:
        "En un mundo acelerado, volver a lo simple es un acto de propósito.",
      image: "/images/rollosdecanela.png",
    },
    {
      title: "Pan que alimenta el alma",
      slug: "pan-que-alimenta",
      excerpt:
        "El pan también representa unión, provisión y gratitud.",
      image: "/images/blog2.jpg",
    },
    {
      title: "Tiempo, proceso y propósito",
      slug: "tiempo-proceso-proposito",
      excerpt:
        "Aprender a esperar es parte del proceso, como la fermentación.",
      image: "/images/blog3.jpg",
    },
  ];

  return (
    <section className="blog">
      <h2>Desde el corazón</h2>

      <p className="blog-subtitle">
        Reflexiones, procesos y propósito detrás de cada creación
      </p>

      <div className="blog-grid">
        {posts.map((post, index) => (
          
          <Link
            to={`/blog/${post.slug}`}
            className="blog-card"
            key={index}
          >
            
            {/* IMAGEN */}
            <div className="blog-image-container">
              <span className="blog-badge">BLOG</span>
              <img src={post.image} alt={post.title} />
            </div>

            {/* CONTENIDO */}
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>

          </Link>

        ))}
      </div>

      <button 
        className="blog-button"
        onClick={() => navigate("/blog")}
      >
        Ver todo el blog
      </button>
    </section>
  );
};

export default BlogPreview;