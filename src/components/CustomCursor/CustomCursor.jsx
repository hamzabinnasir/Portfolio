import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const moveCursor = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
            });
        };

        const onHover = () => {
            gsap.to(cursor, { scale: 0.5 });
            gsap.to(follower, { scale: 3, backgroundColor: 'rgba(255, 255, 255, 0.1)' });
        };

        const onLeave = () => {
            gsap.to(cursor, { scale: 1 });
            gsap.to(follower, { scale: 1, backgroundColor: 'transparent' });
        };

        document.addEventListener('mousemove', moveCursor);

        const links = document.querySelectorAll('a, button, .link, .card');
        links.forEach((link) => {
            link.addEventListener('mouseenter', onHover);
            link.addEventListener('mouseleave', onLeave);
        });

        return () => {
            document.removeEventListener('mousemove', moveCursor);
            links.forEach((link) => {
                link.removeEventListener('mouseenter', onHover);
                link.removeEventListener('mouseleave', onLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor-dot"></div>
            <div ref={followerRef} className="cursor-follower"></div>
        </>
    );
};

export default CustomCursor;
