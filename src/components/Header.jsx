import { Link } from 'react-router-dom';
import { useState } from 'react';
import WhyBireena from '../pages/WhyBireena';
import Features from '../pages/Features';
import Enterprise from '../pages/Enterprise';
import Resources from '../pages/Resources';

const Header = () => {
  const [openModal, setOpenModal] = useState(null);
  const externalLoginUrl = 'https://bireena-hrm.vercel.app/';

  return (
    <>
      <header id="mainHeader">
        <div className="header-container">
          <Link to="/" className="logo">
            <img src="/IMAGE/Bireena Logo.png" alt="Bireena Logo" className="logo-icon" />
            {/* <div className="logo-text">
              <span className="logo-name">Bireena</span>
              <span className="logo-tagline">HRM-CRM</span>
            </div> */}
          </Link>

          <nav>
            <Link to="/" id="nav-home">Home</Link>
            <a href="#" className="dropdown" onClick={(e) => { e.preventDefault(); setOpenModal('whybireena'); }}>Why Bireena</a>
            <a href="#" className="dropdown" onClick={(e) => { e.preventDefault(); setOpenModal('features'); }}>Features</a>
            <a href="#" className="dropdown" onClick={(e) => { e.preventDefault(); setOpenModal('enterprise'); }}>Enterprise</a>
            <a href="#" className="dropdown" onClick={(e) => { e.preventDefault(); setOpenModal('resources'); }}>Resources</a>
            <Link to="/price">Pricing</Link>
            <Link to="/contact" id="nav-contact">Contact</Link>
          </nav>

          <div className="header-actions">
            <Link to="/try-free" className="try-free-btn">Try Bireena for Free</Link>
            <a href={externalLoginUrl} className="login-link">Log in</a>
          </div>
        </div>
      </header>

      {/* Modal Components */}
      <WhyBireena isOpen={openModal === 'whybireena'} onClose={() => setOpenModal(null)} />
      <Features isOpen={openModal === 'features'} onClose={() => setOpenModal(null)} />
      <Enterprise isOpen={openModal === 'enterprise'} onClose={() => setOpenModal(null)} />
      <Resources isOpen={openModal === 'resources'} onClose={() => setOpenModal(null)} />
    </>
  );
};

export default Header;
