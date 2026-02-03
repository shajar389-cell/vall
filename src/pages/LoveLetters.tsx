import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoveLetterEnvelope from '@/components/LoveLetterEnvelope';
import FloatingHearts from '@/components/FloatingHearts';

const letters = [
  {
    title: "The First Time I Saw You",
    content: "I still remember the first time we met at Square Mall. I saw you from two floors above, and for a moment everything felt unreal. You looked so stunning that I actually got nervous and hid in the washroom because I didn't know how to act around you. That was the exact moment I realized you were different."
  },
  {
    title: "When I Fell Deeper",
    content: "The second time we met is something I still reminisce about. I remember your eyes so clearly — the way they spoke without words. Every little detail of that day stayed with me, and without even realizing it, I was already falling deeper for you."
  },
  {
    title: "Us, Always",
    content: "I don't just love you for moments, I love you for a lifetime. I want to be with you, marry you, build a peaceful life with you, and grow old by your side. You're not just my love, Rafi — you're my future."
  }
];

const LoveLetters = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-background via-rose-light/30 to-background relative overflow-hidden">
      <FloatingHearts />
      
      <div className="w-full max-w-2xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-10 opacity-0 animate-fade-in" style={{ animationFillMode: 'forwards' }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <h1 className="font-script text-4xl md:text-5xl text-primary">
              My Letters to You
            </h1>
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </div>
          <p className="text-muted-foreground font-serif">
            Tap each envelope to read my heart
          </p>
        </div>
        
        {/* Letters */}
        <div className="space-y-6 mb-12">
          {letters.map((letter, index) => (
            <LoveLetterEnvelope
              key={index}
              title={letter.title}
              content={letter.content}
              delay={300 + index * 200}
            />
          ))}
        </div>
        
        {/* Continue button */}
        <div 
          className="text-center opacity-0 animate-fade-in"
          style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}
        >
          <Button
            size="lg"
            onClick={() => navigate('/gallery')}
            className="text-lg py-6 px-8 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
          >
            Our Memories 
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            📸
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoveLetters;
