import React, { useState } from 'react';
import { motion } from 'framer-motion';

const StarRating = ({ onRate }) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [message, setMessage] = useState('');

    const handleClick = (index) => {
        const selectedRating = index + 1;
        if (selectedRating < 5) {
            setMessage("You dumbo, I'm 5 stars! ⭐⭐⭐⭐⭐");
            setRating(5);
            onRate(5);
        } else {
            setMessage("Correct! I am indeed 5 stars! 💖");
            setRating(5);
            onRate(5);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '5px' }}>
                {[...Array(5)].map((_, index) => {
                    const starValue = index + 1;
                    return (
                        <motion.span
                            key={index}
                            style={{
                                fontSize: '2.5rem',
                                cursor: 'pointer',
                                color: starValue <= (hover || rating) ? '#ffc107' : '#e4e5e9',
                            }}
                            whileHover={{ scale: 1.2 }}
                            onMouseEnter={() => setHover(starValue)}
                            onMouseLeave={() => setHover(0)}
                            onClick={() => handleClick(index)}
                        >
                            ★
                        </motion.span>
                    );
                })}
            </div>
            {message && (
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ color: '#d00000', fontWeight: 'bold' }}
                >
                    {message}
                </motion.p>
            )}
        </div>
    );
};

export default StarRating;
