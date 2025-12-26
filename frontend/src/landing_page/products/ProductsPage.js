import React from 'react';
import Hero from './Hero';  
import LeftImage from './LeftImage';    
import RightImage from './RightImage';
import Universe from './Universe';

function ProductsPage() {
    return ( 
        <>
            <Hero />
            <LeftImage
            imageURL="media-photos/kite.png"
            productName="Kite"
            ProductDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""/>

            <RightImage
            imageURL="media-photos/console.png"
            productName="Console"
            productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
            learnMore=""/>

            <LeftImage
            imageURL="media-photos/coin.png"
            productName="Coin"
            ProductDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""/>

            <RightImage
            imageURL="media-photos/kiteconnect.png"
            productName="Kite Connect API"
            productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
            learnMore=""/>

            <LeftImage
            imageURL="media-photos/varsity.png"
            productName="Varsity mobile"
            ProductDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""/>

            <Universe/>
        </>
     );
}

export default ProductsPage;