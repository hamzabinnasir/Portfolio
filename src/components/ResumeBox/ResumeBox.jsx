import "./ResumeBox.css"
import React from "react"
// importing Material Ui Icons
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// Using Gsap
export default function ResumeBox({ data, side }) {
    return (
        <>
            {/* resume Box */}
            {
                data.map((item) =>
                    <div
                        key={item.id}
                        className={`resumeBox resume-card-${side}`}
                        onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            e.currentTarget.style.setProperty('--x', `${x}px`);
                            e.currentTarget.style.setProperty('--y', `${y}px`);
                        }}
                    >
                        <span className="resumeSpan"><CalendarTodayIcon className="resumeIcon" /> {item.tagLine}</span>
                        <h4>{item.headline}</h4>
                        <p className="resumeSimpleP">{item.para}</p>
                        <p className="uni">{item.uniPara}</p>
                    </div>
                )
            }
        </>
    )
}
