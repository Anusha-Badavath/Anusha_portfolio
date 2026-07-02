import "./About.css";
import SplitText from "./SplitText";

function About() {
  return (
    <section className="about" id="about">
      <SplitText
        text="About"
        tag="h1"
        className="hero-name"
        delay={80}
        duration={1}
        splitType="chars"
        from={{ opacity: 0, y: 80 }}
        to={{ opacity: 1, y: 0 }}
      />

      <div className="about-container">

        <div
          className="about-card"
          data-aos="fade-right"
          data-aos-duration="1200"
        >
          <h3>Who I Am</h3>

          <p>
            I’m Badavath Anusha, a passionate Frontend Developer with
            professional experience in building modern, responsive, and
            user-centric web applications.
          </p>

          <p>
            I specialize in React.js, JavaScript, and modern frontend
            technologies, creating clean, scalable, and engaging digital
            experiences.
          </p>
        </div>

        <div
          className="about-card"
          data-aos="fade-left"
          data-aos-duration="1200"
        >
          <h3>My Goal</h3>

          <p>
            My focus is to develop high-performance applications that combine
            functionality, accessibility, and exceptional user experience.
          </p>

          <p>
            I continuously learn new technologies, solve real-world problems,
            and strive to build impactful software solutions that make a
            difference.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;