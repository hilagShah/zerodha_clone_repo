import React from 'react';

const LeftImage = ({
    imageURL,
    productName,
    ProductDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore

}) => {
    return (
        <div className="container my-5">
  <div className="row align-items-center">
    
    <div className="col-md-6 text-center mb-4 mb-md-0">
      <img
        src={imageURL}
        alt="Product"
        className="img-fluid"
      />
    </div>

    {/* Right Section - Details */}
    <div className="col-md-6 text-center d-flex flex-column align-items-center">
      
      <div className="p-4 rounded w-100" style={{ maxWidth: "500px" }}>
        <h1 className="mb-3 fw-bold">{productName}</h1>
        <p className="text-muted text-wrap">{ProductDescription}</p>
      </div>

      {/* Links Section */}
      <div className="d-flex justify-content-center gap-4 mt-4">
        <a href={tryDemo} className="btn btn-primary px-4">Try Demo</a>
        <a href={learnMore} className="btn btn-outline-secondary px-4">Learn More</a>
      </div>

      {/* Store Badges */}
      <div className="mt-5 d-flex justify-content-center gap-3 flex-wrap">
        <a href={googlePlay}>
          <img
            src="media-photos/googlePlayBadge.svg"
            alt="Google Play"
            className="img-fluid"
            style={{ height: "50px" }}
          />
        </a>
        <a href={appStore}>
          <img
            src="media-photos/appstoreBadge.svg"
            alt="App Store"
            className="img-fluid"
            style={{ height: "50px" }}
          />
        </a>
      </div>

    </div>
  </div>
</div>

    );
};

export default LeftImage;