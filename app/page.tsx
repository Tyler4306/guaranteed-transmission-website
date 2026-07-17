const services = [
  ["Diagnostics", "Think you may have a transmission issue or want a second opinion? Our experienced team can accurately diagnose the problem and explain your options."],
  ["Transmission Repair", "Accurate repairs and complete rebuilds for automatic and manual transmissions."],
  ["Clutch & CV Axles", "Clutch, CV axle, differential and driveline service for a smoother ride."],
  ["Fluid Exchange", "Preventive transmission fluid service to protect performance and extend component life."],
  ["4x4 & Diesel", "Specialized repair for hard-working trucks, 4x4 systems and diesel vehicles."],
  ["Fleet Service", "Dependable drivetrain care that helps keep San Antonio businesses moving."],
];

export default function Home() {
  return (
    <main>
      <div className="utility-bar">
        <span>1307 Austin Highway, San Antonio, TX 78209</span>
        <span>Mon–Fri · 8:00 AM–5:00 PM</span>
      </div>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Guaranteed Transmission home">
          <img src="/gts-logo-new.png" alt="Guaranteed Transmission" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#products">Products</a>
          <a href="#financing">Financing</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="social-links header-socials" aria-label="Follow Guaranteed Transmission">
          <a className="social facebook" href="https://www.facebook.com/gtstransmission" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
          <a className="social yelp" href="https://www.yelp.com/biz/guaranteed-transmission-san-antonio" target="_blank" rel="noopener noreferrer" aria-label="Yelp">Yelp</a>
          <a className="social google" href="https://www.google.com/maps/place/Guaranteed+Transmission/@29.4902551,-98.444486,17z" target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile">G</a>
        </div>
        <a className="call-button" href="tel:+12109531100">Call (210) 953-1100</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-panel">
            <div className="hero-title">
              <p className="eyebrow">San Antonio transmission specialists</p>
              <h1>Built to get you<br /><em>back on the road.</em></h1>
            </div>
            <div className="hero-details">
              <div className="hero-actions">
                <a className="primary" href="tel:+12109531100">Get a free estimate <span>→</span></a>
                <a className="secondary" href="https://www.google.com/maps/dir/?api=1&destination=1307+Austin+Highway+San+Antonio+TX+78209">Get directions</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Why choose Guaranteed Transmission">
        <div><strong>40+</strong><span>Years serving San Antonio</span></div>
        <div><strong>Free</strong><span>Repair estimates</span></div>
        <div><strong>Local</strong><span>Experienced technicians</span></div>
        <div><strong>Nationwide</strong><span>Warranty options</span></div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div><p className="eyebrow dark">What we do</p><h2>Transmission service,<br />start to finish.</h2></div>
          <p>More than half of the repairs we complete cost $1,200 or less.</p>
        </div>
        <div className="service-grid">
          {services.map(([title, description]) => (
            <article className="service-card" key={title}>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="guidance section" id="help">
        <div className="guidance-intro">
          <p className="eyebrow">Not sure what to do next?</p>
          <h2>Start with a call.<br />We’ll help from there.</h2>
          <p>If your car is making a new noise, driving differently, or leaving you unsure what to do, call us. Tyler, our manager, will listen to what’s happening and help you find the right next step.</p>
          <a className="primary" href="tel:+12109531100">Talk with Tyler <span>→</span></a>
        </div>
        <div className="guidance-options">
          <article>
            <h3>Questions about your car?</h3>
            <p>You don’t need to know exactly what is wrong before calling. Tell us what you’re noticing and we’ll point you in the right direction.</p>
          </article>
          <article>
            <h3>Need help with towing?</h3>
            <p>If your vehicle cannot be driven safely, we can help arrange towing to our shop. Call us and we’ll help coordinate the next step.</p>
          </article>
          <article>
            <h3>Rebuilt transmission warranty</h3>
            <p>Coverage starts at 24 months or 24,000 miles, with options available up to 3 years or 100,000 miles.</p>
          </article>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-lead"><p className="eyebrow dark">Ready when you are</p><h2>Let’s get you moving again.</h2><p>Call for a free estimate or stop by our Austin Highway shop during business hours.</p></div>
        <div className="contact-card">
          <div><small>Call</small><a href="tel:+12109531100">(210) 953-1100</a></div>
          <div><small>Visit</small><a href="https://www.google.com/maps/dir/?api=1&destination=1307+Austin+Highway+San+Antonio+TX+78209">1307 Austin Highway<br />San Antonio, TX 78209</a></div>
          <div><small>Hours</small><p>Monday to Friday<br />8:00 AM to 5:00 PM<br /><span>Closed Saturday & Sunday</span></p></div>
        </div>
      </section>

      <section className="products section" id="products">
        <div className="product-intro">
          <p className="eyebrow dark">Products & protection</p>
          <h2>Quality products.<br />Added peace of mind.</h2>
          <p>We use trusted transmission products and offer warranty coverage through respected industry partners.</p>
        </div>
        <div className="product-options">
          <article className="product-card">
            <img src="/valvoline.svg" alt="Valvoline" />
            <div><h3>Valvoline Products</h3><p>Professional-grade fluids and transmission products selected for dependable performance and protection.</p></div>
          </article>
          <a className="product-card" href="http://www.atra.com" target="_blank" rel="noreferrer">
            <img src="https://assets-002.noviams.com/novi-file-uploads/atra/logos/web_member.gif" alt="ATRA Member" width="150" height="116" />
            <div><h3>Golden Rule Warranty</h3><p>Nationwide warranty support through the Automatic Transmission Rebuilders Association.</p><span>Learn more at ATRA →</span></div>
          </a>
        </div>
      </section>

      <section className="financing section" id="financing">
        <div className="financing-copy">
          <p className="eyebrow">Financing options</p>
          <h2>Get the repair you need today.</h2>
          <p>Flexible financing may be available through Snap Finance. Apply online to review your options.</p>
          <a className="primary" href="https://snapf.in/SuGWGHm" target="_blank" rel="noopener noreferrer">Apply with Snap Finance →</a>
        </div>
        <a className="snap-banner" href="https://snapf.in/SuGWGHm" target="_blank" rel="noopener noreferrer">
          <img src="https://merchant-banners-s3.snapfinance.com/Loans/EN/A250x250.jpeg" alt="Snap Finance, apply here" />
        </a>
      </section>

      <footer>
        <div className="footer-main">
          <img src="/gts-logo-new.png" alt="Guaranteed Transmission" />
          <p>Serving Greater San Antonio for over 40 years.<br /><a href="tel:+12109531100">(210) 953-1100</a> · 1307 Austin Highway</p>
        </div>
        <div className="footer-legal">
          <div className="payment-methods" aria-label="Accepted payment methods">
            <span className="visa">VISA</span><span className="mastercard">Mastercard</span><span className="discover">DISCOVER</span><span className="amex">AMERICAN<br />EXPRESS</span><span className="cash">$</span>
          </div>
          <p>Content, including images, displayed on this website is protected by copyright laws. Downloading, republication, retransmission or reproduction of content on this website is strictly prohibited. <a href="https://www.thryv.com/client-terms-of-use/" target="_blank" rel="noopener noreferrer">Terms of Use</a> | <a href="https://www.thryv.com/client-privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a></p>
          <small>© 2026 Guaranteed Transmission</small>
        </div>
      </footer>
    </main>
  );
}
