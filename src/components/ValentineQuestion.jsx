import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ValentineQuestion = ({ onAnswer }) => {
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });

    const moveNoButton = () => {
        const x = Math.random() * 400 - 200; // Increased range
        const y = Math.random() * 400 - 200;
        setNoBtnPosition({ x, y });
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '2rem' }}>
                <button
                    className="btn-primary"
                    onClick={() => onAnswer('Yes')}
                >
                    Yes 💖
                </button>

                <motion.button
                    className="btn-secondary"
                    animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                    transition={{ type: "spring", stiffness: 500, damping: 15, mass: 0.5 }} // Faster reaction
                    onMouseEnter={moveNoButton}
                    onClick={moveNoButton} // For mobile touch
                    style={{ position: 'relative' }}
                >
                    No 💔
                </motion.button>
            </div>
        </div>
    );
};

export default ValentineQuestion;
