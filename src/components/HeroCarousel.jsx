import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

const BANNERS = [
  {
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    title: 'Up to 40% Off AuraSound Audio',
    subtitle: 'Experience true immersion with active noise cancelling headphones, speakers, and sound systems.',
    cta: 'Shop Audio Deals',
    category: 'electronics'
  },
  {
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&auto=format&fit=crop&q=80',
    title: 'Modernize Your Living Space',
    subtitle: 'Discover smart kitchen appliances, sleek furniture, and ambient LED fixtures.',
    cta: 'Explore Home & Kitchen',
    category: 'home'
  },
  {
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80',
    title: 'Unveil Your Summer Style',
    subtitle: 'Classic aviators, genuine leather, running footwear, and dynamic travel gear.',
    cta: 'Browse Fashion Picks',
    category: 'fashion'
  },
  {
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=1600&auto=format&fit=crop&q=80',
    title: 'Smart Home Automation Essentials',
    subtitle: 'Turn on the lights, cue the music, and check the front door with smart voice assistant speakers.',
    cta: 'View Smart Home Deals',
    category: 'home'
  }
];

export default function HeroCarousel({ setSelectedCategory }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === 0 ? BANNERS.length - 1 : prev - 1));
    startTimer();
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    startTimer();
  };

  return (
    <div 
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
      style={{
        position: 'relative',
        width: '100%',
        height: '420px',
        backgroundColor: '#000',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
      onClick={() => setSelectedCategory(BANNERS[currentSlide].category)}
    >
      {/* Slides Container */}
      <div style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        position: 'relative'
      }}>
        {BANNERS.map((banner, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              backgroundImage: `url(${banner.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'flex-start',
              padding: '60px 8%'
            }}
          >
            {/* Banner Text overlay */}
            <div 
              className="glass-panel"
              style={{
                maxWidth: '560px',
                padding: '24px 32px',
                borderRadius: 'var(--border-radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                color: 'var(--text-primary)',
                animation: index === currentSlide ? 'fadeIn 0.6s ease-out' : 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCategory(banner.category);
              }}
            >
              <h2 style={{ fontSize: '28px', fontWeight: '800', lineHeight: 1.2 }}>{banner.title}</h2>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{banner.subtitle}</p>
              <button 
                className="yellow-button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: 'fit-content',
                  marginTop: '6px',
                  padding: '10px 20px',
                  fontSize: '14px'
                }}
              >
                <ShoppingBag size={16} />
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={handlePrev}
        className="carousel-arrow"
        style={{
          position: 'absolute',
          top: '40%',
          left: '20px',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          color: 'white',
          padding: '12px',
          borderRadius: 'var(--border-radius-sm)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <ChevronLeft size={28} />
      </button>

      <button 
        onClick={handleNext}
        className="carousel-arrow"
        style={{
          position: 'absolute',
          top: '40%',
          right: '20px',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          color: 'white',
          padding: '12px',
          borderRadius: 'var(--border-radius-sm)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <ChevronRight size={28} />
      </button>

      {/* Slide Indicators */}
      <div style={{
        position: 'absolute',
        bottom: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '8px',
        zIndex: 10
      }}>
        {BANNERS.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide(index);
              startTimer();
            }}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: index === currentSlide ? 'var(--amazon-yellow)' : 'rgba(255, 255, 255, 0.4)',
              transition: 'background-color 0.3s'
            }}
          />
        ))}
      </div>

      {/* Bottom Fade Gradient Overlay */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100px',
        background: 'linear-gradient(to top, var(--background-base), transparent)',
        pointerEvents: 'none'
      }} />

      <style>{`
        .carousel-arrow:hover {
          background-color: rgba(255, 255, 255, 0.5) !important;
          color: black !important;
        }
      `}</style>
    </div>
  );
}
