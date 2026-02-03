import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotation: number;
}

const colors = [
  'hsl(350, 80%, 60%)',
  'hsl(350, 70%, 70%)',
  'hsl(0, 75%, 65%)',
  'hsl(350, 60%, 80%)',
  'hsl(45, 80%, 55%)',
];

interface HeartConfettiProps {
  active: boolean;
}

const HeartConfetti = ({ active }: HeartConfettiProps) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const pieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1,
        duration: 2 + Math.random() * 2,
        size: 15 + Math.random() * 25,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
      }));
      setConfetti(pieces);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          <Heart
            className="fill-current"
            style={{
              width: piece.size,
              height: piece.size,
              color: piece.color,
              transform: `rotate(${piece.rotation}deg)`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default HeartConfetti;
