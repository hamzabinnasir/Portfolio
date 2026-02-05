import React from 'react';
import './ThreeDSlider.css';

// Import images
// import img1 from "../../assets/images/agency1.png"
// import img2 from "../../assets/images/backend1.jpg"
// import img3 from "../../assets/images/cs1.png"
// import img4 from "../../assets/images/ecom1.png"
// import img5 from "../../assets/images/gsa1.png"
// import img6 from "../../assets/images/js1.jfif"
// import img7 from "../../assets/images/react1.jfif"
// import img8 from "../../assets/images/agency2.png"
// import img9 from "../../assets/images/backend2.jpg"
// import img10 from "../../assets/images/cs2.png"
// _______________ ** Design Pictures ** _________________
import appImgDesign1 from "../../assets/videos/Design/appImgDesign1.png"
import designImg2 from "../../assets/videos/Design/designImg2.png"
import designImg3 from "../../assets/videos/Design/designImg3.png"
import designImg4 from "../../assets/videos/Design/designImg4.png"
import appDesignCom1 from "../../assets/videos/Design/appDesignCom1.png"
import appEcomImg from "../../assets/videos/Design/appEcomImg.png"
import connectorsAdminImg from "../../assets/videos/React photos/connectorsadmin.png"
import shokiEcomImg from "../../assets/videos/Mern photos/shokiEcomFrontend.png"
import reactAdminPannelImg from "../../assets/videos/React photos/reactAdminpanel.png"
import socialMediaImg from "../../assets/videos/React photos/socialmedia.png"
import connectorsFrontendImg from "../../assets/videos/React photos/connectorsfrontend.png"


import Headline from "../Headline/Headline";
import ParticleBackground from "../ParticleBackground/ParticleBackground.jsx"

const ThreeDSlider = () => {
    // const slides = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];
    const slides = [appImgDesign1, designImg2, designImg3, designImg4, appDesignCom1, appEcomImg, connectorsAdminImg, shokiEcomImg, reactAdminPannelImg, socialMediaImg, connectorsFrontendImg];

    return (
        <div id="three-d-slider-main">
            <ParticleBackground />
            <div style={{ position: 'absolute', top: '5%', zIndex: 10 }}>
                <Headline text={"My"} subText={"Designs"} />
            </div>
            <div className="slider" style={{ "--quantity": slides.length }}>
                {slides.map((img, index) => (
                    <div className="slide" key={index} style={{ "--position": index + 1 }}>
                        <img src={img} alt={`Slide ${index + 1}`} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ThreeDSlider;
