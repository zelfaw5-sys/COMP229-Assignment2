import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './style.css';

// Public assets use Vite's base URL so the same links work in a repository subdirectory.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const navigation = [
  ['/', 'Home'], ['/about', 'About Me'], ['/projects', 'Projects'],
  ['/education', 'Education'], ['/services', 'Services'], ['/contact', 'Contact Me']
];

const projects = [
  {
    title: 'Library Management',
    image: 'projects/library.png',
    alt: 'Illustrated workflow for tracking available and borrowed books',
    summary: 'A Java coursework exercise for tracking books and their borrowing status.',
    role: 'Designed the book model and used an enum to represent each book’s status.',
    outcome: 'The model gives each book a consistent borrowing status that other code can check.'
  },
  {
    title: 'Payroll System',
    image: 'projects/payroll.png',
    alt: 'Illustrated flow from employee type to payroll calculation',
    summary: 'A Java coursework exercise for calculating pay across different employee types.',
    role: 'Organised the employee classes and implemented pay calculation using polymorphism.',
    outcome: 'Different employee types can calculate their own pay through a shared method.'
  },
  {
    title: 'Express Portfolio',
    image: 'projects/express.png',
    alt: 'Screenshot of the Express portfolio home page',
    summary: 'A personal portfolio built with Express and server-rendered templates.',
    role: 'Worked on the page routes, templates and shared navigation.',
    outcome: 'The resulting site presents my profile, projects and contact details across multiple pages.'
  }
];

function App() {
  return (
    <>
      <header>
        <div className="header-content">
          <Link className="logo" to="/" aria-label="Zheng Yueqi home">ZY</Link>
          <span className="site-title">Zheng Yueqi</span>
          <nav aria-label="Main navigation">
            {navigation.map(([path, label]) => (
              <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<p>Page unavailable. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
      <footer>© {new Date().getFullYear()} Zheng Yueqi</footer>
    </>
  );
}

function Home() {
  const { state } = useLocation();
  return (
    <section>
      {state?.submitted && (
        <p className="notice" role="status">
          Thank you, {state.firstName}. Your message was saved in this browser session.
        </p>
      )}
      <h1>Welcome to My Portfolio</h1>
      <p>I’m Zheng Yueqi, a software engineering student interested in Java, web development and databases.</p>
      <p>My goal is to build practical applications that make everyday tasks easier. I use course projects to practise designing clear data models and building interfaces people can use.</p>
      <div className="actions">
        <Link className="button" to="/about">About Me</Link>
        <Link className="button secondary" to="/projects">View Projects</Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section>
      <h1>About Me</h1>
      <div className="about-layout">
        <img className="profile-photo" src={asset('photo.png')} alt="ZY portfolio monogram" />
        <div>
          <h2>Zheng Yueqi (郑岳奇)</h2>
          <p>I study Software Engineering Technician at Suzhou Centennial College. I’m especially interested in Java back-end development and how databases support web applications.</p>
          <p>My coursework includes Java object-oriented programming, SQL and full-stack web development.</p>
          <a className="button" href={asset('resume.pdf')} download>Download Résumé (PDF)</a>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section>
      <h1>My Projects</h1>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project" key={project.title}>
            <img className="project-image" src={asset(project.image)} alt={project.alt} />
            <div>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <p><strong>My role:</strong> {project.role}</p>
              <p><strong>Outcome:</strong> {project.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section>
      <h1>Education</h1>
      <h2>Suzhou Centennial College</h2>
      <p><strong>Program:</strong> Software Engineering Technician</p>
      <p><strong>Dates:</strong> 2024–present, expected completion in September 2027</p>
      <p><strong>Qualification:</strong> Diploma in progress</p>
      <p><strong>Relevant coursework:</strong> Java Programming, Advanced Database Concepts, Web Application Development, Linux and Object-Oriented Software Engineering.</p>
    </section>
  );
}

function Services() {
  return (
    <section>
      <h1>Services</h1>
      <ul>
        <li><strong>Java programming:</strong> Build small object-oriented applications for coursework and prototypes.</li>
        <li><strong>Web development:</strong> Build responsive pages and simple React forms with client-side routing.</li>
        <li><strong>Database support:</strong> Design small relational schemas and write SQL queries for reporting and CRUD operations.</li>
      </ul>
    </section>
  );
}

function Contact() {
  const navigate = useNavigate();
  const [saveError, setSaveError] = React.useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const contactDetails = Object.fromEntries(new FormData(event.currentTarget));
    // Keep demo messages in this tab's session. Redirect only after a successful save.
    try {
      sessionStorage.setItem('portfolioContact', JSON.stringify(contactDetails));
    } catch {
      setSaveError(true);
      return;
    }

    navigate('/', { state: { submitted: true, firstName: contactDetails.firstName } });
  }

  return (
    <section>
      <h1>Contact Me</h1>
      <address className="contact-info">
        <strong>GitHub:</strong> <a href="https://github.com/zelfaw5-sys">zelfaw5-sys</a>
      </address>
      <h2>Send a Message</h2>
      <p className="note">This course demo saves your message in this tab for the current session.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-fields">
          <label>First Name<input name="firstName" autoComplete="given-name" required /></label>
          <label>Last Name<input name="lastName" autoComplete="family-name" required /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Contact Number<input type="tel" name="phone" autoComplete="tel" required /></label>
        </div>
        <label>Message<textarea name="message" rows="3" required /></label>
        {saveError && <p role="alert">The browser could not save your message. Please try again.</p>}
        <button className="button" type="submit">Submit</button>
      </form>
    </section>
  );
}

// Hash routing lets each page open directly on static hosts without rewrite rules.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter><App /></HashRouter>
  </React.StrictMode>
);
