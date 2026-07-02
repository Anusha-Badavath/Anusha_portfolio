import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Badavath Anusha</h2>

        <p>
          Frontend Developer passionate about building modern,
          responsive, and user-friendly web applications.
        </p>

        <div className="social-icons">
          <a
            href="https://www.linkedin.com/in/anusha-badavath-7b44203a8"
            target="_blank"
            rel="noreferrer"
          >
            💼
          </a>

          <a
            href="https://github.com/Anusha-Badavath"
            target="_blank"
            rel="noreferrer"
          >
            💻
          </a>

          <a href="mailto:anushabadavath77@gmail.com">
            📧
          </a>

          <a href="tel:+916281041474">
            📱
          </a>
        </div>

        <div className="footer-line"></div>

        <p className="copyright">
          © 2026 Badavath Anusha. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;