import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './components/QuestionCard';
import StarRating from './components/StarRating';
import ValentineQuestion from './components/ValentineQuestion';
import SuccessPage from './components/SuccessPage';

// Import images
// Note: In Vite, images in public folder can be referenced by root path, 
// or imported if in src. Since I copied them to public, I will use paths.

const questions = [
  {
    id: 1,
    type: 'text',
    question: "What is my favourite physical feature about you?",
    options: [
      { text: "My Friend", isCorrect: false },
      { text: "Coinslot", isCorrect: true },
      { text: "Height", isCorrect: false },
      { text: "Pretty pretty face", isCorrect: false }
    ]
  },
  {
    id: 2,
    type: 'image-row', // New type for single line layout
    question: "Who is my favourite f1 driver?",
    options: [
      { text: "Liam Lawson", img: "/liam.jpeg", isCorrect: false },
      { text: "Max Verstappen", img: "/max.webp", isCorrect: false },
      { text: "Lewis Hamilton", img: "/lewis.jpg", isCorrect: false },
      { text: "Lily Muni He", img: "/lily.jpeg", isCorrect: true }
    ]
  },
  {
    id: 3,
    type: 'image-grid', // New type for square tiles
    question: "One kdrama I want to make you watch?",
    options: [
      { text: "Business Proposal", img: "/A_Business_Proposal.jpg", isCorrect: true },
      { text: "Itaewon Class", img: "/Itaewon_Class.jpg", isCorrect: true },
      { text: "Twenty-Five Twenty-One", img: "/2125.jpg", isCorrect: true },
      { text: "Start-Up", img: "/startup.JPG", isCorrect: true }
    ]
  },
  {
    id: 4,
    type: 'star',
    question: "Would you suggest me as a girlfriend? (Rate out of 5)"
  },
  {
    id: 5,
    type: 'valentine',
    question: "Will you be my Valentine? 🌹"
  }
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lives, setLives] = useState(5);
  const [gameOver, setGameOver] = useState(false);
  const [showKdramaNotification, setShowKdramaNotification] = useState(false);

  // Correct Answer Management (Configurable)
  // I hardcoded correctness in the questions array above.

  const handleKdramaAdvance = () => {
    setShowKdramaNotification(false);
    setTimeout(() => setCurrentStep(currentStep + 1), 300);
  };

  const handleAnswer = (option) => {
    // Check correctness for Q1-Q3
    const currentQ = questions[currentStep];

    // Logic: Text or specific Image types
    if (['text', 'image-row', 'image-grid'].includes(currentQ.type)) {
      if (option.isCorrect) {
        // Special message for Q3 (Kdramas)
        if (currentQ.id === 3) {
          setAnswers({ ...answers, [currentStep]: option.text });
          setShowKdramaNotification(true);
          return;
        }

        // Correct!
        setAnswers({ ...answers, [currentStep]: option.text });
        if (currentStep < questions.length - 1) {
          setTimeout(() => setCurrentStep(currentStep + 1), 300);
        }
      } else {
        // Wrong!
        if (lives > 1) {
          setLives(lives - 1);
          alert("Wrong answer! 💔 -1 Life");
        } else {
          setLives(0);
          setGameOver(true);
        }
      }
    }
  };

  const handleStarRate = (rating) => {
    if (rating === 5) {
      setTimeout(() => {
        // Advance to next (Valentine)
        setCurrentStep(currentStep + 1);
      }, 1000);
    }
  };

  const handleValentineAnswer = (answer) => {
    setAnswers({ ...answers, 4: answer });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const restartGame = () => {
    setCurrentStep(0);
    setLives(5);
    setGameOver(false);
    setAnswers({});
    setShowKdramaNotification(false);
  };

  if (isSubmitted) {
    return <SuccessPage />;
  }

  if (gameOver) {
    return (
      <div className="glass-card">
        <h1>Game Over 💀</h1>
        <p>You ran out of lives!</p>
        <button className="btn-primary" onClick={restartGame} style={{ marginTop: '1rem' }}>
          Try Again 🔄
        </button>
      </div>
    );
  }

  const currentQ = questions[currentStep];
  const containerWidth = currentQ.type === 'image-row' ? '90vw' : '600px';

  return (
    <>
      <div style={{ position: 'fixed', top: '20px', right: '20px', fontSize: '1.5rem', zIndex: 100, background: 'rgba(255,255,255,0.5)', padding: '5px 10px', borderRadius: '10px' }}>
        Lives: {'❤️'.repeat(lives)}
      </div>

      <div style={{ width: '100%', maxWidth: containerWidth, transition: 'max-width 0.5s ease' }}>
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep < 5 ? (
              <QuestionCard question={currentQ.question}>

                {/* Text MCQs (Q1) */}
                {currentQ.type === 'text' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {currentQ.options.map((option, idx) => (
                      <button
                        key={idx}
                        className="btn-secondary"
                        onClick={() => handleAnswer(option)}
                        style={{ width: '100%' }}
                      >
                        {option.text}
                      </button>
                    ))}
                  </div>
                )}

                {/* Driver Images (Row Layout) */}
                {currentQ.type === 'image-row' && (
                  <div style={{ display: 'flex', flexDirection: 'row', gap: '5px', overflowX: 'auto' }}>
                    {currentQ.options.map((option, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleAnswer(option)}
                        style={{
                          cursor: 'pointer',
                          flex: '1',
                          minWidth: '80px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}
                      >
                        <div style={{
                          width: '100%',
                          height: '250px', // Tall portrait slots
                          borderRadius: '10px',
                          overflow: 'hidden',
                          border: '2px solid rgba(255,255,255,0.5)',
                          background: 'black', // Dark bg for contrast
                          marginBottom: '5px'
                        }}>
                          <img
                            src={option.img}
                            alt={option.text}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold', textAlign: 'center' }}>{option.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Kdrama Images (Grid Layout) */}
                {currentQ.type === 'image-grid' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    {currentQ.options.map((option, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleAnswer(option)}
                        style={{
                          cursor: 'pointer',
                          border: '2px solid rgba(255,255,255,0.5)',
                          borderRadius: '15px',
                          overflow: 'hidden',
                          background: 'white',
                          aspectRatio: '1/1', // Square tiles
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        <div style={{ flex: 1, overflow: 'hidden', background: '#000' }}>
                          <img
                            src={option.img}
                            alt={option.text}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        </div>
                        <div style={{ padding: '8px', fontSize: '0.9rem', fontWeight: 'bold', background: 'rgba(255,255,255,0.9)' }}>
                          {option.text}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Star Rating (Q4) */}
                {currentQ.type === 'star' && (
                  <StarRating onRate={handleStarRate} />
                )}

                {/* Valentine Question (Q5) */}
                {currentQ.type === 'valentine' && (
                  <div>
                    {!answers[4] ? (
                      <ValentineQuestion onAnswer={() => handleValentineAnswer('Yes')} />
                    ) : (
                      <div style={{ marginTop: '2rem' }}>
                        <h3>He said YES! ❤️</h3>
                        <button
                          className="btn-primary"
                          onClick={handleSubmit}
                          style={{ marginTop: '1rem', width: '100%', fontSize: '1.2rem', padding: '15px' }}
                        >
                          Click to finalize your answer 💌
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </QuestionCard>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Footer */}
      <div style={{ marginTop: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
        Question {currentStep + 1} of {questions.length}
      </div>

      {/* Kdrama Notification Interaction */}
      <AnimatePresence>
        {showKdramaNotification && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            style={{
              position: 'fixed',
              bottom: '30px',
              right: '30px',
              background: 'white',
              padding: '1.5rem',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '2px solid #ff4d6d'
            }}
          >
            <h3 style={{ marginBottom: '0.5rem', color: '#ff4d6d', fontFamily: "'Dancing Script', cursive", fontSize: '1.8rem' }}>Kubul Hai? 💍</h3>
            <p style={{ marginBottom: '1rem', fontStyle: 'italic' }}>(Kubul Hai, Kubul Hai, Kubul Hai!)</p>
            <button className="btn-primary" onClick={handleKdramaAdvance}>
              Forward 👉
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
