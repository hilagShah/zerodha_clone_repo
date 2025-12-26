import React from 'react';

const RightImage = (
    {imageURL,
    productName,
    productDescription,
    learnMore}
) => {
    return (
        <div className="container my-5">
  <div className="row align-items-center">
    
    {/* Left Section - Text */}
    <div className="col-md-6 text-center text-md-start p-4">
      <h1 className="fw-bold mb-3">{productName}</h1>
      <p className="text-muted mb-4">{productDescription}</p>
      <a href={learnMore} className="btn btn-primary px-4">
        Learn More
      </a>
    </div>

    {/* Right Section - Image */}
    <div className="col-md-6 text-center">
      <img
        src={imageURL}
        alt="Product"
        className="img-fluid rounded shadow-sm"
        style={{ maxHeight: "400px", objectFit: "cover" }}
      />
    </div>

  </div>
</div>

    );
};

export default RightImage;