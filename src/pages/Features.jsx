const Features = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="features-overlay active" tabIndex="-1" aria-modal="true" role="dialog">
      <div className="features-overlay-bg" onClick={onClose}></div>
      <div className="features-modal">
        <button className="features-close" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="features-modal-content">
          <div className="features-left">
            <h2 className="features-heading">All-in-One Features</h2>
            <div className="features-section-list">
              <div className="features-section-grid">
                <div className="features-section-card">
                  <div className="features-section-icon">🔑</div>
                  <div>
                    <h3>User & Auth</h3>
                    <ul>
                      <li>3 Login System: Owner, HR, Employee</li>
                      <li>JWT based secure login</li>
                      <li>Role-based access control</li>
                      <li>Protected routes (unauthorized user block)</li>
                      <li>Token expiry & auto logout</li>
                      <li>Password encryption (bcrypt)</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">👑</div>
                  <div>
                    <h3>Owner (Super Admin)</h3>
                    <ul>
                      <li>Complete system control</li>
                      <li>HR/Employee create, update, deactivate</li>
                      <li>HR & Employee overview dashboard</li>
                      <li>Today Attendance full visibility</li>
                      <li>Leave approve/reject (final authority)</li>
                      <li>Salary & payroll overview</li>
                      <li>Reports access (all modules)</li>
                      <li>Graphs & analytics (monthly/yearly)</li>
                      <li>Department & role wise summary</li>
                      <li>System-level settings control</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">👔</div>
                  <div>
                    <h3>HR</h3>
                    <ul>
                      <li>Employee management</li>
                      <li>Attendance manage & correct</li>
                      <li>Leave approve/reject</li>
                      <li>Salary preparation</li>
                      <li>Employee reports view</li>
                      <li>Limited dashboard access</li>
                      <li>HR profile with photo upload</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">👨‍👩‍👧</div>
                  <div>
                    <h3>Employee</h3>
                    <ul>
                      <li>Self profile view</li>
                      <li>Attendance view</li>
                      <li>Leave apply & history</li>
                      <li>Salary slip view/download</li>
                      <li>Personal dashboard</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">📊</div>
                  <div>
                    <h3>Dashboard</h3>
                    <ul>
                      <li>Total Employees/HR (active/inactive)</li>
                      <li>Today Attendance (present/absent/late/leave)</li>
                      <li>Pending Leave Requests</li>
                      <li>Salary summary (paid/pending)</li>
                      <li>New joinings/exit summary</li>
                      <li>Department/role wise count</li>
                      <li>Charts (attendance, salary, growth)</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">⏱️</div>
                  <div>
                    <h3>Attendance Management</h3>
                    <ul>
                      <li>Daily attendance record</li>
                      <li>Today attendance card</li>
                      <li>Late/half-day tracking</li>
                      <li>Attendance correction request</li>
                      <li>Monthly/employee wise report</li>
                      <li>Export attendance (Excel/PDF)</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">📝</div>
                  <div>
                    <h3>Leave Management</h3>
                    <ul>
                      <li>Leave apply system</li>
                      <li>Multiple leave types</li>
                      <li>Leave balance tracking</li>
                      <li>Leave approval workflow</li>
                      <li>Leave history & status</li>
                      <li>Owner override control</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">💰</div>
                  <div>
                    <h3>Payroll & Salary</h3>
                    <ul>
                      <li>Salary structure setup</li>
                      <li>Attendance based salary</li>
                      <li>Monthly payroll generation</li>
                      <li>Deductions & allowances</li>
                      <li>Salary status (paid/pending)</li>
                      <li>Salary slip PDF</li>
                      <li>Payroll reports</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">📂</div>
                  <div>
                    <h3>Reports & Export</h3>
                    <ul>
                      <li>Employee/Attendance/Leave/Salary reports</li>
                      <li>Excel export</li>
                      <li>PDF export</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">🖼️</div>
                  <div>
                    <h3>File & Profile</h3>
                    <ul>
                      <li>HR/Employee photo upload</li>
                      <li>Secure file handling (multer)</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">⚙️</div>
                  <div>
                    <h3>System & UI</h3>
                    <ul>
                      <li>React + Vite fast UI</li>
                      <li>Tailwind responsive design</li>
                      <li>Smooth navigation (no refresh bug)</li>
                      <li>Toast notifications</li>
                      <li>Clean reusable components</li>
                      <li>Scalable structure</li>
                      <li>Future-ready modules support</li>
                    </ul>
                  </div>
                </div>
                <div className="features-section-card">
                  <div className="features-section-icon">🔐</div>
                  <div>
                    <h3>Security</h3>
                    <ul>
                      <li>Secure APIs</li>
                      <li>Role middleware protection</li>
                      <li>Unauthorized access block</li>
                      <li>Centralized auth middleware</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
