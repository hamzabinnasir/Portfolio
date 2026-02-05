import "./Hero.css"
import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { init } from "ityped"
import ScrollDownWidget from "../ScrollDownWidget/ScrollDownWidget"
import RotatingBadge from "../RotatingBadge/RotatingBadge"

// Import images
import img1 from "../../assets/images/agency1.png"
import img2 from "../../assets/images/backend1.jpg"
import img3 from "../../assets/images/cs1.png"
import img4 from "../../assets/images/ecom1.png"
import img5 from "../../assets/images/gsa1.png"
import img6 from "../../assets/images/js1.jfif"
import img7 from "../../assets/images/react1.jfif"
import img8 from "../../assets/images/agency2.png"
import img9 from "../../assets/images/backend2.jpg"
import img10 from "../../assets/images/cs2.png"
import panelPic1 from "../../assets/images/panel1.png";
import fantaImg from "../../assets/images/fanta.jfif"

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef(null);
    const col1Ref = useRef(null);
    const col2Ref = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        // ityped initialization
        if (textRef.current) {
            init(textRef.current, {
                showCursor: true,
                backDelay: 1500,
                backSpeed: 60,
                strings: [
                    "a Freelancer",
                    "a Full Stack Developer",
                    "a Mobile App Developer",
                    "a UI/UX Designer",
                    "an n8n Automation Expert"
                ]
            });
        }

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 800px)", () => {
                // Desktop Animation
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: heroRef.current,
                        scrub: true,
                        pin: true,
                        start: "top top",
                        end: "bottom top",
                    }
                });
                tl.to(col1Ref.current, { y: "-50%", ease: "none" }, 0);
                tl.to(col2Ref.current, { y: "50%", ease: "none" }, 0);
            });

            mm.add("(max-width: 799px)", () => {
                // Mobile Animation
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: heroRef.current,
                        scrub: true,
                        start: "top top",
                        end: "bottom top",
                    }
                });
                tl.to(col1Ref.current, { y: "-20%", ease: "none" }, 0);
                tl.to(col2Ref.current, { y: "20%", ease: "none" }, 0);
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="heroSection" ref={heroRef}>
            <div className="noiseOverlay"></div>
            {/* Left Side: Static/Typed Content */}
            <div className="heroLeft">
                <div className="heroProfileOverlay"></div>
                <div className="heroContent">
                    <h1>Hamza Bin Nasir</h1>
                    <h3>I am <span ref={textRef}></span></h3>
                    <div className="heroButtons">
                        <button className="btn-primary" onClick={() => window.location.href = "https://www.linkedin.com/in/hamza-nasir-183a4637b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"}>Hire Me</button>
                        <button className="btn-secondary" onClick={() => window.location.href = "#featuredSection"}>View Work</button>
                    </div>
                </div>
            </div>

            {/* Right Side: Scrolling Images */}
            <div className="heroRight">
                <div className="scrollColumn" ref={col1Ref}>
                    <img src={img1} alt="Project" loading="lazy" />
                    <img src={img2} alt="Project" loading="lazy" />
                    <img src={img4} alt="Project" loading="lazy" />
                    <img src={img3} alt="Project" loading="lazy" />
                    <img src={img5} alt="Project" loading="lazy" />
                    <img src={img1} alt="Project" loading="lazy" />
                    <img src={img2} alt="Project" loading="lazy" />
                </div>
                <div className="scrollColumn" ref={col2Ref} style={{ transform: "translateY(-50%)" }}>
                    <img src={fantaImg} alt="Project" loading="lazy" />
                    <img src={panelPic1} alt="Project" loading="lazy" />
                    <img src={img8} alt="Project" loading="lazy" />
                    <img src={img9} alt="Project" loading="lazy" />
                    <img src={img10} alt="Project" loading="lazy" />
                    <img src={img6} alt="Project" loading="lazy" />
                    <img src={img7} alt="Project" loading="lazy" />
                </div>
            </div>
            {/* Scroll Down Widget */}
            <ScrollDownWidget />
            {/* Rotating Badge Widget */}
            <RotatingBadge />
        </div>
    )
}