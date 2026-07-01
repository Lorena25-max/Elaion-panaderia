import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import InvestmentStats from "../components/InvestmentStats/InvestmentStats";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import ProjectPreview from "../components/ProjectPreview/ProjectPreview";
import BlogPreview from "../components/Blog/BlogPreview";
import Benefits from "../components/Benefits/Benefits";
import Footer from "../components/Footer/Footer";
import WhatsAppButton from "../components/WhatsAppButton/WhatsAppButton";

const Home = () => {
  return (
    <>
      <Navbar />

      <section id="inicio">
        <Hero />
      </section>

      <InvestmentStats />

      <section id="como-funciona">
        <HowItWorks />
      </section>

      <section id="proyectos">
        <ProjectPreview />
      </section>
      
      <Benefits/>

      <section id="blog">
        <BlogPreview/>
      </section>

      <Footer/>
      <WhatsAppButton/>

      
    </>
  );
};

export default Home;