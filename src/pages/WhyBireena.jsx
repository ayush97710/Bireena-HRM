const WhyBireena = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="why-bireena-overlay active" tabIndex="-1" aria-modal="true" role="dialog">
      <div className="why-bireena-overlay-bg" onClick={onClose}></div>
      <div className="why-bireena-modal">
        <button className="why-bireena-close" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="why-bireena-modal-content">
          <div className="why-bireena-left">
            <h2 className="why-bireena-heading">Why Bireena?</h2>
            <p className="why-bireena-intro">Bireena connects HR, CRM, Projects, Payroll, Finance, and Employees into one powerful platform.</p>
            <div className="why-bireena-sections">
              <div className="why-bireena-section-grid">
                <div className="why-bireena-section">
                  <div className="why-bireena-icon why-need"></div>
                  <div>
                    <h3>Why You Need Bireena</h3>
                    <p>Unify your business operations, boost productivity, and gain real-time insights with a single platform.</p>
                  </div>
                </div>
                <div className="why-bireena-section">
                  <div className="why-bireena-icon why-problems"></div>
                  <div>
                    <h3>Problems We Solve</h3>
                    <p>Eliminate data silos, manual processes, and disconnected tools. Streamline HR, CRM, and finance.</p>
                  </div>
                </div>
                <div className="why-bireena-section">
                  <div className="why-bireena-icon why-impact"></div>
                  <div>
                    <h3>Business Impact</h3>
                    <p>Accelerate growth, improve compliance, and empower teams with automation and analytics.</p>
                  </div>
                </div>
                <div className="why-bireena-section">
                  <div className="why-bireena-icon why-matrix"></div>
                  <div>
                    <h3>Value Matrix</h3>
                    <p>See measurable ROI across HR, CRM, Projects, Payroll, and more.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="why-bireena-case-row">
              <span className="case-icon it-services" title="IT Services"></span>
              <span className="case-icon service-industries" title="Service Industries"></span>
              <span className="case-icon real-estate" title="Real Estate"></span>
              <span className="case-icon architecture" title="Architecture"></span>
            </div>
          </div>
          <aside className="why-bireena-right">
            <h3 className="customer-stories-title">Customer Stories</h3>
            <div className="customer-logos-row">
              <div className="customer-logo-card"><img src="/IMAGE/FACE.png" alt="Acme IT Solutions" /></div>
              <div className="customer-logo-card"><img src="/IMAGE/EDUCA.jpg" alt="ServicePro Group" /></div>
              <div className="customer-logo-card"><img src="/IMAGE/CONSUL.jpg" alt="RealtyEdge" /></div>
              <div className="customer-logo-card"><img src="/IMAGE/RET.jpg" alt="ArchDesign Studio" /></div>
            </div>
            <div className="customer-featured-list">
              <div className="customer-featured-card">
                <div className="customer-featured-logo"><img src="/IMAGE/FACE.png" alt="Acme IT Solutions" /></div>
                <div className="customer-featured-info">
                  <strong>Acme IT Solutions</strong>
                  <span>Scaled from 20 to 200+ employees, automated payroll, and improved project delivery by 30%.</span>
                </div>
              </div>
              <div className="customer-featured-card">
                <div className="customer-featured-logo"><img src="/IMAGE/EDUCA.jpg" alt="ServicePro Group" /></div>
                <div className="customer-featured-info">
                  <strong>ServicePro Group</strong>
                  <span>Unified HR and CRM, reduced manual work by 40%, and improved client satisfaction.</span>
                </div>
              </div>
              <div className="customer-featured-card">
                <div className="customer-featured-logo"><img src="/IMAGE/CONSUL.jpg" alt="RealtyEdge" /></div>
                <div className="customer-featured-info">
                  <strong>RealtyEdge</strong>
                  <span>Centralized operations, streamlined finance, and enabled remote team collaboration.</span>
                </div>
              </div>
              <div className="customer-featured-card">
                <div className="customer-featured-logo"><img src="/IMAGE/RET.jpg" alt="ArchDesign Studio" /></div>
                <div className="customer-featured-info">
                  <strong>ArchDesign Studio</strong>
                  <span>Automated project tracking, improved compliance, and accelerated billing cycles.</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default WhyBireena;
