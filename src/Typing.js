import React, { useState, useEffect } from 'react';
import './Typing.css';

const Typing = ({ 
  text, 
  texts = [],
  speed = 100, 
  pauseDuration = 1000,
  onTypingComplete = () => {}
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  
  // Determine the current text to display
  const currentText = texts.length > 0 ? texts[currentTextIndex] : text;

  useEffect(() => {
    let timeout;
    
    if (isPaused) {
      // If paused, wait for a while before continuing
      timeout = setTimeout(() => {
        setIsPaused(false);
      }, pauseDuration);
    } else if (isDeleting) {
      // Deleting text effect
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1));
        }, speed / 2);
      } else {
        // After deletion is complete, switch to the next text or reset
        setIsDeleting(false);
        setCurrentIndex(0);
        
        if (texts.length > 0) {
          // If there are multiple texts, switch to the next one
          setCurrentTextIndex(prev => (prev + 1) % texts.length);
        } else {
          // If there is only one text, call the completion callback
          onTypingComplete();
        }
      }
    } else {
      // Typing effect
      if (currentIndex < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(prev => prev + currentText[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }, speed);
      } else {
        // After typing is complete, pause and then start deleting
        setIsPaused(true);
        setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, isPaused, currentText, speed, pauseDuration, onTypingComplete, texts, currentTextIndex]);

  return (
    <div className="typing-container">
      <span className="typing-text">{displayText}</span>
    </div>
  );
};

export default Typing;