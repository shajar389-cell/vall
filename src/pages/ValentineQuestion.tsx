import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import FloatingHearts from '@/components/FloatingHearts';
import HeartConfetti from '@/components/HeartConfetti';
import RunawayButton from '@/components/RunawayButton';

const ValentineQuestion = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleYesClick = () => {
    setShowConfetti(true);
    setIsTransitioning(true);
    
    setTimeout(() => {
      navigate('/yes');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-rose-light/30 to-background relative overflow-hidden">
      <FloatingHearts />
      <HeartConfetti active={showConfetti} />
      
      <Card className={`
        w-full max-w-md mx-auto z-10
        bg-card/90 backdrop-blur-sm
        shadow-2xl border-primary/20
        transition-all duration-500
        ${isTransitioning ? 'scale-110 opacity-0' : 'animate-scale-in'}
      `}>
        <CardContent className="p-8 md:p-10 text-center">
          <div className="mb-6">
            <Heart className="w-16 h-16 mx-auto text-primary fill-primary animate-pulse-heart" />
          </div>
          
          <h1 className="font-script text-4xl md:text-5xl text-primary mb-4">
            Rafi
          </h1>
          
          <p className="font-serif text-xl md:text-2xl text-foreground mb-8 leading-relaxed">
            Will you be my Valentine?
          </p>
          
          <div className="space-y-4">
            <Button
              size="lg"
              onClick={handleYesClick}
              className="w-full text-lg py-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Yes 💕
            </Button>
            
            <RunawayButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ValentineQuestion;
