import { useParams } from "react-router-dom";
import "./BlogPost.css";

export default function BlogPost() {
  const { slug } = useParams();

  const posts = {
  "valor-de-lo-simple": {
    title: "El valor de lo simple",
    content:
      "En un mundo acelerado, Dios nos invita a volver a lo esencial. A lo simple. A lo verdadero.",
    verse: "Mateo 6:21",
  },
  "pan-que-alimenta": {
    title: "Pan que alimenta el alma",
    content:
      "Así como el pan alimenta el cuerpo, la presencia de Dios alimenta el alma.",
    verse: "Juan 6:35",
  },
  "tiempo-proceso-proposito": {
    title: "Tiempo, proceso y propósito",
    content:
      "El proceso es necesario. Así como la masa necesita reposar, nosotros también.",
    verse: "Eclesiastés 3:1",
  },
};

  const post = posts[slug];

  if (!post) {
    return <h2 style={{ padding: "100px" }}>Post no encontrado</h2>;
  }

  return (
    <div className="blog-post">
      <div className="blog-post-container">
        <h1>{post.title}</h1>
        <p>{post.content}</p>
      </div>
    </div>
  );
}

 