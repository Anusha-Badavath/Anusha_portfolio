import "./Projects.css";
import SplitText from "./SplitText";

function Projects() {
  return (
    <section className="projects" id="projects">
       <SplitText
          text="Projects"
          tag="h1"
          className="hero-name"
          delay={80}
          duration={1}
          splitType="chars"
          from={{ opacity: 0, y: 80 }}
          to={{ opacity: 1, y: 0 }}
        />

      <div className="projects-container">
        {/* Project 1 */}
        <div
  className="project-card"
  data-aos="fade-right"
  data-aos-duration="1200"
>
          <div className="project-icon">🚗🔗</div>

          <h3>
            Enhancing Security and Efficiency in Internet of Transportation
            Systems Through Blockchain
          </h3>

          <p>
            Implemented blockchain technology to enhance security,
            transparency, and operational efficiency in intelligent
            transportation systems. Enabled secure communication, tamper-proof
            transactions, and trusted data exchange across connected networks.
          </p>

          <div className="features">
            <span>🔐 Blockchain Integration</span>
            <span>📡 Secure Data Exchange</span>
            <span>📊 System Transparency</span>
            <span>🚘 Transportation Security</span>
          </div>
        </div>

        {/* Project 2 */}
       <div
  className="project-card"
  data-aos="fade-left"
  data-aos-duration="1200"
>
          <div className="project-icon">🏥☁️</div>

          <h3>
            EHR Data Security Mechanism in Cloud Environment Using Hybrid
            Adaptive Encryption
          </h3>

          <p>
            Developed a secure healthcare data protection framework utilizing
            hybrid adaptive encryption and digital signatures to safeguard
            Electronic Health Records (EHR) in cloud environments while
            ensuring data integrity and confidentiality.
          </p>

          <div className="features">
            <span>🔒 Advanced Encryption</span>
            <span>☁️ Cloud Security</span>
            <span>✍️ Digital Signatures</span>
            <span>🏥 Healthcare Data Protection</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;