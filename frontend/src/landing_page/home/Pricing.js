import React from 'react';

function Pricing() {
  return ( 
    <div className="container mt-5">
      <div className="row text-center text-md-start align-items-center">

        {/* Left text column */}
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <h1>Unbeatable pricing</h1>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency in India. 
            Flat fees and no hidden charges.
          </p>
        </div>

        {/* Right pricing features */}
        <div className="col-12 col-md-6">
          <div className="row text-center">

            {/* Feature 1 */}
            <div className="col-12 col-sm-6 col-lg-4 mb-4">
              <img 
                src="media-photos/pricing0.svg" 
                alt="Free account opening" 
                className="img-fluid mb-2"
              />
              <p className="text-muted">Free account opening</p>
            </div>

            {/* Feature 2 */}
            <div className="col-12 col-sm-6 col-lg-4 mb-4">
              <img 
                src="media-photos/pricingEquity.svg" 
                alt="Free equity delivery and direct mutual funds" 
                className="img-fluid mb-2"
              />
              <p className="text-muted">
                Free equity delivery<br/>and direct mutual funds
              </p>
            </div>

            {/* Feature 3 */}
            <div className="col-12 col-sm-6 col-lg-4 mb-4">
              <img 
                src="media-photos/intradayTrades.svg" 
                alt="Intraday and F&O" 
                className="img-fluid mb-2"
              />
              <p className="text-muted">Intraday and F&O</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
