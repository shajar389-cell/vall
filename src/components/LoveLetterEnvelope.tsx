import { useState } from 'react';
import { Heart, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoveLetterEnvelopeProps {
  title: string;
  content: string;
  delay?: number;
}

const LoveLetterEnvelope = ({ title, content, delay = 0 }: LoveLetterEnvelopeProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="w-full opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative cursor-pointer transition-all duration-500 ease-out",
          "bg-gradient-to-br from-rose-light to-card",
          "rounded-2xl shadow-lg hover:shadow-xl",
          "border border-primary/20",
          "overflow-hidden",
          isOpen ? "pb-4" : ""
        )}
      >
        {/* Envelope Top (Flap) */}
        <div
          className={cn(
            "relative h-20 bg-gradient-to-b from-primary/20 to-rose-light",
            "flex items-center justify-center",
            "transition-all duration-500",
            "border-b border-primary/10"
          )}
          style={{
            clipPath: isOpen 
              ? "polygon(0 0, 50% 0, 100% 0, 100% 100%, 0 100%)"
              : "polygon(0 0, 50% 60%, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <div className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
            "transition-all duration-300",
            isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
          )}>
            <Mail className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Envelope Body */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-primary fill-primary" />
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {title}
            </h3>
          </div>

          <div className={cn(
            "transition-all duration-500 ease-out overflow-hidden",
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          )}>
            <p className="text-muted-foreground leading-relaxed italic text-sm md:text-base">
              "{content}"
            </p>
          </div>

          {!isOpen && (
            <p className="text-primary text-sm font-medium animate-bounce-subtle">
              Tap to open 💌
            </p>
          )}
        </div>

        {/* Decorative seal */}
        <div className={cn(
          "absolute -right-3 -bottom-3 w-16 h-16 rounded-full",
          "bg-gradient-to-br from-primary to-accent",
          "flex items-center justify-center shadow-lg",
          "transition-all duration-300",
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        )}>
          <Heart className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
        </div>
      </div>
    </div>
  );
};

export default LoveLetterEnvelope;
