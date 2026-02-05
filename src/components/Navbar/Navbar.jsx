import "./Navbar.css";
import React, { useState, useEffect, useRef } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import { gsap } from "gsap";

export default function Navbar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [lastScrollTop, setLastScrollTop] = useState(0);
    const menuBoxRef = useRef(null);
    const navRef = useRef(null);
    const linksRef = useRef([]);
    const [activeLink, setActiveLink] = useState("homeSection");

    const handleClick = () => {
        setIsSidebarOpen(true);
    };

    const handleLinkClick = (section) => {
        setActiveLink(section);
        setIsSidebarOpen(false);
    };

    useEffect(() => {
        const handleWindowClick = (event) => {
            if (menuBoxRef.current && !menuBoxRef.current.contains(event.target)) {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener("click", handleWindowClick);

        return () => {
            window.removeEventListener("click", handleWindowClick);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollTop = window.scrollY;

            // Navbar Scrolled State
            if (currentScrollTop > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
            setLastScrollTop(currentScrollTop <= 0 ? 0 : currentScrollTop);

            // Active Link Logic (Scroll Spy)
            const sections = ["homeSection", "featuredSection", "resumeSection", "aboutSection", "contactSection"];

            // Trigger point: 100px from the top of the viewport
            const triggerPoint = 100;

            let currentActive = activeLink;

            for (let i = 0; i < sections.length; i++) {
                const sectionId = sections[i];
                const element = document.getElementById(sectionId);

                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= triggerPoint) {
                        currentActive = sectionId;
                    }
                }
            }

            if (currentActive !== activeLink) {
                setActiveLink(currentActive);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScrollTop, activeLink]);

    // GSAP Entrance Animation
    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );

        if (linksRef.current.length > 0) {
            tl.fromTo(linksRef.current,
                { y: -20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
                "-=0.5"
            );
        }

    }, []);

    const addToRefs = (el) => {
        if (el && !linksRef.current.includes(el)) {
            linksRef.current.push(el);
        }
    };

    return (
        <>
            <nav ref={navRef} className={`navbar ${isScrolled ? "scrolled" : ""}`}>
                <div className="nav-container">
                    <ul className="desktop-menu">
                        {["homeSection", "featuredSection", "resumeSection", "aboutSection", "contactSection"].map((section, index) => (
                            <li
                                key={section}
                                ref={addToRefs}
                                className={activeLink === section ? "active" : ""}
                                onClick={() => handleLinkClick(section)}
                            >
                                <a className="link" href={`#${section}`}>
                                    {section.replace("Section", "").charAt(0).toUpperCase() + section.replace("Section", "").slice(1)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* SideBar */}
            <nav className="sideBar">
                <button
                    ref={menuBoxRef}
                    onClick={handleClick}
                    className={isSidebarOpen ? "menuBox outline" : "menuBox removeOutline"}
                >
                    <MenuIcon className="menuIcon" />
                </button>
                <ul className={isSidebarOpen ? "sideBarListContainer display" : "sideBarListContainer"}>
                    {["homeSection", "featuredSection", "resumeSection", "aboutSection", "contactSection"].map((section) => (
                        <li key={section}>
                            <a className="link" href={`#${section}`} onClick={() => handleLinkClick(section)}>
                                {section.replace("Section", "").charAt(0).toUpperCase() + section.replace("Section", "").slice(1)}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}
