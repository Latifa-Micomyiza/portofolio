import React, { useEffect, useState } from 'react';

interface Props {
  text: string[]; // Changed from string to string[]
  delay?: number;
  className?: string;
}

const TypewriterEffect: React.FC<Props> = ({ text, delay = 150, className = '' }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = text[textIndex];
    if (charIndex < current.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + current.charAt(charIndex));
        setCharIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setCharIndex(0);
        setTextIndex((prev) => (prev + 1) % text.length);
      }, 2000); // Pause before switching
      return () => clearTimeout(timeout);
    }
  }, [charIndex, textIndex, text, delay]);

  return <span className={className}>{displayedText}|</span>;
};

export default TypewriterEffect;
