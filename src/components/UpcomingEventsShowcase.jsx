import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';

const eventsData = [
  {
    title: 'AI & Machine Learning Workshop',
    category: 'Workshop',
    date: 'Sept 12, 2026',
    time: '1:30 PM - 4:30 PM IST',
    venue: 'Turing Lab, CSE Block',
    description: 'Learn parameter-efficient fine-tuning (PEFT), LoRA weights mapping, and model quantizations.',
    status: 'Open',
    targetTime: new Date('2026-09-12T13:30:00').getTime(),
    color: '#F6C64B'
  },
  {
    title: '24-Hour Hackathon from Scratch',
    category: 'Hackathon',
    date: 'Nov 14, 2026',
    time: '9:00 AM onwards',
    venue: 'Seminar Hall, SVCE',
    description: 'Build neural network architectures and backprop engines from scratch using pure NumPy.',
    status: 'Closing Soon',
    targetTime: new Date('2026-11-14T09:00:00').getTime(),
    color: '#F6C64B'
  },
  {
    title: 'GenAI & LLM Bootcamp',
    category: 'Bootcamp',
    date: 'Dec 05, 2026',
    time: '10:00 AM - 5:00 PM IST',
    venue: 'Computing Lab 3, SVCE',
    description: 'Master RAG architectures, model embeddings, semantic caching, and AI agents pipelines.',
    status: 'Coming Soon',
    targetTime: new Date('2026-12-05T10:00:00').getTime(),
    color: '#F6C64B'
  },
  {
    title: 'Industry Expert Guest Lecture',
    category: 'Guest Lecture',
    date: 'Jan 22, 2027',
    time: '2:00 PM - 4:00 PM IST',
    venue: 'Video Conference Room',
    description: 'A special lecture on Reinforcement Learning from Human Feedback (RLHF) and AI safety boundaries.',
    status: 'Coming Soon',
    targetTime: new Date('2027-01-22T14:00:00').getTime(),
    color: '#F6C64B'
  },
  {
    title: 'Project Expo & Research Showcase',
    category: 'Competition',
    date: 'Feb 18, 2027',
    time: '9:00 AM - 4:00 PM IST',
    venue: 'Main Auditorium, SVCE',
    description: 'Present your student-run research papers, system prototypes, and custom AI agent projects.',
    status: 'Coming Soon',
    targetTime: new Date('2027-02-18T09:00:00').getTime(),
    color: '#F6C64B'
  }
];

const EventBannerSVG = ({ category, index }) => {
  const pId = index % 3;
  return (
    <div className="w-full h-32 md:h-36 rounded-xl overflow-hidden relative bg-[#09090b]/80 border border-white/10 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#0b0b0d] to-[rgba(246,198,75,0.06)]" />
      <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        {pId === 0 && (
          <>
            <circle cx="50" cy="50" r="3" fill="#F6C64B" />
            <circle cx="100" cy="30" r="4" fill="#F6C64B" />
            <circle cx="150" cy="60" r="3" fill="#F6C64B" />
            <line x1="50" y1="50" x2="100" y2="30" stroke="rgba(246,198,75,0.3)" strokeWidth="1" />
            <line x1="100" y1="30" x2="150" y2="60" stroke="rgba(246,198,75,0.3)" strokeWidth="1" />
            <path d="M 0,80 Q 50,40 100,80 T 200,80" stroke="rgba(246,198,75,0.15)" strokeWidth="1.5" fill="none" />
          </>
        )}
        {pId === 1 && (
          <>
            <rect x="30" y="20" width="40" height="40" stroke="rgba(246,198,75,0.2)" fill="none" />
            <rect x="130" y="40" width="40" height="40" stroke="rgba(246,198,75,0.2)" fill="none" />
            <line x1="70" y1="40" x2="130" y2="60" stroke="rgba(246,198,75,0.25)" strokeWidth="1" />
            <text x="10" y="90" fill="#F6C64B" fontSize="7" fontFamily="monospace">KNOW-I // NEURAL_SYS</text>
          </>
        )}
        {pId === 2 && (
          <>
            <circle cx="100" cy="50" r="25" stroke="rgba(246,198,75,0.2)" strokeWidth="1" fill="none" />
            <circle cx="100" cy="50" r="15" stroke="rgba(246,198,75,0.12)" strokeWidth="1" fill="none" />
            <polygon points="100,10 130,50 100,90 70,50" stroke="rgba(246,198,75,0.1)" fill="none" />
          </>
        )}
      </svg>
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#F6C64B]/15 text-accentBlue text-[10px] font-bold uppercase tracking-wider border border-[#F6C64B]/20">
        {category}
      </span>
    </div>
  );
};

