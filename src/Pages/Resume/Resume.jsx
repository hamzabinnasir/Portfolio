import "./Resume.css"
import React, { useEffect, useRef } from "react"
// Importing Components
import Headline from "../../components/Headline/Headline.jsx"
import ResumeCol from "../../components/ResumeCol/ResumeCol.jsx";
// Importing Data
import { educationData, experienceData } from "./ResumeColData.js";
import { gsap } from "gsap";


export default function Resume() {
    const resumeRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 800px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: resumeRef.current,
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: 1,
                    }
                });

                // Animate Left Column Cards (from -500 x)
                tl.fromTo(".resume-card-left",
                    { x: -500, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.2, ease: "power2.out" },
                    0
                );

                // Animate Right Column Cards (from 500 x)
                tl.fromTo(".resume-card-right",
                    { x: 500, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.2, ease: "power2.out" },
                    0 // Start at same time
                );
            });

            mm.add("(max-width: 799px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: resumeRef.current,
                        start: "top 80%",
                        end: "bottom 10%",
                        toggleActions: "play none none reverse",
                        // scrub: 1, // Removed scrub
                    }
                });

                // Animate Left Column Cards (Reduced movement)
                tl.fromTo(".resume-card-left",
                    { x: -30, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: "power2.out" },
                    0
                );

                // Animate Right Column Cards (Reduced movement)
                tl.fromTo(".resume-card-right",
                    { x: 30, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: "power2.out" },
                    0.2 // Slight delay for right column
                );
            });

        }, resumeRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            {/* Resume Section */}
            <div id="resumeSection" ref={resumeRef}>
                <Headline text={"My"} subText={"Resume"} />
                {/* resume Container */}
                <div className="resumeContainer">
                    <ResumeCol headingText={"Education"} data={educationData} side="left" />
                    <ResumeCol headingText={"Experience"} data={experienceData} side="right" />
                </div>
            </div>
        </>
    )
}