import { useState } from 'react';
import { Heart, ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PhotoCardProps {
  src?: string;
  alt: string;
  delay?: number;
}

const PhotoCard = ({ src, alt, delay = 0 }: PhotoCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={cn(
        "relative aspect-square rounded-2xl overflow-hidden",
        "bg-gradient-to-br from-rose-light to-secondary",
        "shadow-lg transition-all duration-300",
        "border border-primary/20",
        isHovered ? "shadow-xl scale-[1.02]" : ""
      )}>
        {src ? (
          <>
            <img
              src={src}
              alt={alt}
              className={cn(
                "w-full h-full object-cover transition-all duration-500",
                isLoaded ? "opacity-100" : "opacity-0",
                isHovered ? "scale-110" : "scale-100"
              )}
              onLoad={() => setIsLoaded(true)}
            />
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart className="w-12 h-12 text-primary/30 animate-pulse-heart" />
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
            <ImageIcon className="w-12 h-12 text-primary/40" />
            <p className="text-xs text-muted-foreground text-center">
              Add your photo here
            </p>
          </div>
        )}

        {/* Hover overlay */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent",
          "flex items-end justify-center pb-4",
          "transition-opacity duration-300",
          isHovered && src ? "opacity-100" : "opacity-0"
        )}>
          <Heart className="w-8 h-8 text-primary-foreground fill-primary-foreground animate-pulse-heart" />
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
