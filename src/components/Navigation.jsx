import { motion } from 'framer-motion'
import './Navigation.css'

function Navigation({ sections, currentSection, onSectionChange }) {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>College Admissions Analysis</h1>
          <p className="nav-subtitle">Unlocking Opportunity: How Income, Scores, and Location Shape Access</p>
        </div>
        <div className="nav-links">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`nav-link ${currentSection === section.id ? 'active' : ''}`}
              onClick={() => onSectionChange(section.id)}
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation

