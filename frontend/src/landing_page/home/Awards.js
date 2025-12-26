import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        
        <div className="col-12 col-md-6 mt-4 order-1 order-md-2">
          <h1 className="mb-3">LARGEST BROKER IN INDIA</h1>
          <p className="mb-4">
            2+ million Zerodha clients contribute 15% of all retail orders in
            India
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li>FUTURE AND OPTIONS</li>
                <li>COMMODITY DERIVATIVES</li>
                <li>CURRENCY AND DERIVATIVES</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>STOCKS AND IPOs</li>
                <li>DIRECT MUTUAL FUNDS</li>
                <li>BONDS AND GOVT. SECURITIES</li>
              </ul>
            </div>
          </div>

          <div className="mt-4">
            <img
              src="media-photos/pressLogos.png"
              alt="Press Logos"
              className="img-fluid"
            />
          </div>
        </div>

        <div className="col-12 col-md-6 mt-4 order-2 order-md-1">
          <img
            src="media-photos/largestBroker.svg"
            alt="Largest Broker Award"
            className="img-fluid"
          />
        </div>

      </div>
    </div>
  );
}

export default Awards;
