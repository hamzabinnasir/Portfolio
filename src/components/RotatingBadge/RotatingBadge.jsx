import React from 'react';
import './RotatingBadge.css';

const RotatingBadge = () => {
    return (
        <div className="rotating-badge-container">
            <div className="rotating-text">
                <svg viewBox="0 0 200 200">
                    <defs>
                        <path id="textPath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
                    </defs>

                    <text>
                        <textPath href="#textPath" startOffset="0%">
                            CREATIVITY • INNOVATION • CREATIVITY •
                        </textPath>
                    </text>

                    {/* Tier Rim Borders */}
                    <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
            </div>
            <div className="badge-center"></div>
        </div>
    );
};

export default RotatingBadge;
