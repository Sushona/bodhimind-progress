/**
 * Hero Component - Enhanced 3D with bigger temple and visible steps
 * @module components/landing/Hero
 */

import React, { useRef, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  Float, 
  Sphere, 
  MeshDistortMaterial, 
  Sparkles,
  OrbitControls 
} from '@react-three/drei';
import { GiLotus } from 'react-icons/gi';
import { FaArrowRight, FaLeaf } from 'react-icons/fa';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom'; // Import Link for client-side routing

gsap.registerPlugin(ScrollTrigger);

const scrollState = { progress: 0 };

/** BIGGER Stone pavers with more detail */
const Path = () => {
  const stones = useMemo(() => {
    return [...Array(20)].map((_, i) => {
      const z = -i * 1.8;
      const sway = Math.sin(i * 0.5) * 0.5;
      const size = 1.2 - i * 0.025;
      return { x: sway, z, scale: size, rotation: Math.random() * 0.2 };
    });
  }, []);
  
  return (
    <group>
      {stones.map((s, i) => (
        <mesh 
          key={i} 
          position={[s.x, -1.95, s.z]} 
          rotation={[-Math.PI / 2, 0, s.rotation]} 
          scale={s.scale}
        >
          <circleGeometry args={[1.2, 12]} />
          <meshStandardMaterial color="#8B7355" roughness={0.9} metalness={0.1} />
        </mesh>
      ))}
      {/* Ground - Dark for contrast */}
      <mesh position={[0, -2.1, -14]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#0D1B2A" roughness={1} />
      </mesh>
    </group>
  );
};

/** BIGGER Stupa - More visible */
const Stupa = () => {
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y = -1.2 + Math.sin(clock.getElapsedTime() * 0.2) * 0.15;
    }
  });
  
  return (
    <group ref={groupRef} position={[0, -1.2, -28]}>
      {/* Base - Bigger */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[4.5, 5.0, 0.8, 12]} />
        <meshStandardMaterial color="#8B6D4A" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[3.5, 4.0, 0.6, 12]} />
        <meshStandardMaterial color="#9A7A52" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[2.8, 3.2, 0.5, 12]} />
        <meshStandardMaterial color="#A88B6A" roughness={0.7} />
      </mesh>
      
      {/* Dome - Bigger and glowing */}
      <Sphere args={[2.8, 48, 48]} position={[0, 3.0, 0]}>
        <MeshDistortMaterial 
          color="#C9A227" 
          metalness={0.6} 
          roughness={0.3} 
          distort={0.06} 
          speed={0.5}
          emissive="#C9A227"
          emissiveIntensity={0.1}
        />
      </Sphere>
      
      {/* Harmika - Bigger */}
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[1.6, 1.0, 1.6]} />
        <meshStandardMaterial color="#7A2E33" roughness={0.5} metalness={0.2} />
      </mesh>
      
      {/* Buddha Eyes - More visible */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((r, i) => (
        <group key={i} position={[Math.sin(r) * 1.2, 4.8, Math.cos(r) * 1.2]} rotation={[0, r, 0]}>
          <mesh position={[0, 0.3, 0.2]}>
            <planeGeometry args={[0.8, 0.3]} />
            <meshStandardMaterial color="#F7F1E6" emissive="#F7F1E6" emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[-0.25, 0.3, 0.2]}>
            <circleGeometry args={[0.12, 8]} />
            <meshStandardMaterial color="#10162B" />
          </mesh>
          <mesh position={[0.25, 0.3, 0.2]}>
            <circleGeometry args={[0.12, 8]} />
            <meshStandardMaterial color="#10162B" />
          </mesh>
          <mesh position={[0, 0.1, 0.2]}>
            <circleGeometry args={[0.06, 8]} />
            <meshStandardMaterial color="#10162B" />
          </mesh>
        </group>
      ))}
      
      {/* Spire - Taller */}
      <mesh position={[0, 6.5, 0]}>
        <coneGeometry args={[0.4, 2.0, 8]} />
        <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} emissive="#C9A227" emissiveIntensity={0.2} />
      </mesh>
      
      {/* Golden orb - Bigger */}
      <Sphere args={[0.35, 16, 16]} position={[0, 7.8, 0]}>
        <meshStandardMaterial 
          color="#E8C766" 
          metalness={1} 
          roughness={0.1} 
          emissive="#E8C766" 
          emissiveIntensity={0.5} 
        />
      </Sphere>

      {/* Glow effect around stupa */}
      <Sphere args={[3.5, 32, 32]} position={[0, 3.0, 0]}>
        <meshStandardMaterial 
          color="#C9A227" 
          transparent 
          opacity={0.05} 
          emissive="#C9A227" 
          emissiveIntensity={0.3}
        />
      </Sphere>
    </group>
  );
};

