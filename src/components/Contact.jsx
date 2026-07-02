import "./Contact.css";
import SplitText from "./SplitText";
function Contact() {
  return (
    <section className="contact" id="contact">
       <SplitText
          text="Let's Contact"
          tag="h1"
          className="hero-name"
          delay={80}
          duration={1}
          splitType="chars"
          from={{ opacity: 0, y: 80 }}
          to={{ opacity: 1, y: 0 }}
        />
      <p className="contact-subtitle">
        I'm open to new opportunities, collaborations, and exciting projects.
        Feel free to reach out and let's build something amazing together.
      </p>

      <div className="contact-container">
        <div className="contact-card">
          <div className="icon">📧</div>
          <h3>Email</h3>
          <p>anushabadavath77@gmail.com</p>
        </div>

        <div className="contact-card">
          <div className="icon">📱</div>
          <h3>Phone</h3>
          <p>+91 6281041474</p>
        </div>

        <div className="contact-card">
          <div className="icon">💼</div>
          <h3>LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/anusha-badavath-7b44203a8"
            target="_blank"
            rel="noreferrer"
          >
            View Profile
          </a>
        </div>

        <div className="contact-card">
          <div className="icon">💻</div>
          <h3>GitHub</h3>
          <a
            href="https://github.com/Anusha-Badavath"
            target="_blank"
            rel="noreferrer"
          >
            View Projects
          </a>
        </div>
      </div>

      <div className="contact-footer">
        <h3>Ready to Work Together?</h3>
        <p>
          Whether you have a project idea, job opportunity, or just want to
          connect, I'd love to hear from you.
        </p>
      </div>
    </section>
  );
}

export default Contact;