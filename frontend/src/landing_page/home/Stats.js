import React from 'react';

function Stats() {
  return ( 
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* Left text column */}
        <div className="col-12 col-md-6 mt-4">
          <h2 className="mt-4">Trust with confidence</h2>
          
          <h4 className="mt-5 mb-1">Customer-first always</h4>
          <p className="mt-3 mb-3 text-muted">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, 
            making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
          </p>

          <h4 className="mt-5 mb-1">No spam or gimmicks</h4>
          <p className="mt-3 mb-3 text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use 
            at your pace, the way you like. Our philosophies.
          </p>

          <h4 className="mt-5 mb-1">The Zerodha universe</h4>
          <p className="mt-3 mb-3 text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored 
            services specific to your needs.
          </p>

          <h4 className="mt-5 mb-1">Do better with money</h4>
          <p className="mt-3 mb-3 text-muted">
            With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively 
            help you do better with your money
          </p>
        </div>

        {/* Right image column */}
        <div className="col-12 col-md-6 mt-4">
          <img 
            src="media-photos/ecosystem.png" 
            alt="Zerodha Ecosystem" 
            className="img-fluid"
          />

          {/* Links */}
          <div className="row mt-4">
            <div className="col-12 col-md-6 mb-3 mb-md-0">
              <a href="#" className="d-block text-decoration-none px-3">
                Explore our products ⟶
              </a>
            </div>
            <div className="col-12 col-md-6">
              <a href="#" className="d-block text-decoration-none px-3">
                Try Kite demo ⟶
              </a>
            </div>
          </div>
        </div>

      </div>
      <div className='row mt-5'>
        <img src='media-photos/pressLogos.png' style={{width:"80%", margin:"0 auto"}}/>
      </div>
    </div>
  );
}

export default Stats;
