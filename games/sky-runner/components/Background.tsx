import React from 'react';

interface BackgroundProps {
    isGameRunning: boolean;
}

const Background: React.FC<BackgroundProps> = ({ isGameRunning }) => {
    const animationState = isGameRunning ? 'running' : 'paused';

    const styles = `
        .sky-bg {
            background: linear-gradient(to bottom, #0c0a1f, #1e1a4b, #4a3f99);
        }
        .stars {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: 
                radial-gradient(1px 1px at 20% 30%, white, transparent),
                radial-gradient(1px 1px at 80% 10%, white, transparent),
                radial-gradient(1px 1px at 50% 70%, white, transparent),
                radial-gradient(2px 2px at 90% 40%, white, transparent),
                radial-gradient(2px 2px at 10% 90%, white, transparent);
            animation: move-stars 200s linear infinite;
            animation-play-state: ${animationState};
        }
        @keyframes move-stars {
            from { background-position: 0 0; }
            to { background-position: -10000px 5000px; }
        }
        .buildings {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 200%;
            height: 40%;
            background-repeat: repeat-x;
            background-position: 0 100%;
            will-change: transform;
        }
        .far-buildings {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 200'%3E%3Cpath d='M0 200 L0 150 L50 150 L50 120 L80 120 L80 200 Z' fill='%231e1a4b'/%3E%3Cpath d='M100 200 L100 100 L120 100 L120 80 L160 80 L160 100 L180 100 L180 200 Z' fill='%231e1a4b'/%3E%3Cpath d='M200 200 L200 160 L280 160 L280 200 Z' fill='%231e1a4b'/%3E%3Cpath d='M300 200 L300 130 L310 130 L310 120 L330 120 L330 130 L340 130 L340 200 Z' fill='%231e1a4b'/%3E%3Cpath d='M400 200 L400 90 L450 90 L450 200 Z' fill='%231e1a4b'/%3E%3Cpath d='M500 200 L500 170 L580 170 L580 140 L620 140 L620 200 Z' fill='%231e1a4b'/%3E%3C/svg%3E");
            animation: move-bg 30s linear infinite;
            animation-play-state: ${animationState};
        }
        .mid-buildings {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 200'%3E%3Cpath d='M0 200 L0 120 L30 120 L30 100 L60 100 L60 200 Z' fill='%23282363'/%3E%3Cpath d='M120 200 L120 80 L180 80 L180 200 Z' fill='%23282363'/%3E%3Cpath d='M220 200 L220 140 L240 140 L240 120 L280 120 L280 140 L300 140 L300 200 Z' fill='%23282363'/%3E%3Cpath d='M350 200 L350 100 L420 100 L420 200 Z' fill='%23282363'/%3E%3Cpath d='M500 200 L500 150 L520 150 L520 80 L560 80 L560 150 L580 150 L580 200 Z' fill='%23282363'/%3E%3C/svg%3E");
            animation: move-bg 15s linear infinite;
            animation-play-state: ${animationState};
        }
        .near-buildings {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 200'%3E%3Cpath d='M0 200 L0 100 L50 100 L50 200 Z' fill='%233c3789'/%3E%3Cpath d='M80 200 L80 80 L100 80 L100 60 L140 60 L140 80 L160 80 L160 200 Z' fill='%233c3789'/%3E%3Cpath d='M200 200 L200 120 L280 120 L280 200 Z' fill='%233c3789'/%3E%3Cpath d='M320 200 L320 140 L380 140 L380 100 L420 100 L420 200 Z' fill='%233c3789'/%3E%3C/svg%3E");
            animation: move-bg 8s linear infinite;
            animation-play-state: ${animationState};
        }
        @keyframes move-bg {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
    `;
    return (
        <div className="absolute inset-0 z-0 overflow-hidden sky-bg">
            <style>{styles}</style>
            <div className="stars"></div>
            <div className="buildings far-buildings"></div>
            <div className="buildings mid-buildings"></div>
            <div className="buildings near-buildings"></div>
        </div>
    );
};

export default Background;
