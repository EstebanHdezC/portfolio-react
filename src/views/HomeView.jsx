import React from 'react';
import Header from '../components/Header';
import { useCVData } from '../controllers/useCVData';
import './HomeView.css';

const HomeView = () => {
  const { data, loading, error } = useCVData();

  if (loading) return <div className="loader fade-in">Cargando portafolio...</div>;
  if (error) return <div className="error fade-in">Error al cargar datos.</div>;

  return (
    <div className="home-view">
      <Header profile={data.profile} />
      
      <main className="main-content container fade-in">
        <section className="cv-section">
          <h3 className="section-title">Projects</h3>
          <div className="timeline">
            {data.projects && data.projects.map(proj => (
              <div key={proj.id} className="timeline-item">
                <div className="timeline-period gold-text">{proj.period}</div>
                <div className="timeline-content">
                  <h4 className="item-title">{proj.title}</h4>
                  <p className="item-subtitle">{proj.role}</p>
                  <p className="item-desc">{proj.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h3 className="section-title">Experience</h3>
          <div className="timeline">
            {data.experience.map(exp => (
              <div key={exp.id} className="timeline-item">
                <div className="timeline-period gold-text">{exp.period}</div>
                <div className="timeline-content">
                  <h4 className="item-title">{exp.role}</h4>
                  <p className="item-subtitle">{exp.company}</p>
                  <p className="item-desc">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h3 className="section-title">Education</h3>
          <div className="timeline">
            {data.education.map(edu => (
              <div key={edu.id} className="timeline-item">
                <div className="timeline-period gold-text">{edu.period}</div>
                <div className="timeline-content">
                  <h4 className="item-title">{edu.degree}</h4>
                  <p className="item-subtitle">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h3 className="section-title">Technical Skills & Languages</h3>
          <div className="skills-grid">
            {Object.entries(data.skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h5 className="skill-category-title gold-text">{category}</h5>
                <p className="skill-category-items">{items}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {data.profile.name}. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default HomeView;
