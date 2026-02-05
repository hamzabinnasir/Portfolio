import React from 'react';
import './ScrollDownWidget.css';

const ScrollDownWidget = () => {
    return (
        <div className="scroll-down-container" onClick={() => window.location.href = "#canvas-sequence-container"}>
            <div className="mouse">
                <div className="wheel"></div>
            </div>
            <div className="scroll-text">SCROLL</div>
        </div>
    );
};

export default ScrollDownWidget;
