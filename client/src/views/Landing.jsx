import React from 'react';
import { Brain, Package, FileText, Users, ArrowRight, Hexagon, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import './Landing.css';

const Landing = ({ onNavigateLogin }) => {
  return (
    <div className="landing-container">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="brand">
          <Hexagon size={28} color="#3b82f6" />
          <span className="brand-text">Gen AI Inventory Assistant</span>
        </div>
        <button className="btn-nav-login" onClick={onNavigateLogin}>
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            The Future of <span className="highlight">Inventory Management</span> is Here.
          </h1>
          <p className="hero-subtitle">
            Leverage the power of Google Gemini AI to track, manage, and optimize your entire supply chain in real-time.
          </p>
          <div className="hero-cta">
            <button className="btn-primary btn-large" onClick={onNavigateLogin}>
              Get Started Now <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glass-card mockup-card">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="mockup-body">
              <div className="mockup-message user">Which products are low in stock?</div>
              <div className="mockup-message ai">
                <Brain size={16} /> 
                <span>Recommendation: Reorder 'Wireless Mouse'. Current stock is 5 (minimum is 20).</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="metrics-section">
        <div className="metrics-container">
          <div className="metric-item">
            <h3 className="metric-value">1,000+</h3>
            <p className="metric-label">SKUs Managed</p>
          </div>
          <div className="metric-item">
            <h3 className="metric-value">45%</h3>
            <p className="metric-label">Fewer Stockouts</p>
          </div>
          <div className="metric-item">
            <h3 className="metric-value">20+</h3>
            <p className="metric-label">Hours Saved / Week</p>
          </div>
          <div className="metric-item">
            <h3 className="metric-value">100%</h3>
            <p className="metric-label">Data Visibility</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Everything you need, supercharged by AI.</h2>
          <p>A complete suite of tools to manage your business efficiently.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon bg-blue">
              <Brain size={24} />
            </div>
            <h3>Smart AI Copilot</h3>
            <p>Chat with your inventory data. Ask questions about stock levels, delayed orders, and get intelligent reorder recommendations instantly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-green">
              <Package size={24} />
            </div>
            <h3>Real-time Inventory</h3>
            <p>Keep track of all your products across multiple warehouses. Get low-stock alerts before you run out.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-purple">
              <FileText size={24} />
            </div>
            <h3>Order Tracking</h3>
            <p>Monitor your supply chain from purchase to delivery. Easily identify bottlenecks and delayed shipments.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon bg-orange">
              <Users size={24} />
            </div>
            <h3>Supplier Management</h3>
            <p>Maintain detailed profiles for all your suppliers and seamlessly link them to specific products and active orders.</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-content">
          <div className="benefits-text">
            <h2>Why Choose Gen AI?</h2>
            <p>Traditional inventory management relies on static dashboards and confusing spreadsheets. We bring your data to life with conversational AI.</p>
            <ul className="benefits-list">
              <li><CheckCircle2 color="#10b981" size={20} /> Stop guessing when to reorder products.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> Access crucial data on-the-fly without running reports.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> Prevent supply chain bottlenecks proactively.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> Secure, Role-Based Access Control for your team.</li>
            </ul>
          </div>
          <div className="benefits-visual">
             <div className="glow-circle"></div>
             <ShieldCheck size={120} color="#a855f7" className="benefits-icon" />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works-section">
        <div className="section-header">
          <h2>How it works</h2>
        </div>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <h4>Connect Your Data</h4>
            <p>Import your products, inventory counts, and suppliers into our secure database.</p>
          </div>
          <div className="step-divider"></div>
          <div className="step-item">
            <div className="step-number">2</div>
            <h4>Ask Gemini AI</h4>
            <p>Use natural language to query your data. "What should I reorder this week?"</p>
          </div>
          <div className="step-divider"></div>
          <div className="step-item">
            <div className="step-number">3</div>
            <h4>Take Action</h4>
            <p>Make data-driven decisions faster and streamline your entire supply chain.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Is my data secure?</h4>
            <p>Yes. All communication is encrypted and we employ strict Role-Based Access Controls.</p>
          </div>
          <div className="faq-item">
            <h4>Do I need a Google Gemini API Key?</h4>
            <p>Yes, to enable the AI features you will need to provide your own Gemini API key in the environment settings.</p>
          </div>
          <div className="faq-item">
            <h4>Can I manage multiple warehouses?</h4>
            <p>Absolutely. You can track inventory levels across an unlimited number of locations.</p>
          </div>
          <div className="faq-item">
            <h4>Can my staff use this?</h4>
            <p>Yes, you can create "Staff" accounts that have limited permissions compared to "Admin" accounts.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="brand footer-brand">
            <Hexagon size={24} color="#3b82f6" />
            <span className="brand-text">Gen AI Inventory Assistant</span>
          </div>
          <p className="copyright">© 2026 Gen AI Inventory Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
