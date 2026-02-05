import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';
import Headline from "../../components/Headline/Headline";
import SkillWidget from "../../components/SkillWidget/SkillWidget";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
    const containerRef = useRef(null);
    const skillsRef = useRef([]);
    const [triggerCounter, setTriggerCounter] = useState(false);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=250%", // Pin for a while
                scrub: true,
                pin: true,
                onEnter: () => setTriggerCounter(true),
                onLeaveBack: () => setTriggerCounter(false)
            }
        });

        // Create a shuffled copy of the skills array for random animation order
        const shuffledSkills = [...skillsRef.current].filter(Boolean);
        for (let i = shuffledSkills.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledSkills[i], shuffledSkills[j]] = [shuffledSkills[j], shuffledSkills[i]];
        }

        shuffledSkills.forEach((skill, index) => {
            if (skill) {
                tl.to(skill, {
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 0.5,
                }, index * 0.1); // Stagger effect
            }
        });

        // Safety refresh to ensure pinning works after layout settles
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    const skillsList = [
        "Figma", "Adobe XD", "HTML", "CSS", "JavaScript", "React.js", "React Native", "Next", "Python", "Django", "Flask", "Wordpress", "Shopify development", "WebFlow", "WordPress", "SEO", "Animation and 3D", "Social Media Design", "Version Controls", "Git and GitHub", "n8n Automation"
    ];

    return (
        <div id="skillsSection" ref={containerRef}>
            <Headline text={"My"} subText={"Skills"} />

            <div className="skillWidgetContainer">
                <SkillWidget type="html/css" triggerCounter={triggerCounter} />
                <SkillWidget type="React js" triggerCounter={triggerCounter} />
                <SkillWidget type="Java Script" triggerCounter={triggerCounter} />
                <SkillWidget type="Node Js" triggerCounter={triggerCounter} />
            </div>

            <div className="btnContainer">
                <div className="btnParent">
                    {skillsList.map((skill, index) => (
                        <h1
                            key={index}
                            ref={el => skillsRef.current[index] = el}
                            className="skill-item"
                        >
                            {skill}
                        </h1>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
