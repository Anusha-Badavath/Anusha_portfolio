import "./Skills.css";
import SplitText from "./SplitText";

const skillCategories = [
  {
    title: "🌐 Web Technologies",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Redux"]
  },
  {
    title: "🎨 Frontend Frameworks & Styling",
    skills: ["Tailwind CSS", "Bootstrap", "Responsive Design", "Vite"]
  },
  {
    title: "⚙️ Backend Development",
    skills: ["Node.js", "Express.js", "REST API", "JWT Authentication","java springBoard"]
  },
  {
    title: "🗄️ Databases",
    skills: ["MongoDB", "MySQL", "Firebase","postgraSQL"]
  },
  {
    title: "🛠️ Tools & Version Control",
    skills: ["Git", "GitHub","vercel","replit"]
  },
  {
    title: "🧠 Programming & Problem Solving",
    skills: ["Java"]
  }
];

function Skills() {
  return (
    <section className="skills" id="skills">
       <SplitText
          text="Technical Skills"
          tag="h1"
          className="hero-name"
          delay={80}
          duration={1}
          splitType="chars"
          from={{ opacity: 0, y: 80 }}
          to={{ opacity: 1, y: 0 }}
        />

      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div
  className="skills-category"
  key={index}
  data-aos="zoom-in"
  data-aos-delay={index * 150}
>
            <h3>{category.title}</h3>

            <div className="skills-grid">
              {category.skills.map((skill, i) => (
               <span
  className="skill-card"
  key={i}
  data-aos="fade-up"
  data-aos-delay={i * 50}
>
  {skill}
</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;