/** Prayer flags with more visibility */
const PrayerFlagLine = ({ z }) => {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#FF6B6B'];
  const flags = useMemo(() => [...Array(11)].map((_, i) => ({
    x: -4 + (i / 10) * 8,
    sag: Math.sin((i / 10) * Math.PI) * 0.6,
    color: colors[i % colors.length],
    scale: 0.8 + Math.sin(i * 0.5) * 0.2,
  })), []);
  
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.05) * 0.02;
    }
  });
  
  return (
    <group ref={groupRef} position={[0, 4.5, z]}>
      {flags.map((f, i) => (
        <mesh key={i} position={[f.x, -f.sag, 0]} rotation={[0.15, 0, 0.02]} scale={f.scale}>
          <planeGeometry args={[0.6, 0.4]} />
          <meshStandardMaterial color={f.color} side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
};

/** Lotus flowers in foreground */
const LotusPond = () => {
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });
  
  return (
    <group ref={groupRef} position={[0, -1.9, 5]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4, 48]} />
        <meshStandardMaterial color="#0D1B2A" metalness={0.3} roughness={0.2} />
      </mesh>
      {[[-1.5, 0, 0.5], [0.8, 0, -1.0], [1.8, 0, 1.2], [-0.6, 0, 1.5], [0, 0, -1.8]].map((p, i) => (
        <Float key={i} speed={0.8 + i * 0.15} floatIntensity={0.3} rotationIntensity={0.1}>
          <group position={p} scale={0.6 + Math.random() * 0.2}>
            {[...Array(8)].map((_, j) => {
              const a = (j / 8) * Math.PI * 2;
              return (
                <mesh key={j} position={[Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35]} rotation={[0.3, -a, 0]} scale={[0.3, 0.15, 0.5]}>
                  <sphereGeometry args={[0.5, 8, 8]} />
                  <meshStandardMaterial color={['#FFB6C1', '#FFD1DC', '#FFE4E1', '#FFF0F5'][j % 4]} roughness={0.3} transparent opacity={0.8} />
                </mesh>
              );
            })}
            <mesh position={[0, 0.08, 0]}>
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshStandardMaterial color="#C9A227" emissive="#C9A227" emissiveIntensity={0.3} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
};

/** Camera movement with scroll */
const ScrollCamera = () => {
  useFrame(({ camera }) => {
    const p = scrollState.progress;
    const eased = p * p * (3 - 2 * p);
    camera.position.set(
      Math.sin(eased * 1.5) * 0.8, 
      3.5 - eased * 2.0, 
      13 - eased * 30
    );
    camera.lookAt(0, 0.5 - eased * 0.5, -20);
  });
  return null;
};

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const scrollRef = useRef(null);
  const floatingElementsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 60, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 1.2 }
    )
    .fromTo(subtitleRef.current, 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 1 }, 
      '-=0.6'
    )
    .fromTo(buttonRef.current, 
      { opacity: 0, scale: 0.8, y: 20 }, 
      { opacity: 1, scale: 1, y: 0, duration: 0.8 }, 
      '-=0.4'
    )
    .fromTo(scrollRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 0.8, y: 0, duration: 0.8 }, 
      '-=0.2'
    );

    gsap.to(floatingElementsRef.current, {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1
    });

    const st = ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.8,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
        const opacity = 1 - Math.pow(self.progress, 1.5) * 1.8;
        gsap.to('.hero-content', { 
          opacity: Math.max(0, opacity), 
          duration: 0.1,
          y: self.progress * 80
        });
      },
    });
    
    return () => {
      st.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="hero-section relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 z-0 bg-linear-to-b from-[#0D1B2A]/90 via-[#1C2541]/80 to-[#0D1B2A]/95" />
      
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 3.5, 13], fov: 50 }}>
          <fog attach="fog" args={['#0D1B2A', 8, 35]} />
          <ambientLight intensity={0.4} color="#C9A227" />
          <pointLight position={[0, 10, -20]} intensity={1.5} color="#E8C766" />
          <pointLight position={[-8, 3, 0]} intensity={0.4} color="#7A2E33" />
          <pointLight position={[8, 0, 5]} intensity={0.3} color="#4A6FA5" />

          <Suspense fallback={null}>
            <Environment preset="night" />
            <Path />
            <Stupa />
            <PrayerFlagLine z={-8} />
            <PrayerFlagLine z={-18} />
            <LotusPond />
            <Sparkles 
              count={250} 
              scale={[25, 10, 60]} 
              size={0.2} 
              speed={0.2} 
              color="#C9A227"
              opacity={0.5}
            />
            <ScrollCamera />
          </Suspense>
        </Canvas>
      </div>

      <div className="hero-content relative z-10 flex flex-col items-center justify-center h-full text-white px-4 text-center translate-y-8">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-bodhi-gold to-transparent shadow-lg shadow-bodhi-gold/30" />

        <div ref={floatingElementsRef} className="absolute top-20 right-10 opacity-40 hidden lg:block">
          <GiLotus size={56} className="text-bodhi-gold" />
        </div>
        <div className="absolute bottom-20 left-10 opacity-30 hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
          <FaLeaf size={40} className="text-bodhi-gold" />
        </div>

        <div ref={titleRef} className="mb-5">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-wide">
            <span className="text-bodhi-gold drop-shadow-[0_0_30px_rgba(201,162,39,0.3)]">Bodhi</span>
            <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"> Mind</span>
          </h1>
          <div className="flex justify-center items-center gap-6 mt-7">
            <span className="w-16 h-px bg-linear-to-r from-transparent to-bodhi-gold" />
            <span className="text-bodhi-gold text-sm tracking-[0.3em] uppercase font-light">
              Where Every Step Tells a Story
            </span>
            <span className="w-16 h-px bg-linear-to-l from-transparent to-bodhi-gold" />
          </div>
        </div>

        <div ref={subtitleRef} className="max-w-2xl mb-10">
          <p className="text-lg md:text-xl text-bodhi-gold/90 leading-relaxed drop-shadow-[0_0_20px_rgba(201,162,39,0.15)]">
            Every step on the path to Lumbini tells a story. 
            <span className="block text-white/70 text-base mt-2">
              Begin your spiritual journey today.
            </span>
          </p>
        </div>

        <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4">
          {/* Changed from <a href="/journey"> to <Link to="/signup"> */}
          <Link 
            to="/signup" 
            className="group relative px-8 py-3.5 bg-bodhi-gold text-bodhi-navy-deep rounded-full font-semibold hover:bg-white transition-all duration-300 overflow-hidden shadow-lg shadow-bodhi-gold/30 hover:shadow-bodhi-gold/50 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Begin Your Journey
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <span className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
          
          {/* Changed from <a href="#features"> to <Link to="/login"> */}
          <Link 
            to="/login" 
            className="px-8 py-3.5 border border-bodhi-gold/40 text-white rounded-full hover:bg-bodhi-gold/10 hover:border-bodhi-gold transition-all duration-300 backdrop-blur-sm hover:scale-105"
          >
            Sign In
          </Link>
        </div>

        <div ref={scrollRef} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-bodhi-cream/50">
            Scroll to explore
          </span>
          <div className="w-5 h-9 border-2 border-white/20 rounded-full flex justify-center relative">
            <div className="absolute inset-0 rounded-full border border-bodhi-gold/20 animate-ping" />
            <div className="w-1.5 h-2.5 bg-bodhi-gold rounded-full animate-bounce mt-1.5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;