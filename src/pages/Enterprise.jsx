const Enterprise = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="enterprise-overlay active" tabIndex="-1" aria-modal="true" role="dialog">
      <div className="enterprise-overlay-bg" onClick={onClose}></div>
      <div className="enterprise-modal">
        <button className="enterprise-close" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="enterprise-modal-content">
          <div className="enterprise-left">
            <h2 className="enterprise-heading">We Are Ready To Serve Enterprise Clients</h2>
            <p className="enterprise-intro">Empower your enterprise to unlock the full potential of Bireena and scale your business by optimizing your processes.</p>
            <h3 className="enterprise-benefits-title">Benefits for Enterprise Clients</h3>
            <div className="enterprise-benefits-grid">
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">⚙️</div>
                <div className="enterprise-benefit-label">Customization</div>
              </div>
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">🖥️</div>
                <div className="enterprise-benefit-label">Hosted on Your Platform</div>
              </div>
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">🛡️</div>
                <div className="enterprise-benefit-label">Secure</div>
              </div>
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">🔓</div>
                <div className="enterprise-benefit-label">Unlimited Access To All Features Resources</div>
              </div>
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">🤝</div>
                <div className="enterprise-benefit-label">Prioritize Support</div>
              </div>
              <div className="enterprise-benefit-card">
                <div className="enterprise-benefit-icon">🧑‍💼</div>
                <div className="enterprise-benefit-label">In-Person Onboarding</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enterprise;
