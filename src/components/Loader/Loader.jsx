import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Loader.css';

const Loader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const barRef = useRef(null);
    const [scrambledText, setScrambledText] = useState("");

    const TARGET_TEXT = "HAMZA";
    const DURATION = 3000; // 3 seconds matching the bar animation


    useEffect(() => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";
        let startTime = Date.now();
        let intervalId;

        const scramble = () => {
            const elapsedTime = Date.now() - startTime;
            const progress = Math.min(elapsedTime / DURATION, 1);

            // Determine how many characters should be "solved" based on progress
            const solvedCount = Math.floor(progress * TARGET_TEXT.length);

            let newText = "";
            for (let i = 0; i < TARGET_TEXT.length; i++) {
                if (i < solvedCount) {
                    newText += TARGET_TEXT[i];
                } else {
                    newText += chars[Math.floor(Math.random() * chars.length)];
                }
            }

            setScrambledText(newText);

            if (progress < 1) {
                intervalId = requestAnimationFrame(scramble);
            }
        };

        intervalId = requestAnimationFrame(scramble);

        // GSAP Timeline for Bar and Exit
        const tl = gsap.timeline({
            onComplete: () => {
                // Animate out
                gsap.to(containerRef.current, {
                    y: "-100%",
                    duration: 1,
                    ease: "power4.inOut",
                    onComplete: onComplete
                });
            }
        });

        // Animate Bar
        tl.to(barRef.current, {
            width: "100%",
            duration: DURATION / 1000,
            ease: "none"
        });

        return () => {
            cancelAnimationFrame(intervalId);
            tl.kill();
        };
    }, [onComplete]);

    return (
        <div className="loader-container" ref={containerRef}>
            <div className="loader-content">
                {/* Big Outlined Text */}
                <h1 className="loader-big-text">HAMZA</h1>

                {/* Scrambled Text Overlay */}
                <h2 className="loader-scramble-text" ref={textRef}>{scrambledText}</h2>

                {/* Progress Bar */}
                <div className="loader-bar-container">
                    <div className="loader-bar" ref={barRef}></div>
                </div>
            </div>
        </div>
    );
};

export default Loader;
