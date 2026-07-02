import "./Experience.css";
import SplitText from "./SplitText";
function Experience() {
  return (
    <section className="experience" id="experience">
    <SplitText
          text="Experience"
          tag="h1"
          className="hero-name"
          delay={80}
          duration={1}
          splitType="chars"
          from={{ opacity: 0, y: 80 }}
          to={{ opacity: 1, y: 0 }}
        />
      <div className="experience-card">
        <div className="experience-header">
          <h3>Software Developer</h3>
          <span>YounGrown AI • 1 Year</span>
        </div>

        <p className="experience-description">
          Contributed to the development of responsive and user-focused web
          applications, working with modern frontend technologies to deliver
          scalable, high-performance digital solutions.
        </p>

        <div className="experience-points">
          <div className="point">
            🚀 Developed responsive web interfaces using React.js, JavaScript,
            HTML, and CSS.
          </div>

          <div className="point">
            ⚡ Built reusable UI components to improve development efficiency
            and maintainability.
          </div>

          <div className="point">
            🔧 Identified and resolved application issues to enhance user
            experience and performance.
          </div>

          <div className="point">
            🤝 Collaborated with team members to implement new features and
            improve existing functionality.
          </div>

          <div className="point">
            📱 Ensured responsive design and cross-browser compatibility across
            multiple devices.
          </div>

          <div className="point">
            🔗 Integrated APIs to create dynamic and interactive user
            experiences.
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;