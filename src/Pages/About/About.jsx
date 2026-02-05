import "./About.css";
import { useEffect, useRef } from "react";
import Headline from "../../components/Headline/Headline";
import CV from "../../assets/CV/Resume.pdf"
import Agreement from "../../assets/Agreement/Hamza Bin Nasir Agreement.pdf"
import ProfileImg from "../../assets/images/hamza1.jfif"
import introVideo from "./introVideo/introVideo.mp4"
// import HLSVideo from "../../components/HLSVideo/HLSVideo";
import { gsap } from "gsap";

export default function About() {
    const aboutRef = useRef(null);
    const textRef = useRef(null);
    const imgRef = useRef(null);

    const handleHireMeClick = () => {
        window.location.href = "https://www.linkedin.com/in/hamza-nasir-183a4637b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app";
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 800px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: "top 80%",
                        end: "bottom 60%",
                        scrub: 1,
                    }
                });

                tl.to(".reveal-span-1", { width: "100%", duration: 1, ease: "power2.out" })
                    .to(".reveal-span-2", { width: "100%", duration: 1, ease: "power2.out" }, "-=0.5");

                gsap.fromTo(imgRef.current,
                    { x: -50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: aboutRef.current, start: "top 70%" } }
                );
            });

            mm.add("(max-width: 799px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: "top 80%", // Trigger slightly earlier on mobile
                        end: "bottom 70%",
                        toggleActions: "play none none reverse",
                        // scrub: 1, // Removed scrub for smoother mobile experience
                    }
                });

                tl.to(".reveal-span-1", { width: "100%", duration: 0.8, ease: "power2.out" })
                    .to(".reveal-span-2", { width: "100%", duration: 0.8, ease: "power2.out" }, "-=0.4");

                gsap.fromTo(imgRef.current,
                    { x: -30, opacity: 0 }, // Reduced movement
                    { x: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: aboutRef.current, start: "top 75%", toggleActions: "play none none reverse" } }
                );
            });

        }, aboutRef);

        return () => ctx.revert();
    }, []);

    return (
        <div id="aboutSection" ref={aboutRef}>
            <div className="aboutContainer">
                <div className="imageWrapper" ref={imgRef}>
                    {/* <HLSVideo id="introVideo" src={introVideo} controls poster={ProfileImg} /> */}
                    <video id="introVideo" src={introVideo} controls poster={ProfileImg}></video>
                </div>
                <div className="aboutContent" ref={textRef}>
                    <Headline text={"About"} subText={"Me"} />
                    <div className="reveal-text-container">
                        <p className="reveal-text">
                            <span className="reveal-span reveal-span-1">I’m a professional <strong>Freelancer</strong></span>
                        </p>
                        <p className="reveal-text">
                            <span className="reveal-span reveal-span-2">Full Stack & UI/UX Developer</span>
                        </p>
                    </div>
                    <p className="smallPara">
                        I’m a Freelancer specializing in React.js and modern web technologies, creating interactive, dynamic, and responsive web applications. My goal is to deliver clean, efficient code, exceptional user experience, and high-quality solutions for every project I work on.
                    </p>
                    <div className="btnContainer">
                        <button id="hireBtn" onClick={handleHireMeClick}>Hire Me</button>
                        <a className="downloadLink" href={CV} download>
                            <button id="downloadBtn">Download CV</button>
                        </a>
                        <a className="downloadLink" href={Agreement} download>
                            <button id="hireBtnAgreement">Download Agreemnt</button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
