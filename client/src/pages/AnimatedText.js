import React, { useState, useEffect } from 'react';
import './AnimatedText.css'; // Use your actual CSS file name

const AnimatedText = () => {
  const fullText = "I'm a real estate photo editor";
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseBeforeDelete = 1500;
    const pauseBeforeType = 1000;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing mode
        if (index < fullText.length) {
          setDisplayedText(fullText.substring(0, index + 1));
          setIndex(index + 1);
        } else {
          // Finished typing, wait before deleting
          setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
        }
      } else {
        // Deleting mode
        if (index > 0) {
          setDisplayedText(fullText.substring(0, index - 1));
          setIndex(index - 1);
        } else {
          // Finished deleting, wait before retyping
          setIsDeleting(false);
        }
      }
    }, isDeleting && index === 0 ? pauseBeforeType : typingSpeed);

    return () => clearTimeout(timer);
  }, [index, isDeleting, fullText]);

  return (
    <div className="description-heading">
      {displayedText}
      <span className="cursor">|</span>
    </div>
  );
};

export default AnimatedText;
