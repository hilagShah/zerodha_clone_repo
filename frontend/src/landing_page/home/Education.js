import React from 'react';

function Education() {
  return ( 
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* Text Column */}
        <div className="col-12 col-md-6 order-1 order-md-2 mb-4 mb-md-0">
          <h1>Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world covering everything 
            from the basics to advanced trading.
          </p>
          <a href="#" className="d-block mt-2 text-decoration-none">Varsity ⟶</a>

          <p className="mt-4">
            TradingQ&A, the most active trading and investment community in India 
            for all your market-related queries.
          </p>
          <a href="#" className="d-block mt-2 text-decoration-none">TradingQ&A ⟶</a>
        </div>

        {/* Image Column */}
        <div className="col-12 col-md-6 order-2 order-md-1">
          <img 
            src="media-photos/education.svg" 
            alt="Education" 
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
}

export default Education;
