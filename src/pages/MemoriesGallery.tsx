import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PhotoCard from '@/components/PhotoCard';
import FloatingHearts from '@/components/FloatingHearts';
import memory1 from '@/assets/memory-1.jpeg';
import memory2 from '@/assets/memory-2.jpeg';
import memory3 from '@/assets/memory-3.jpeg';
import memory4 from '@/assets/memory-4.jpeg';
import memory5 from '@/assets/memory-5.jpeg';
import memory6 from '@/assets/memory-6.jpeg';

const photos = [
  { src: memory1, alt: 'Memory 1' },
  { src: memory2, alt: 'Memory 2' },
  { src: memory3, alt: 'Memory 3' },
  { src: memory4, alt: 'Memory 4' },
  { src: memory5, alt: 'Memory 5' },
  { src: memory6, alt: 'Memory 6' },
];

const MemoriesGallery = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-background via-rose-light/30 to-background relative overflow-hidden">
      <FloatingHearts />
      
      {/* Home Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-4 left-4 z-50 bg-card/90 backdrop-blur-sm p-3 rounded-full shadow-lg border border-primary/20 hover:scale-110 transition-transform duration-300"
        aria-label="Go to home"
      >
        <Heart className="w-6 h-6 text-primary fill-primary" />
      </button>
      
      <div className="w-full max-w-4xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-10 opacity-0 animate-fade-in" style={{ animationFillMode: 'forwards' }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <h1 className="font-script text-4xl md:text-5xl text-primary">
              Us, Through My Eyes
            </h1>
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </div>
        </div>
        
        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {photos.map((photo, index) => (
            <PhotoCard
              key={index}
              src={photo.src}
              alt={photo.alt}
              delay={200 + index * 100}
            />
          ))}
        </div>
        
        {/* Footer */}
        <div 
          className="text-center opacity-0 animate-fade-in"
          style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
        >
          <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl border border-primary/20 inline-block">
            <p className="font-serif text-lg md:text-xl text-foreground italic">
              "Every picture holds a piece of my heart."
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {[...Array(3)].map((_, i) => (
                <Heart 
                  key={i}
                  className="w-5 h-5 text-primary fill-primary animate-pulse-heart"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
          
          <p className="mt-8 text-muted-foreground text-sm">
            Made with 💕 for you, Rafi
          </p>
        </div>
      </div>
    </div>
  );
};

export default MemoriesGallery;
