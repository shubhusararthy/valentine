import React from 'react';
import { motion } from 'framer-motion';

const QuestionCard = ({ question, children }) => {
  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <h2>{question}</h2>
      <div className="content-container">
        {children}
      </div>
    </motion.div>
  );
};

export default QuestionCard;
