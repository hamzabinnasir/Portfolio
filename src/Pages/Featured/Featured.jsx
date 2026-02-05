import "./Featured.css";
import React, { useState, useEffect, useRef } from "react";
import Headline from "../../components/Headline/Headline";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectsData } from "./data.js";
// import HLSVideo from "../../components/HLSVideo/HLSVideo";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Full Stack", "Web", "React", "Gsap", "Design"];

const ProjectCard = ({ project, isAnimating }) => {
    const handleClick = () => {
        if (!isAnimating) window.open(project.link, "_blank");
    };

    return (
        <div
            className={`project-card ${project.video ? "project-card-video" : "project-card-img"}`}
            onClick={handleClick}
        >
            <div className="card-image">
                <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                />
                <div className="card-overlay">
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                    <span className="view-btn">View Project</span>
                </div>
            </div>
        </div>
    );
};

export default function Featured() {
    const [filter, setFilter] = useState("All");
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const containerRef = useRef(null);

    // Debounced filter change
    useEffect(() => {
        setIsAnimating(true);
        const timer = setTimeout(() => {
            if (filter === "All") {
                // setFilteredProjects(projectsData.filter((project) => project.category !== "Design"))
                setFilteredProjects(projectsData)
            } else {
                setFilteredProjects(
                    projectsData.filter((project) => project.category === filter || project.topLevelCategory === filter)
                );
            }
            setIsAnimating(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [filter]);

    // Optimized animation
    useEffect(() => {
        if (isAnimating) return;

        const cards = document.querySelectorAll(".project-card");

        gsap.killTweensOf(".project-card");

        gsap.fromTo(cards,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.4,
                stagger: 0.08,
                ease: "power2.out",
                clearProps: "all",
                onComplete: () => {
                    gsap.set(cards, { willChange: "auto" });
                    ScrollTrigger.refresh();
                }
            }
        );

        return () => {
            gsap.killTweensOf(".project-card");
        };
    }, [filteredProjects, isAnimating]);

    return (
        <div id="featuredSection" ref={containerRef}>
            <Headline text={"Featured"} subText={"Projects"} />

            <div className="filter-container">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`filter-btn ${filter === cat ? "active" : ""} ${isAnimating ? "disabled" : ""}`}
                        onClick={() => !isAnimating && setFilter(cat)}
                        disabled={isAnimating}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={`projects-grid ${isAnimating ? "animating" : ""}`}>
                {filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} isAnimating={isAnimating} />
                ))}
            </div>

            {isAnimating && (
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                </div>
            )}
        </div>
    );
}