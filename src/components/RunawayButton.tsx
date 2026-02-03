import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const messages = [
  "Nice try 😌 not happening.",
  "Nope… you're stuck with me 💞",
  "I'm not accepting that answer 👀",
  "Haha, try again 😘",
  "Not a chance, my love 💕",
  "You can't escape me 🥰",
];

const RunawayButton = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState(messages[0]);
  const [showMessage, setShowMessage] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const runAway = () => {
    if (!containerRef.current || !buttonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = buttonRef.current.getBoundingClientRect();
    
    const maxX = container.width - button.width - 20;
    const maxY = container.height - button.height - 20;
    
    let newX = Math.random() * maxX - maxX / 2;
    let newY = Math.random() * maxY - maxY / 2;
    
    // Ensure minimum distance from current position
    const minDistance = 100;
    if (Math.abs(newX - position.x) < minDistance) {
      newX = newX > 0 ? newX + minDistance : newX - minDistance;
    }
    if (Math.abs(newY - position.y) < minDistance) {
      newY = newY > 0 ? newY + minDistance : newY - minDistance;
    }
    
    // Keep within bounds
    newX = Math.max(-maxX / 2, Math.min(maxX / 2, newX));
    newY = Math.max(-maxY / 2, Math.min(maxY / 2, newY));
    
    setPosition({ x: newX, y: newY });
    
    // Show random message
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMessage);
    setShowMessage(true);
    
    setTimeout(() => setShowMessage(false), 1500);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-24 flex items-center justify-center"
    >
      <Button
        ref={buttonRef}
        variant="outline"
        size="lg"
        className="transition-all duration-300 ease-out border-primary/30 text-muted-foreground hover:border-primary hover:text-primary"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
        onMouseEnter={runAway}
        onTouchStart={runAway}
        onClick={(e) => {
          e.preventDefault();
          runAway();
        }}
      >
        No 🙈
      </Button>
      
      {showMessage && (
        <div 
          className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-card px-4 py-2 rounded-full shadow-lg animate-fade-in text-sm font-medium text-primary whitespace-nowrap"
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default RunawayButton;
