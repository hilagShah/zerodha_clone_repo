import React from 'react';

const Hero = () => {
    return (
        <div className='container text-center mt-4'>
            <h1 className='mt-2'>Zerodha Products</h1>
            <h3 className='text-muted mt-3'>Sleek, modern, and intuitive trading platforms</h3>
            <p className='text-muted mt-3'>Check out our <a style={{textDecoration:"none"}} href='/'>investment offerings →</a></p>
            <hr></hr>
        </div>
    );
};

export default Hero;