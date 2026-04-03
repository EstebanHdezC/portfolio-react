import React from 'react';
import './Header.css';

const Header = ({ profile }) => {
  if (!profile) return null;

  return (
    <header className="header fade-in">
      <div className="header-content container">
        <div className="header-left">
          {profile.photo && (
            <div className="profile-photo-container">
              <img src={profile.photo} alt={profile.name} className="profile-photo" />
            </div>
          )}
          <div className="header-info">
            <h1 className="header-title">{profile.name}</h1>
            <h2 className="header-subtitle gold-text">{profile.title}</h2>
            <p className="header-bio">{profile.bio}</p>
          </div>
        </div>
        <div className="header-contact">
          <a href={`mailto:${profile.email}`} className="contact-link">{profile.email}</a>
          <span className="contact-location">{profile.location}</span>
          <div className="social-links">
            {profile.social.linkedin && <a href={`https://${profile.social.linkedin}`} target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>}
            {profile.social.github && <a href={`https://${profile.social.github}`} target="_blank" rel="noreferrer" className="social-link">GitHub</a>}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
