import React, { useEffect, useRef } from 'react';
import { GiPathDistance, GiCompass, GiBookmark, GiLotus } from 'react-icons/gi';
import { FaLeaf, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PathPreview = () => {
  const titleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);

  const steps = [
    {
      icon: <GiCompass className="text-3xl" />,
      title: 'GPS Guide',
      description: 'Walk and listen to stories at each sacred site',
      color: 'bg-bodhi-gold',
    },
    {
      icon: <GiBookmark className="text-3xl" />,
      title: 'Passport',
      description: 'Collect digital stamps as you explore',
      color: 'bg-bodhi-maroon',
    },
    {
      icon: <FaLeaf className="text-3xl" />,
      title: 'Explore',
      description: 'Discover local guides, homestays, and shops',
      color: 'bg-bodhi-navy',
    },
    {
      icon: <GiLotus className="text-3xl" />,
      title: 'Reflect',
      description: 'Join meditation sessions and offer dana',
      color: 'bg-bodhi-gold-light',
    },
  ];

  useEffect(() => {
    
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.1,
        }
      );
    });

    
    gsap.fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
        delay: 0.4,
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="py-20 px-4 bg-bodhi-navy-deep">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="inline-block px-4 py-1 bg-bodhi-gold/10 border border-bodhi-gold/20 rounded-full mb-4">
            <span className="text-bodhi-gold text-sm font-medium">The Pilgrim's Path</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Your Journey Awaits
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Walk the sacred path, discover hidden stories, and connect with Lumbini's spiritual heritage.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-bodhi-gold/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center text-white mb-4 transition-transform duration-300 group-hover:scale-110`}>
                {step.icon}
              </div>
              <h3 className="text-white font-serif text-lg mb-2">{step.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        
        <div ref={ctaRef} className="text-center mt-12">
          <Link
            to="/journey"
            className="inline-flex items-center gap-2 px-8 py-3 bg-bodhi-gold text-bodhi-navy-deep rounded-full font-semibold hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg shadow-bodhi-gold/20"
          >
            <GiPathDistance />
            Begin Your Pilgrimage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PathPreview;