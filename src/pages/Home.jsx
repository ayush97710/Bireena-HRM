const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>

        <div className="hero-content">
          <div className="hero-inner">
            <div className="hero-left">
              <img
                src="/IMAGE/IMG3.png"
                alt="Feature image"
                style={{
                  width: '100%',
                  maxWidth: '350px',
                  marginBottom: '24px',
                  borderRadius: '10px',
                  marginTop: '25px',
                  marginLeft: '-10px'
                }}
              />
              <p className="hero-subtitle">
                Manage employees, clients, tasks, payroll, and business operations
                from one powerful dashboard.
              </p>
              <h1 className="hero-title"></h1>
              <ul className="hero-list">
                <li>Do you want faster growth with less effort?</li>
                <li>Is your team collaboration smooth and effective?</li>
                <li>Are you tracking finances and resources in one place?</li>
                <li>Do you struggle to get real‑time insights?</li>
                <li>Struggling to manage customers and sales?</li>
              </ul>
            </div>
            <div className="hero-visual">
              <div className="hero-card">
                <img
                  src="/IMAGE/image.png"
                  alt="Dashboard preview"
                  className="hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="solutions-section">
        <div className="solutions-container">
          <h2 className="solutions-heading">
            Simplify Workforce & Customer Management with One Unified HRM-CRM Platform
          </h2>
          <div className="solutions-dots" aria-hidden="true">
            {[...Array(9)].map((_, i) => (
              <span key={i} className={`dot dot-${i + 1}`}></span>
            ))}
          </div>

          <div className="solutions-grid">
            {/* Small & Medium Businesses */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/SMAL.jpg" alt="Small & Medium Businesses" className="solution-image" />
              </div>
              <h3 className="solution-title">Small & Medium Businesses (SMBs)</h3>
              <p className="solution-description">
                Perfect for growing businesses that need efficient HR management
                and customer relationship tools to scale operations.
              </p>
            </div>

            {/* Enterprises & Corporates */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/ENT.jpg" alt="Enterprises & Corporates" className="solution-image" />
              </div>
              <h3 className="solution-title">Enterprises & Corporates</h3>
              <p className="solution-description">
                Enterprise-grade solutions with advanced features for large
                organizations managing complex HR and CRM operations.
              </p>
            </div>

            {/* Startups & Agencies */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/START.jpg" alt="Startups & Agencies" className="solution-image" />
              </div>
              <h3 className="solution-title">Startups & Agencies</h3>
              <p className="solution-description">
                Agile solutions for dynamic startups and agencies to manage teams,
                clients, and projects seamlessly.
              </p>
            </div>

            {/* Educational & Healthcare */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/EDUCA.jpg" alt="Educational & Healthcare Institutions" className="solution-image" />
              </div>
              <h3 className="solution-title">Educational & Healthcare Institutions</h3>
              <p className="solution-description">
                Specialized features designed for educational and healthcare
                sectors to manage staff, students/patients, and operations.
              </p>
            </div>

            {/* Retail & E-Commerce */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/RET.jpg" alt="Retail & E-Commerce" className="solution-image" />
              </div>
              <h3 className="solution-title">Retail & E-Commerce</h3>
              <p className="solution-description">
                Complete solutions for retail and e-commerce businesses to manage
                inventory, customers, and sales operations efficiently.
              </p>
            </div>

            {/* Consulting & Professional Services */}
            <div className="solution-card">
              <div className="solution-image-wrapper">
                <img src="/IMAGE/CONSUL.jpg" alt="Consulting & Professional Services" className="solution-image" />
              </div>
              <h3 className="solution-title">Consulting & Professional Services</h3>
              <p className="solution-description">
                Tailored solutions for consulting firms and professional service
                providers to manage clients, projects, and resources seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HR Tool Section */}
      <section className="hr-tool-section">
        <div className="hr-tool-dots" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <span key={i} className={`hr-dot hr-dot-${i + 1}`}></span>
          ))}
        </div>
        <div className="hr-tool-container">
          <div className="hr-tool-content">
            <div className="hr-tool-left">
              <h2 className="hr-tool-heading">HR Tool</h2>
              <p className="hr-tool-text">
                Streamline your human resources management with our comprehensive
                HR Tool. Manage employee records, track performance, handle
                recruitment, and streamline HR processes all in one unified
                platform. Empower your HR team to focus on strategic initiatives
                while automating routine tasks.
              </p>
            </div>
            <div className="hr-tool-right">
              <div className="hr-tool-image-wrapper">
                <img src="/IMAGE/hr dash.jpeg" alt="HR Tool Dashboard" className="hr-tool-image" />
                <img src="/IMAGE/hr.png" alt="HR Tool Overlay" className="hr-tool-overlay-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finance Management Section */}
      <section className="finance-section">
        <div className="finance-dots" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <span key={i} className={`finance-dot finance-dot-${i + 1}`}></span>
          ))}
        </div>
        <div className="finance-container">
          <div className="finance-content">
            <div className="finance-right">
              <div className="finance-image-wrapper">
                <img src="/IMAGE/finance.png" alt="Finance Management" className="finance-image" />
              </div>
            </div>
            <div className="finance-left">
              <h2 className="finance-heading">Finance Management</h2>
              <p className="finance-text">
                Take complete control of your financial operations with our
                advanced Finance Management system. Track expenses, manage
                budgets, generate detailed reports, and maintain complete
                financial transparency. Make informed decisions with real-time
                financial insights and analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Employee Management Section */}
      <section className="employee-section">
        <div className="employee-dots" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <span key={i} className={`employee-dot employee-dot-${i + 1}`}></span>
          ))}
        </div>
        <div className="employee-container">
          <div className="employee-content">
            <div className="employee-left">
              <h2 className="employee-heading">Employee Management</h2>
              <p className="employee-text">
                Efficiently manage your entire workforce with our comprehensive
                Employee Management system. Track attendance, monitor performance,
                manage leaves, and streamline employee records. Empower your team
                with self-service portals and maintain complete visibility over
                your workforce operations.
              </p>
            </div>
            <div className="employee-right">
              <div className="employee-image-wrapper">
                <img src="/IMAGE/emp over.jpeg" alt="Employee Management Dashboard" className="employee-image" />
                <img src="/IMAGE/emp.png" alt="Employee Management Overlay" className="employee-overlay-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salary Management Section */}
      <section className="salary-section">
        <div className="salary-dots" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <span key={i} className={`salary-dot salary-dot-${i + 1}`}></span>
          ))}
        </div>
        <div className="salary-container">
          <div className="salary-content">
            <div className="salary-right">
              <div className="salary-image-wrapper">
                <img src="/IMAGE/salary.png" alt="Salary Management" className="salary-image" />
              </div>
            </div>
            <div className="salary-left">
              <h2 className="salary-heading">Salary Management</h2>
              <p className="salary-text">
                Simplify payroll processing with our comprehensive Salary
                Management system. Automate salary calculations, manage
                deductions, generate payslips, and ensure compliance with tax
                regulations. Process payroll efficiently and maintain accurate
                salary records for your entire workforce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Management Section */}
      <section className="business-section">
        <div className="business-dots" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <span key={i} className={`business-dot business-dot-${i + 1}`}></span>
          ))}
        </div>
        <div className="business-container">
          <div className="business-content">
            <div className="business-left">
              <h2 className="business-heading">Business Management</h2>
              <p className="business-text">
                Drive organizational excellence with our comprehensive business
                management tools. Monitor key metrics, optimize workflows, and
                accelerate growth with data-driven insights and real-time
                reporting.
              </p>
            </div>
            <div className="business-right">
              <div className="business-image-wrapper">
                <img src="/IMAGE/img5.jpeg" alt="Business Background" className="business-bg-image" />
                <img src="/IMAGE/business.png" alt="Business Overlay" className="business-overlay-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919304942225"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" fill="white" width="28" height="28">
          <path d="M16 0C7.164 0 0 7.164 0 16c0 2.825.745 5.479 2.038 7.789L0 32l8.395-2.193A15.934 15.934 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.333c-2.444 0-4.777-.667-6.778-1.867l-.489-.289-5.044 1.333 1.356-4.956-.311-.511A13.267 13.267 0 012.667 16c0-7.364 5.969-13.333 13.333-13.333S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.289-9.956c-.4-.2-2.356-1.156-2.722-1.289-.367-.133-.633-.2-.9.2-.267.4-1.033 1.289-1.267 1.556-.233.267-.467.3-.867.1-.4-.2-1.689-.622-3.217-1.978-1.189-1.056-1.989-2.356-2.222-2.756-.233-.4-.025-.617.178-.817.178-.178.4-.467.6-.7.2-.233.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.156-1.233-2.956-.322-.778-.656-.667-.9-.667h-.767c-.267 0-.7.1-1.067.5-.367.4-1.4 1.356-1.4 3.311s1.433 3.844 1.633 4.111c.2.267 2.822 4.311 6.844 6.044.956.411 1.7.656 2.278.844.956.3 1.822.256 2.511.156.767-.111 2.356-.956 2.689-1.878.333-.922.333-1.711.233-1.878-.1-.167-.367-.267-.767-.467z" />
        </svg>
      </a>
    </div>
  );
};

export default Home;
