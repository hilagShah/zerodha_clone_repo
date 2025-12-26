import React from 'react';

const CreateTicket = () => {
    return (
        <div className='container'>
            <h2>To create Ticket select a relevant topic: </h2>
            <div className='container'>
                <div className='row'>
                    <div className='col-4'>
                        <p className=''>Account Opening</p>
                        <ul>
                        <li><a href='/' style={{textDecoration : "none"}}>Resident individual</a></li>
                        <li><a href='/' style={{textDecoration : "none"}}>Minor</a></li>
                        <li><a href='/' style={{textDecoration : "none"}}>Non Resident Indian (NRI)</a></li>
                        <li><a href='/' style={{textDecoration : "none"}}>Company, Partnership, HUF and LLP</a></li>
                        <li><a href='/' style={{textDecoration : "none"}}>Glossary</a></li>
                        </ul>
                    </div>
                    <div className='col-4'>
                        <p className=''>Your Zerodha Account</p>
                        <ul>
                            <li><a href='/' style={{textDecoration : "none"}}>Your Profile</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Account modification</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Client Master Report (CMR) and Depository Participant (DP)</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Nomination</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Transfer and conversion of securities</a></li>
                        </ul>
                    </div>
                    <div className='col-4'>
                        <p className=''>Kite</p>
                        <ul>
                            <li><a href='/' style={{textDecoration : "none"}}>IPO</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Trading FAQs</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Margin Trading Facility (MTF) and Margins</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Charts and orders</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Alerts and Nudges</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>General</a></li>
                        </ul>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-4'>
                        <p className=''>Funds</p>
                        <ul>
                            <li><a href='/' style={{textDecoration : "none"}}>Add money</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Withdraw money</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Add bank accounts</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>eMandates</a></li>
                        </ul>
                    </div>
                    <div className='col-4'>
                        <p className=''>Coin</p>
                        <ul>
                            <li><a href='/' style={{textDecoration : "none"}}>Mutual funds</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>National Pension Scheme (NPS)</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Fixed Deposit (FD)</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Features on Coin</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Payments and Orders</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>General</a></li>
                        </ul>
                    </div>
                    <div className='col-4'>
                        <p className=''>Console</p>
                        <ul>
                            <li><a href='/' style={{textDecoration : "none"}}>Portfolio</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Corporate actions</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Funds statement</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Reports</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Profile</a></li>
                            <li><a href='/' style={{textDecoration : "none"}}>Segments</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateTicket;