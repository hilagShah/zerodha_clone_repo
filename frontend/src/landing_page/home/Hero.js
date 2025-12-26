import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return ( 
        <div className='container mb-5'>
            <div className='row text-center'>
                <img src = '/media-photos/homeHero.png' className='mb-5' alt=''/>
                <h1 className='mt-5'>Invest in everything</h1>
                <h3>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</h3>
                <h4>SIGN UP FOR FREE</h4>
                <Link to="/signup" className='me-3 text-decoration-none navLink' style={{color:"black"}}><button style={{width:"20%" , margin:"0 auto"}} className='btn btn-primary'>sign up</button></Link>
            </div>

        </div>
     );
}

export default Hero;