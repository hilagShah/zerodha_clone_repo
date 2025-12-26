import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return ( 
        <>
        <div className='sticky-top border-bottom' style={{ backgroundColor: 'white', padding: '10px 0', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
            <div className='row'>
                <div className='col-6'>
                <Link to="/" className='me-3 text-decoration-none navLink' style={{color:"black"}}><img src='/media-photos/logo.svg' alt='Zerodha Logo' style={{height:"30px", marginTop:"10px"}}/>
                </Link>
                </div>
                <div className='col-6 text-end' style={{marginTop:"10px"}}>
                    <Link to="/signup" className='me-3 text-decoration-none navLink' style={{color:"black"}}>Sign up</Link>
                    <Link to="/about" className='me-3 text-decoration-none navLink' style={{color:"black"}}>About</Link>
                    <Link to="/products" className='me-3 text-decoration-none navLink' style={{color:"black"}}>Products</Link>
                    <Link to="/pricing" className='me-3 text-decoration-none navLink' style={{color:"black"}}>Pricing</Link>
                    <Link to="/support" className='me-3 text-decoration-none navLink' style={{color:"black"}}>Support</Link>
                    <h6 style={{display:"inline", fontSize:"20px", fontWeight:"bold", marginRight:"15px"}}>≡</h6>
                </div>
            </div>
        </div>
        </>
     );
}

export default Navbar;