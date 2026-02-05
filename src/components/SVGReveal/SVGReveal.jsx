import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SVGReveal.css';

gsap.registerPlugin(ScrollTrigger);

const SVGReveal = () => {
    const containerRef = useRef(null);
    const svg1Ref = useRef(null);
    const img1Ref = useRef(null);
    const svg2Ref = useRef(null);
    const img2Ref = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "50% 50%",
                end: "200% 50%",
                scrub: true,
                pin: true,
            }
        });

        tl.to(svg1Ref.current, { maskSize: "300%" }, "ha");
        tl.to(img1Ref.current, { backgroundSize: "100%" }, "ha");
        tl.to(svg2Ref.current, { maskSize: "300%" }, "ca");
        tl.to(img2Ref.current, { backgroundSize: "100%" }, "ca");

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div id="svg-reveal-main" ref={containerRef}>
            <div className="svg1" ref={svg1Ref}>
                <div className="img img1" ref={img1Ref}>
                    <div className="svg2" ref={svg2Ref}>
                        <div className="img img2" ref={img2Ref}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SVGReveal;
