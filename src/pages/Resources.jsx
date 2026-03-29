const Resources = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="resources-overlay active" tabIndex="-1" aria-modal="true" role="dialog">
      <div className="resources-overlay-bg" onClick={onClose}></div>
      <div className="resources-modal">
        <button className="resources-close" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="resources-modal-content">
          <div className="resources-left">
            <h2 className="resources-heading">Resources & Help Center</h2>
            <div className="resources-section-list">
              <div className="resources-section-card">
                <div className="resources-section-icon">📚</div>
                <div>
                  <h3>Documentation</h3>
                  <ul>
                    <li>Getting Started Guide</li>
                    <li>Setup & Onboarding</li>
                    <li>Feature Walkthroughs</li>
                    <li>FAQs</li>
                  </ul>
                </div>
              </div>
              <div className="resources-section-card">
                <div className="resources-section-icon">🎥</div>
                <div>
                  <h3>Video Tutorials</h3>
                  <ul>
                    <li>Platform Overview</li>
                    <li>How-to Videos</li>
                    <li>Tips & Tricks</li>
                  </ul>
                </div>
              </div>
              <div className="resources-section-card">
                <div className="resources-section-icon">📝</div>
                <div>
                  <h3>Blog & Updates</h3>
                  <ul>
                    <li>Product Announcements</li>
                    <li>Best Practices</li>
                    <li>Case Studies</li>
                  </ul>
                </div>
              </div>
              <div className="resources-section-card">
                <div className="resources-section-icon">🤝</div>
                <div>
                  <h3>Support</h3>
                  <ul>
                    <li>Contact Support</li>
                    <li>Live Chat</li>
                    <li>Community Forum</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