const CountdownTimer = ({ targetTime }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetTime - now;
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
        return;
      }
      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft({ days: d, hours: h, minutes: m });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 60000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div className="flex gap-2.5">
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold font-display text-white">{pad(timeLeft.days)}</span>
        <span className="text-[9px] uppercase tracking-wider text-textMuted font-medium">Days</span>
      </div>
      <span className="text-lg font-bold text-accentBlue/60">:</span>
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold font-display text-white">{pad(timeLeft.hours)}</span>
        <span className="text-[9px] uppercase tracking-wider text-textMuted font-medium">Hours</span>
      </div>
      <span className="text-lg font-bold text-accentBlue/60">:</span>
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold font-display text-white">{pad(timeLeft.minutes)}</span>
        <span className="text-[9px] uppercase tracking-wider text-textMuted font-medium">Mins</span>
      </div>
    </div>
  );
};

export default function UpcomingEventsShowcase() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const sliderRef = useRef(null);

  // Background Particles Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;
    let width = (canvas.width = canvas.offsetWidth || 400);
    let height = (canvas.height = canvas.offsetHeight || 400);

    const particles = [];
    const count = 30;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle lines
      ctx.strokeStyle = 'rgba(246, 198, 75, 0.04)';
      ctx.lineWidth = 0.6;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      ctx.fillStyle = 'rgba(246, 198, 75, 0.18)';
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Slide Animation trigger
  const slideNext = () => {
    if (isHovered) return;
    const nextIdx = (index + 1) % eventsData.length;

    const currentCard = sliderRef.current;
    if (!currentCard) return;

    // Smooth GSAP slide & fade transition
    gsap.to(currentCard, {
      y: -30,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.in',
      onComplete: () => {
        setIndex(nextIdx);
        gsap.fromTo(currentCard, 
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }
        );
      }
    });
  };

  useEffect(() => {
    const timer = setInterval(slideNext, 4000);
    return () => clearInterval(timer);
  }, [index, isHovered]);

  // Card Parallax Tilt Effect
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Smooth 3D tilt rotation
    gsap.to(card, {
      rotateX: -y * 0.04,
      rotateY: x * 0.04,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out'
    });
  };

  const currentEvent = eventsData[index];

  return (
    <div
      className="relative w-full h-[36rem] lg:h-[42rem] flex items-center justify-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{ perspective: 1000 }}
    >
      {/* Background canvas of floating particles & network lines */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl" />

      {/* Behind Ambient golden glow */}
      <div className="absolute w-[24rem] h-[24rem] rounded-full bg-[rgba(246,198,75,0.04)] blur-[120px] pointer-events-none" />

      {/* Main Glassmorphic Sliding Card */}
      <div
        ref={cardRef}
        className="w-[20rem] sm:w-[24rem] p-6 rounded-3xl bg-[#09090b]/80 backdrop-blur-xl border border-white/5 shadow-[0_30px_100px_rgba(0,0,0,0.6)] relative overflow-hidden transition-all duration-300 hover:border-accentBlue/25 hover:shadow-[0_30px_100px_rgba(246,198,75,0.06)] animate-float"
        style={{ transformStyle: 'preserve-3d', transform: 'translate3d(0,0,0)' }}
      >
        {/* Golden sweep reflection line */}
        <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden rounded-3xl">
          <div className="w-[150%] h-full bg-gradient-to-r from-transparent via-[#F6C64B]/10 to-transparent skew-x-[-30deg] translate-x-[-150%] animate-light-sweep" />
        </div>

        {/* Content Slider container */}
        <div ref={sliderRef} className="space-y-4 relative z-10">
          {/* Banner Graphic */}
          <EventBannerSVG category={currentEvent.category} index={index} />

          {/* Heading */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F6C64B] bg-[#F6C64B]/10 px-2 py-0.5 rounded border border-[#F6C64B]/10">
                {currentEvent.status}
              </span>
              <CountdownTimer targetTime={currentEvent.targetTime} />
            </div>
            <h3 className="text-lg md:text-xl font-bold font-display text-white leading-tight">
              {currentEvent.title}
            </h3>
          </div>

          {/* Date, Time, Venue Info list */}
          <div className="space-y-1.5 text-xs text-textMuted border-t border-white/5 pt-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-accentBlue" />
              <span>{currentEvent.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-accentBlue" />
              <span>{currentEvent.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-accentBlue" />
              <span>{currentEvent.venue}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-textMuted leading-relaxed line-clamp-3">
            {currentEvent.description}
          </p>

          {/* Action CTA Register Button */}
          <a
            href="#join"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accentBlue text-bgDark text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-bgDark transition-all duration-300 shadow-[0_0_15px_rgba(246,198,75,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            Register Now
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-1.5 mt-5">
          {eventsData.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => {
                setIndex(dotIdx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === dotIdx ? 'w-4 bg-accentBlue' : 'w-1.5 bg-white/20'
              }`}
              aria-label={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
