import React from 'react';

const Team = () => {
    return (
        <div>
            <div className='container text-center'>
            <div className='container'>
                <div className='row'>
                    <div className='col-6'>
                        <p className='text-muted'>
                        We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors 
                        face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha"
                        , the Sanskrit word for barrier.</p>

                        <p className='text-muted mb-4 mt-4'>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>

                        <p className='text-muted'>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, 
                        contributing over 15% of all Indian retail trading volumes.
                        </p>
                    </div>
                    <div className='col-6'>
                        <p className='text-muted'>
                            In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>
                            <p className='text-muted mb-4 mt-4'>Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
                            <p className='text-muted'>And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.
                        </p>
                    </div>
                </div>
            </div>
                <h1>Our Team</h1>
                <p>Meet the amazing people behind our project.</p>
                <img src='media-photos/nithinKamath.jpg' alt='Our Team' style={{width:"25%", borderRadius: "50%", marginTop:"20px", marginBottom:"50px"}}/>
            </div>
        </div>
    );
};

export default Team;