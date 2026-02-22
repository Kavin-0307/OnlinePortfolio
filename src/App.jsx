function App() {
  return (
    <div className="container">

      <header className="hero">
        <h1>Kavin<span> Sharma</span></h1>
        <p className="tagline">
          Backend Engineer building secure, production-grade systems
        </p>

        <div className="hero-buttons">
          <a
  href="/Kavin_Sharma.pdf"
  download="Kavin_Sharma.pdf"
  className="btn primary"
>
  Download Resume
</a>
          <a
            href="https://github.com/Kavin-0307"
            className="btn secondary"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </header>

      <section>
        <h2>About</h2>
        <p>
          Backend-focused developer specializing in Spring Boot, JWT-based security,
          MySQL, and full-stack system design. Built and deployed production systems
          including a clinic management platform actively used in a physiotherapy
          clinic and an AI-powered rare disease decision support system.
        </p>
      </section>

      <section>
  <h2>Projects</h2>

  <div className="project-card">
    <h3>DailyDose</h3>
    <p>
      Production-grade clinic management system actively used in a physiotherapy clinic.
      Designed layered REST architecture with JWT authentication, RBAC,
      transactional integrity, and billing with PDF generation.
    </p>
    <p className="stack">
      Spring Boot • JPA • MySQL • React • JWT • Docker
    </p>
    <a href="https://github.com/Kavin-0307" target="_blank">
      View Repository →
    </a>
  </div>

  <div className="project-card">
    <h3>DNAi</h3>
    <p>
      Hybrid rare disease decision-support system combining multiclass logistic
      regression with a rule-based medical reasoning engine and explainable outputs.
    </p>
    <p className="stack">
      Python • Machine Learning • NLP • Rule Engine
    </p>
    <a href="https://github.com/Kavin-0307" target="_blank">
      View Repository →
    </a>
  </div>
</section>

      <section>
        <h2>Skills</h2>
        <p>
          Java • Spring Boot • JPA/Hibernate • Spring Security • JWT •
          MySQL • REST APIs • React • Docker • Git • Data Structures
        </p>
      </section>

      <footer>
        <h2>Contact</h2>
        <p>Email: kavinsharmawork@gmail.com</p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://linkedin.com/in/kavin-sharma-13ba22384"
            target="_blank"
          >
            View Profile
          </a>
        </p>
      </footer>

    </div>
  );
}

export default App;