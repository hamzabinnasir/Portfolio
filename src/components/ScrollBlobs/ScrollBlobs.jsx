import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollBlobs.css';

// Import assets for floating elements
// import img1 from "../../assets/images/react1.jfif"
// import img2 from "../../assets/images/js1.jfif"
// import img3 from "../../assets/images/gsa1.png"
import img1 from "../../assets/images/creativeDeveloper.jpg"
import img2 from "../../assets/images/paint.webp"
import img3 from "../../assets/images/bilix.jpeg"

gsap.registerPlugin(ScrollTrigger);

const ScrollBlobs = () => {
    const containerRef = useRef(null);
    const blob1Ref = useRef(null);
    const blob2Ref = useRef(null);
    const blob3Ref = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        });

        tl.to(blob1Ref.current, { y: -200, rotation: 360, duration: 1 }, 0);
        tl.to(blob2Ref.current, { y: -300, rotation: -180, duration: 1 }, 0);
        tl.to(blob3Ref.current, { y: -150, rotation: 90, duration: 1 }, 0);

    }, []);

    return (
        <div id="scroll-blobs-section" ref={containerRef}>
            <div className="blob-content">
                <h2>Interactive Scroll</h2>
                <p>Experience the flow of creativity.</p>
            </div>
            <div className="floating-blob blob1" ref={blob1Ref}>
                <img src={img1} alt="React" />
            </div>
            <div className="floating-blob blob2" ref={blob2Ref}>
                <img src={img2} alt="JS" />
            </div>
            <div className="floating-blob blob3" ref={blob3Ref}>
                <img src={img3} alt="GSAP" />
            </div>
        </div>
    );
};

export default ScrollBlobs;