import { useState } from 'react';

const TryFree = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    website: '',
    companySize: '',
    hearAbout: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your free trial request has been submitted.');
    setFormData({ firstName: '', lastName: '', email: '', phone: '', website: '', companySize: '', hearAbout: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="trial-page-body">
      <div className="trial-container">
        <div className="trial-form">
          <h2>Please fill below details to start your 7 days trial.</h2>
          <p>You are just two steps away from improving effectiveness of your business.</p>
          
          <form id="trial-form" onSubmit={handleSubmit}>
            <label htmlFor="firstName">First Name*</label>
            <input 
              type="text" 
              id="firstName" 
              name="firstName" 
              value={formData.firstName}
              onChange={handleChange}
              required 
            />
            
            <label htmlFor="lastName">Last Name*</label>
            <input 
              type="text" 
              id="lastName" 
              name="lastName" 
              value={formData.lastName}
              onChange={handleChange}
              required 
            />
            
            <label htmlFor="email">Email*</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            
            <label htmlFor="phone">Phone*</label>
            <input 
              type="text" 
              id="phone" 
              name="phone" 
              value={formData.phone}
              onChange={handleChange}
              required 
            />
            
            <label htmlFor="website">Website</label>
            <input 
              type="text" 
              id="website" 
              name="website" 
              value={formData.website}
              onChange={handleChange}
            />
            
            <label htmlFor="companySize">Company Size*</label>
            <select 
              id="companySize" 
              name="companySize" 
              value={formData.companySize}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Less than 5">Less than 5</option>
              <option value="5-20">5-20</option>
              <option value="21-50">21-50</option>
              <option value="51+">51+</option>
            </select>
            
            <label htmlFor="hearAbout">How did you hear about us?*</label>
            <select 
              id="hearAbout" 
              name="hearAbout" 
              value={formData.hearAbout}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Google">Google</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="Friend">Friend</option>
              <option value="Other">Other</option>
            </select>
            
            <button type="submit">Start Free Trial</button>
          </form>
        </div>
        
        <div className="trial-graphic">
          <img src="/IMAGE/IMG3.png" alt="Bireena HRM Features Graphic" />
        </div>
      </div>
    </div>
  );
};

export default TryFree;
