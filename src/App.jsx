import { motion } from "framer-motion";
import GithubRepos from "./GithubRepos";
import "./App.css";

export default function App() {
  return (
    <div className="app">

      {/* HERO */}
      <section id="hero" className="section hero">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="title"
        >
          YASHVI THAKKAR
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="subtitle"
        >
          Web Developer • Python • PHP • Game Developer • HTML • CSS • JavaScript • React
        </motion.h2>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn"
          onClick={() =>
            document.getElementById("profile").scrollIntoView({ behavior: "smooth" })
          }
        >
          Enter My World
        </motion.button>
      </section>

      {/* PROFILE PHOTO */}
      <section id="profile" className="section profile">
        <h2>Profile</h2>
        <div className="profile-photo">
          <img
            src="https://cdn.pixabay.com/photo/2021/01/04/10/41/icon-5887126_1280.png"
            alt="Yashvi Thakkar"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <h2>About Me</h2>
        <p>
          Hi! I am Yashvi Thakkar. I build web apps and small games.
          Some of my projects include:
        </p>
        <ul>
          <li>Tic Tac Toe Game</li>
          <li>Duck vs Hunter Game</li>
        </ul>
        <p>I enjoy creating interactive and functional applications.</p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <h2>Skills</h2>
        <div className="skill-badges">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Python</span>
          <span>Flask</span>
          <span>PHP</span>
          <span>MySQL</span>
          <span>Machine Learning</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <GithubRepos />
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2>Contact Me</h2>
        <p>Email: 24thakkary@rbunagpur.in</p>

        <div className="contact-icons">
          <a
            href="https://github.com/yashviuniq"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
              alt="GitHub"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/yashvi-thakkar-04387128a/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
              alt="LinkedIn"
            />
          </a>

          <a href="mailto:24thakkary@rbunagpur.in" title="Email">
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/gmail.svg"
              alt="Email"
            />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Yashvi Thakkar</p>
      </footer>

    </div>
  );
}
