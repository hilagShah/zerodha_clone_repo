import React from 'react';

const Hero = () => {
    return (
        <div className='bg-light' style={{width:"100%", height:"20%"}}>
        <div className="container d-flex justify-content-between">
            <h3 className='mt-3'>SUPPORT PORTAL</h3>
            <button className="btn btn-primary align-self-center mt-3">My tickets</button>
        </div>
            {/* textbox */}
            <div className="container mt-4 mb-5">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search for articles, FAQs, and more..." 
                />
                <h4 className='mt-4'>Featured : </h4>
        </div>
        </div>
    );
};

export default Hero;