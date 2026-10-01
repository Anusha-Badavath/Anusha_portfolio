import "./Hero.css";
import profile from "../assets/aphoto.jpeg";
import Particles from "./Particles";
import SplitText from "./SplitText";

function Hero() {
  return (
    <section className="hero">

      <Particles
        particleColors={["#D4AF37", "#F4E4BC"]}
        particleCount={150}
        particleSpread={8}
        speed={0.1}
        moveParticlesOnHover={true}
        alphaParticles={true}
        particleBaseSize={80}
      />

      <div className="hero-left">
        {/* <h3>Hello, I'm</h3> */}

        <SplitText
  text="BADAVATH ANUSHA"
  tag="h1"
  className="hero-name"
  style={{ fontSize: "3rem" }}
  delay={80}
  duration={1}
  splitType="chars"
  from={{ opacity: 0, y: 80 }}
  to={{ opacity: 1, y: 0 }}
/>

        <SplitText
          text="Frontend Developer | React.js Developer"
          tag="h2"
          className="hero-role"
          delay={30}
          duration={0.8}
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
        />

        <p>
    Frontend Developer with 1 year of experience building responsive, modern, and user-friendly
     web applications. Skilled in developing scalable and high-performance interfaces with a strong focus 
     on user experience, clean architecture, and code quality. Passionate about solving complex problems, learning
      emerging technologies, and delivering impactful digital solutions.

        </p>

        <div className="hero-buttons">
          <button>Contact</button>

          <button className="resume-btn">
            Download Resume
          </button>
        </div>
      </div>

      <div className="hero-right">
        <img src={profile} alt="Badavath Anusha" />
      </div>

    </section>
  );
}

export default Hero;