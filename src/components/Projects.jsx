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

        {/* Project 3 - ATS Rank */}
        <div
          className="project-card"
          data-aos="fade-right"
          data-aos-duration="1200"
        >
          <div className="project-icon">📄🤖</div>

          <h3>ATS Rank – Resume Screening System</h3>

          <p>
            Developed an ATS-based resume screening system that analyzes
            resumes against job descriptions and identifies relevant
            candidates based on skills, experience, and job requirements.
            The system helps streamline the candidate screening process.
          </p>

          <div className="features">
            <span>📄 Resume Parsing</span>
            <span>🤖 Candidate Matching</span>
            <span>📊 ATS Ranking</span>
            <span>🔍 Skill Analysis</span>
          </div>
        </div>

        {/* Project 4 - Recruiter Workspace */}
        <div
          className="project-card"
          data-aos="fade-left"
          data-aos-duration="1200"
        >
          <div className="project-icon">👨‍💼📊</div>

          <h3>Recruiter Workspace</h3>

          <p>
            Developed a recruiter workspace platform to simplify candidate
            management and recruitment activities. The application provides a
            centralized workspace for managing candidates, tracking hiring
            progress, and organizing recruitment workflows efficiently.
          </p>

          <div className="features">
            <span>👥 Candidate Management</span>
            <span>📋 Recruitment Workflow</span>
            <span>📊 Hiring Dashboard</span>
            <span>🔎 Candidate Tracking</span>
          </div>
        </div>

        {/* Project 5 - IT Ops Telemetry Analyzer */}
        <div
          className="project-card"
          data-aos="fade-right"
          data-aos-duration="1200"
        >
          <div className="project-icon">🖥️📈</div>

          <h3>IT Ops Telemetry Analyzer</h3>

          <p>
            Built an IT operations telemetry analyzer that processes application
            logs, extracts important events, stores telemetry data, and
            generates operational metrics through REST APIs. The system helps
            analyze application health, identify critical events, and visualize
            operational data through a dashboard.
          </p>

          <div className="features">
            <span>☕ Java & Spring Boot</span>
            <span>🗄️ PostgreSQL</span>
            <span>🔗 REST APIs</span>
            <span>🐳 Docker</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;