import { useState } from 'react';
import { Link } from 'react-router-dom';

// FAQ Item Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        <span>{question}</span>
        <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
};

const Price = () => {
  const [billing, setBilling] = useState('monthly');

  return (
    <div>
      {/* Hero Banner */}
      <section className="pricing-banner">
        <div className="pricing-banner-content">
          <div className="pricing-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
              <path d="M12 18V6" />
            </svg>
          </div>
          <h1>Simple, Transparent Pricing</h1>
          <div className="divider-line"></div>
          <p>
            Choose the perfect plan for your business. No hidden fees, no surprises.<br />
            Start with a 14-day free trial, no credit card required.
          </p>
        </div>
      </section>

      {/* Pricing Container */}
      <div className="pricing-container">
        {/* Billing Toggle */}
        <div className="pricing-toggle-wrapper">
          <div className="pricing-toggle">
            <input type="radio" name="billing" id="monthly" value="monthly" checked={billing === 'monthly'} onChange={() => setBilling('monthly')} />
            <label htmlFor="monthly">Monthly</label>

            <input type="radio" name="billing" id="yearly" value="yearly" checked={billing === 'yearly'} onChange={() => setBilling('yearly')} />
            <label htmlFor="yearly">
              Yearly
              <span className="save-badge">Save 20%</span>
            </label>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="pricing-grid">
          {/* Starter Plan */}
          <div className="pricing-card">
            <div className="plan-name">Starter</div>
            <p className="plan-description">Perfect for small teams and startups getting started</p>

            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price">{billing === 'monthly' ? '2,999' : '28,800'}</span>
              <span className="period">/month</span>
            </div>
            {billing === 'yearly' && <p className="billing-note">Billed annually</p>}

            <ul className="plan-features">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Up to 25 employees</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Basic HR Management</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>CRM Features</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Email Support</span>
              </li>
            </ul>

            <button className="plan-btn">Get Started</button>
          </div>

          {/* Professional Plan */}
          <div className="pricing-card featured">
            <div className="popular-badge">Most Popular</div>
            <div className="plan-name">Professional</div>
            <p className="plan-description">Ideal for growing businesses and teams</p>

            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price">{billing === 'monthly' ? '7,999' : '76,800'}</span>
              <span className="period">/month</span>
            </div>
            {billing === 'yearly' && <p className="billing-note">Billed annually</p>}

            <ul className="plan-features">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Up to 100 employees</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Advanced HR & CRM</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Payroll Management</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Priority Support</span>
              </li>
            </ul>

            <button className="plan-btn">Get Started</button>
          </div>

          {/* Enterprise Plan */}
          <div className="pricing-card">
            <div className="plan-name">Enterprise</div>
            <p className="plan-description">Customized solutions for large organizations</p>

            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price">Custom</span>
            </div>
            <p className="billing-note">Contact us for pricing</p>

            <ul className="plan-features">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Unlimited employees</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Full Platform Access</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Custom Integrations</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>24/7 Dedicated Support</span>
              </li>
            </ul>

            <button className="plan-btn">Contact Sales</button>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="comparison-table">
          <div className="comparison-row">
            <div className="comparison-cell">Features</div>
            <div className="comparison-cell">Starter</div>
            <div className="comparison-cell">Professional</div>
            <div className="comparison-cell">Enterprise</div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Employee Management</div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Attendance & Leave</div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Payroll Management</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Performance Tracking</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">CRM System</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">API Access</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Custom Integrations</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
          <div className="comparison-row">
            <div className="comparison-cell">Dedicated Support</div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></div>
            <div className="comparison-cell"><svg className="comparison-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg></div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        
        <FAQItem 
          question="What's included in the free trial?"
          answer="The free trial includes full access to all features of your chosen plan for 14 days. No credit card required, and you can cancel anytime during the trial period."
        />
        
        <FAQItem 
          question="Can I change my plan later?"
          answer="Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll be charged the prorated difference. If you downgrade, the changes will take effect at the end of your current billing cycle."
        />
        
        <FAQItem 
          question="What happens when I exceed my employee limit?"
          answer="When you approach your employee limit, we'll notify you in advance. You can either upgrade to a higher plan or contact us to discuss custom enterprise plans."
        />
        
        <FAQItem 
          question="Can I cancel my subscription anytime?"
          answer="Yes, you can cancel your subscription at any time. Your account will remain active until the end of your current billing period, and you won't be charged again."
        />
        
        <FAQItem 
          question="Do you offer refunds?"
          answer="We offer a 30-day money-back guarantee. If you're not satisfied with our service within the first 30 days, we'll provide a full refund, no questions asked."
        />
        
        <FAQItem 
          question="Is my data secure?"
          answer="Yes, we take security very seriously. All data is encrypted in transit and at rest. We use industry-standard security protocols and undergo regular security audits to ensure your data is protected."
        />
      </div>

      {/* CTA Section */}
      <div className="pricing-cta">
        <div className="pricing-cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of businesses already using Bireena to streamline their operations and boost productivity.</p>
          <div className="cta-buttons">
            <a href="/try-free" className="cta-btn primary">Start Free Trial</a>
            <a href="/contact" className="cta-btn secondary">Contact Sales</a>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/919304942225" target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" fill="white" width="28" height="28">
          <path d="M16 0C7.164 0 0 7.164 0 16c0 2.825.745 5.479 2.038 7.789L0 32l8.395-2.193A15.934 15.934 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.333c-2.444 0-4.777-.667-6.778-1.867l-.489-.289-5.044 1.333 1.356-4.956-.311-.511A13.267 13.267 0 012.667 16c0-7.364 5.969-13.333 13.333-13.333S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.289-9.956c-.4-.2-2.356-1.156-2.722-1.289-.367-.133-.633-.2-.9.2-.267.4-1.033 1.289-1.267 1.556-.233.267-.467.3-.867.1-.4-.2-1.689-.622-3.217-1.978-1.189-1.056-1.989-2.356-2.222-2.756-.233-.4-.025-.617.178-.817.178-.178.4-.467.6-.7.2-.233.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.156-1.233-2.956-.322-.778-.656-.667-.9-.667h-.767c-.267 0-.7.1-1.067.5-.367.4-1.4 1.356-1.4 3.311s1.433 3.844 1.633 4.111c.2.267 2.822 4.311 6.844 6.044.956.411 1.7.656 2.278.844.956.3 1.822.256 2.511.156.767-.111 2.356-.956 2.689-1.878.333-.922.333-1.711.233-1.878-.1-.167-.367-.267-.767-.467z"/>
        </svg>
      </a>
    </div>
  );
};

export default Price;
