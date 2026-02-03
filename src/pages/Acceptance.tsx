import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';

const Acceptance = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-rose-light/30 to-background relative overflow-hidden">
      <FloatingHearts />
      
      <div className="w-full max-w-lg mx-auto z-10 text-center">
        {/* Yay heading */}
        <div className="mb-8 opacity-0 animate-scale-in" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-gold" />
            <h1 className="font-script text-6xl md:text-7xl text-primary">
              Yay!
            </h1>
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-heart" />
          </div>
        </div>
        
        {/* Message */}
        <div 
          className="bg-card/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-2xl border border-primary/20 mb-8 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
        >
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed">
            Rafi, I'm truly honored to be your Valentine… and even more honored to be your man.
          </p>
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mt-4">
            Thank you for choosing me.
          </p>
          
          <div className="flex justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => (
              <Heart 
                key={i}
                className="w-5 h-5 text-primary fill-primary"
                style={{ 
                  animationDelay: `${i * 100}ms`,
                  animation: 'pulse-heart 1.5s ease-in-out infinite'
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Continue button */}
        <div 
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}
        >
          <Button
            size="lg"
            onClick={() => navigate('/letters')}
            className="text-lg py-6 px-8 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Read My Letters to You 💌
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Acceptance;
