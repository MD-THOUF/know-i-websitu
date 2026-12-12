import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar, Clock, MapPin, ChevronRight,
  ChevronLeft, Zap, Radio, BookOpen, Users, X, History
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// PAST EVENTS (previous academic year 2025-26)
// ─────────────────────────────────────────────────────────────────────────────
const PAST_EVENTS = [
  {
    id: 'p1', title: 'INAUGURATION CEREMONY 2025-26', category: 'Seminar',
    date: '19 Aug 2025', time: '9:00 AM – 12:00 PM IST',
    venue: 'Library Seminar Hall',
    description: 'Official inauguration ceremony of the KNOW-I AI & ML Research Club for the academic year 2025-26, highlighting the annual agenda and research milestones.',
    pattern: 0,
    coverImage: '/Events/inaugration1.jpeg',
    galleryImages: ['/Events/inaugration1.jpeg', '/Events/inaugration.jpeg', '/Events/inaugration2.jpeg'],
  },
  {
    id: 'p2', title: 'NEURONEXUS', category: 'Hackathon',
    date: '11 Oct 2025 – 12 Oct 2025', time: '9:00 AM (Day 1) to 3:30 PM (Day 2)',
    venue: 'YuniQ, TICEL Bio-Park, Taramani',
    description: 'Our Ideathon, where students brainstorm innovative ML-driven products and present an end-to-end business pitch. The event gives participants the opportunity to pitch their ideas, receive feedback, and get a chance to transform their concepts into real-world solutions.',
    pattern: 1,
    coverImage: '/Events/neuronexus.jpeg',
    galleryImages: ['/Events/neuronexus.jpeg'],
  },
  {
    id: 'p3', title: 'ANALYTICS SHOWDOWN', category: 'Workshop',
    date: '07 Feb 2026', time: '9:00 AM – 6:00 PM IST',
    venue: 'YuniQ, TICEL Bio-Park, Taramani',
    description: 'Our Datathon that challenges students to work with real-world datasets, uncover meaningful insights, and apply machine learning techniques to solve practical problems. It encourages analytical thinking, creativity, and presentation skills, giving participants a platform to showcase their data science abilities.',
    pattern: 2,
    coverImage: '/Events/analytics3.jpeg',
    galleryImages: ['/Events/analytics3.jpeg', '/Events/analytics.jpeg', '/Events/analytics1.jpeg', '/Events/analytics2.jpeg'],
  },
  {
    id: 'p4', title: 'AGENT 101 WORKSHOP', category: 'Workshop',
    date: '20 Feb 2026', time: '9:30 AM – 2:30 PM IST',
    venue: 'CS Lab 11',
    description: 'Hands-on introductory workshop guiding students through building custom autonomous LLM agents and workflows.',
    pattern: 0,
    coverImage: '/Events/agent 101.jpeg',
    galleryImages: ['/Events/agent 101.jpeg'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// EVENT DATA  (swap/extend with real API payload later)
// ─────────────────────────────────────────────────────────────────────────────
const THIS_YEAR_EVENTS = [
  {
    id: 0,
    title: 'INAUGURATION CEREMONY 2026-27',
    category: 'Inauguration',
    date: 'Academic Year 2026–27',
    time: '9:00 AM – 1:00 PM',
    venue: 'Seminar Hall',
    description: 'Official inauguration ceremony of the KNOW-I AI & ML Research Club for the academic year 2026-27, highlighting the annual agenda and research milestones.',
    coverImage: '/Events/inauguration/inaug6.webp',
    galleryImages: [
      '/Events/inauguration/inaug.webp',
      '/Events/inauguration/inaug1.webp',
      '/Events/inauguration/inaug2.webp',
      '/Events/inauguration/inaug3.webp',
      '/Events/inauguration/inaug4.webp',
      '/Events/inauguration/inaug5.webp',
      '/Events/inauguration/inaug7.webp',
      '/Events/inauguration/inaug8.webp',
    ],
    pattern: 3,
  },
];

const EVENTS = [
  {
    id: 1,
    title: 'NEURO NEXUS 8 HOUR HACKATHON',
    category: 'Hackathon',
    description: 'An 8-hour hackathon bringing teams together to design, build, and present machine-learning solutions.',
    pattern: 1,
  },
  {
    id: 2,
    title: 'ANALYTICS SHOWDOWN-5.0',
    category: 'Workshop',
    description: 'A data challenge where participants explore datasets, uncover insights, and present analytical solutions.',
    pattern: 0,
  },
  {
    id: 3,
    title: 'AGENT 101 WORKSHOP',
    category: 'Workshop',
    description: 'An introductory, hands-on workshop exploring AI agents and the workflows used to build them.',
    pattern: 2,
  },
];

const CATEGORIES = ['All', 'Workshop', 'Hackathon'];

const CATEGORY_ICONS = {
  Workshop: BookOpen,
  Hackathon: Zap,
  Inauguration: Calendar,
  Seminar: Radio,
  'Guest Lecture': Users,
};

// ─────────────────────────────────────────────────────────────────────────────
// Event Banner — KNOW-I logo centred on dark background, 16:9 aspect ratio
// ─────────────────────────────────────────────────────────────────────────────
const EventBanner = ({ pattern, title, category, coverImage }) => {
  return (
    <div
      className="relative w-full overflow-hidden rounded-t-2xl"
      style={{ paddingBottom: '56.25%' }}
      role="img"
      aria-label={`${title} image coming soon`}
    >
      {coverImage ? (
        <img
          src={coverImage}
          alt={`${title} event`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 40%, #111008 0%, #050505 100%)' }}
        />
      )}
      {/* Subtle grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 338"
        xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`grid-${pattern}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(246,198,75,0.07)" strokeWidth="0.7"/>
          </pattern>
        </defs>
        <rect width="600" height="338" fill={`url(#grid-${pattern})`} />
      </svg>
      {!coverImage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/logo-kowi.png"
            alt="KNOW-I"
            width="220"
            height="220"
            decoding="async"
            style={{ width: '52%', maxWidth: 220, opacity: 0.18, objectFit: 'contain' }}
          />
        </div>
      )}
      {/* Bottom gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-transparent to-transparent" />
      {/* KNOW-I watermark */}
      <div className="absolute bottom-3 right-4 text-[9px] font-mono tracking-[0.3em] text-white/20 uppercase">KNOW-I · {new Date().getFullYear()}</div>
      <div className="absolute top-4 left-4">
        {(() => {
          const Icon = CATEGORY_ICONS[category] || Zap;
          return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#F6C64B]/15 border border-[#F6C64B]/30 text-[#F6C64B] backdrop-blur-sm">
              <Icon className="w-3 h-3" />
              {category}
            </span>
          );
        })()}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Floating Particle Canvas (section background)
// ─────────────────────────────────────────────────────────────────────────────
const ParticleCanvas = () => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
      r: Math.random() * 1.4 + .4,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(246,198,75,.16)'; ctx.fill();
        pts.slice(i + 1).forEach(q => {
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 100) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(246,198,75,${.06 * (1 - d / 100)})`; ctx.lineWidth = .5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none opacity-70" />;
};

// ─────────────────────────────────────────────────────────────────────────────
// Single Event Card
// ─────────────────────────────────────────────────────────────────────────────
const EventCard = ({ event, onClick }) => {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = (-(y - cy) / cy) * 5;
    const rotY = ((x - cx) / cx) * 5;
    gsap.to(card, { rotateX: rotX, rotateY: rotY, duration: .25, ease: 'power2.out', transformPerspective: 900 });
    // Moving glow
    if (glowRef.current) {
      const pct_x = (x / rect.width) * 100;
      const pct_y = (y / rect.height) * 100;
      glowRef.current.style.background = `radial-gradient(circle at ${pct_x}% ${pct_y}%, rgba(246,198,75,0.10) 0%, transparent 60%)`;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: .6, ease: 'power3.out' });
    if (glowRef.current) glowRef.current.style.background = 'transparent';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={eventKey => {
        if (onClick && (eventKey.key === 'Enter' || eventKey.key === ' ')) {
          eventKey.preventDefault();
          onClick();
        }
      }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `View photos for ${event.title}` : undefined}
      className={`group relative flex flex-col rounded-2xl overflow-hidden ${
        onClick ? 'cursor-pointer' : 'cursor-default'
      }
        bg-[#080808]/80 border border-white/[0.07] backdrop-blur-xl
        transition-all duration-500
        hover:border-[#F6C64B]/30 hover:shadow-[0_0_0_1px_rgba(246,198,75,0.15),0_32px_80px_rgba(0,0,0,0.7),0_0_60px_rgba(246,198,75,0.06)]
        shadow-[0_8px_40px_rgba(0,0,0,0.5)]`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Cursor-following inner glow */}
      <div ref={glowRef} className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100 rounded-2xl" />

      {/* Periodic gold sweep shimmer */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none z-20">
        <div className="w-[200%] h-full bg-gradient-to-r from-transparent via-[#F6C64B]/08 to-transparent
          skew-x-[-20deg] -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-[1400ms] ease-in-out" />
      </div>

      {/* ── Banner ── */}
      <EventBanner
        pattern={event.pattern}
        title={event.title}
        category={event.category}
        coverImage={event.coverImage}
      />

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-6 gap-4">

        {/* Title */}
        <h3 className="text-lg font-bold font-display text-white leading-snug group-hover:text-[#F6C64B] transition-colors duration-300 line-clamp-2">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-white/45 leading-relaxed line-clamp-2 flex-1">{event.description}</p>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#F6C64B]/20 to-transparent" />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Mobile Carousel wrapper
// ─────────────────────────────────────────────────────────────────────────────
const MobileCarousel = ({ events }) => {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);
  const startX = useRef(0);

  const goTo = (i) => setIdx(Math.max(0, Math.min(i, events.length - 1)));

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(idx + (diff > 0 ? 1 : -1));
  };

  return (
    <div className="relative overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div
        ref={trackRef}
        className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {events.map((ev) => (
          <div key={ev.id} className="min-w-full px-4">
            <EventCard event={ev} />
          </div>
        ))}
      </div>
      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {events.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-[#F6C64B]' : 'w-1.5 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Category Filter Pills
// ─────────────────────────────────────────────────────────────────────────────
const FilterPills = ({ active, onChange }) => (
  <div className="flex flex-wrap justify-center gap-2">
    {CATEGORIES.map(cat => {
      const isActive = active === cat;
      const Icon = CATEGORY_ICONS[cat];
      return (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300
            ${isActive
              ? 'bg-[#F6C64B] border-[#F6C64B] text-[#050505] shadow-[0_0_20px_rgba(246,198,75,0.4)]'
              : 'bg-white/[0.04] border-white/10 text-white/50 hover:border-[#F6C64B]/40 hover:text-[#F6C64B] hover:bg-[#F6C64B]/08'}`}
        >
          {Icon && <Icon className="w-3 h-3" />}
          {cat}
        </button>
      );
    })}
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Empty State
// ─────────────────────────────────────────────────────────────────────────────
const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 20 }}
    className="col-span-full flex flex-col items-center gap-4 py-24 text-center"
  >
    <div className="w-20 h-20 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
      <Calendar className="w-8 h-8 text-[#F6C64B]/40" />
    </div>
    <p className="text-xl font-bold text-white/60">No Upcoming Events</p>
    <p className="text-sm text-white/30 max-w-xs">Stay tuned for exciting events coming soon. Follow us for the latest updates.</p>
  </motion.div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Event Detail View — horizontal image strip matching the reference design
// ─────────────────────────────────────────────────────────────────────────────
const EventDetailView = ({ event, onBack }) => {
  const images = event.galleryImages || [];
  const galleryRef = useRef(null);

  return (
    <motion.div
      key="detail"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className="flex flex-col gap-5"
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="self-start inline-flex items-center gap-2 text-sm text-[#F6C64B] hover:text-white transition-colors duration-200"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to all events
      </button>

      {/* Detail panel — dark card matching reference layout */}
      <div
        className="rounded-2xl border border-white/10 overflow-hidden"
        style={{ background: 'rgba(18,18,18,0.95)' }}
      >
        {/* Header row: logo + title + date + description */}
        <div className="flex items-start gap-5 p-7 pb-5">
          {/* KNOW-I logo */}
          <div
            className="flex-shrink-0 w-14 h-14 rounded-full border border-[#F6C64B]/30 flex items-center justify-center"
            style={{ background: 'rgba(246,198,75,0.08)' }}
          >
            <img src="/knowi.jpeg" alt="KNOW-I" className="w-10 h-10 object-contain" width="40" height="40" decoding="async" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-2xl font-extrabold text-white font-display mb-1 leading-tight">
              {event.title}
            </h4>
            <p className="text-sm font-semibold mb-4" style={{ color: '#F6C64B' }}>
              {event.date}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-4xl">
              {event.description}
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-white/55">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#F6C64B]/65" aria-hidden="true" />
                {event.venue}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F6C64B]/65" aria-hidden="true" />
                {event.time}
              </span>
            </div>
          </div>
        </div>

        {/* Gallery strip — matches reference: label + horizontal row of equal-height images */}
        {images.length > 0 ? (
          <div className="px-7 pb-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-white/50 mb-4">
              Gallery
            </p>
            {/* Horizontal strip — images are all same height, side by side, scrollable */}
            <div className="relative">
              <button
                type="button"
                onClick={() => galleryRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 w-10 h-10 rounded-full
                  border border-[#F6C64B]/40 text-[#F6C64B] flex items-center justify-center
                  hover:bg-[#F6C64B] hover:text-[#050505] transition-colors"
                style={{ background: 'rgba(5,5,5,0.85)' }}
                aria-label={`Scroll ${event.title} gallery left`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div
                ref={galleryRef}
                className="flex gap-3 overflow-x-auto scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {images.map((img, i) => (
                  <div
                    key={img}
                    className="flex-shrink-0 rounded-xl overflow-hidden"
                    style={{ height: 200, width: 'auto', aspectRatio: '4/3' }}
                  >
                    <img
                      src={img}
                      alt={`${event.title} photo ${i + 1}`}
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => galleryRef.current?.scrollBy({ left: 360, behavior: 'smooth' })}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 w-10 h-10 rounded-full
                  border border-[#F6C64B]/40 text-[#F6C64B] flex items-center justify-center
                  hover:bg-[#F6C64B] hover:text-[#050505] transition-colors"
                style={{ background: 'rgba(5,5,5,0.85)' }}
                aria-label={`Scroll ${event.title} gallery right`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-7 mb-7 flex aspect-[16/7] flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-gradient-to-br from-[#0d0d10] to-[#15120a]">
            <Calendar className="h-8 w-8 text-[#F6C64B]/45" aria-hidden="true" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F6C64B]/50">
              Image coming soon
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Past Events Modal
// ─────────────────────────────────────────────────────────────────────────────
const PastEventsModal = ({ onClose }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(18px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F6C64B]/20"
        style={{ background: 'rgba(10,10,10,0.98)', boxShadow: '0 0 80px rgba(246,198,75,0.12)' }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-6 border-b border-white/08"
          style={{ background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <History className="w-4 h-4 text-[#F6C64B]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#F6C64B]">Academic Year 2025 – 26</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white font-display">
              {selectedEvent ? selectedEvent.title : 'Past Events'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center
              text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {selectedEvent ? (
              <EventDetailView
                key={selectedEvent.id}
                event={selectedEvent}
                onBack={() => setSelectedEvent(null)}
              />
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {PAST_EVENTS.map((ev, i) => {
                  const Icon = CATEGORY_ICONS[ev.category] || Zap;
                  return (
                    <motion.div
                      key={ev.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                      className="rounded-2xl border border-white/[0.09] flex flex-col overflow-hidden
                        hover:border-[#F6C64B]/25 transition-colors duration-300"
                      style={{ background: 'rgba(255,255,255,0.03)' }}
                    >
                      {/* Event Image — real photo if available, else decorative SVG */}
                      <div className="w-full relative overflow-hidden bg-[#09090b] border-b border-white/[0.07]"
                        style={{ paddingBottom: '85%' }}>
                        {ev.coverImage ? (
                          <img
                            src={ev.coverImage}
                            alt={ev.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d10] via-[#0b0b0e] to-[rgba(246,198,75,0.06)]" />
                            <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 320 186"
                              xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                              <circle cx="160" cy="93" r="50" stroke="rgba(246,198,75,0.18)" strokeWidth="0.8" fill="none" />
                              <circle cx="160" cy="93" r="32" stroke="rgba(246,198,75,0.12)" strokeWidth="0.8" fill="none" strokeDasharray="5 4" />
                              <circle cx="160" cy="93" r="16" stroke="rgba(246,198,75,0.08)" strokeWidth="0.8" fill="none" />
                              <circle cx="160" cy="93" r="5" fill="rgba(246,198,75,0.2)" />
                              {[[60,40],[260,40],[60,146],[260,146],[110,20],[210,20],[110,166],[210,166]].map(([x,y],idx2) => (
                                <circle key={idx2} cx={x} cy={y} r="2" fill="rgba(246,198,75,0.15)" />
                              ))}
                              <line x1="60" y1="40" x2="160" y2="93" stroke="rgba(246,198,75,0.07)" strokeWidth="0.6"/>
                              <line x1="260" y1="40" x2="160" y2="93" stroke="rgba(246,198,75,0.07)" strokeWidth="0.6"/>
                              <line x1="60" y1="146" x2="160" y2="93" stroke="rgba(246,198,75,0.07)" strokeWidth="0.6"/>
                              <line x1="260" y1="146" x2="160" y2="93" stroke="rgba(246,198,75,0.07)" strokeWidth="0.6"/>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-[9px] font-mono tracking-[0.25em] text-[#F6C64B]/30 uppercase mt-8">Image Coming Soon</span>
                            </div>
                          </>
                        )}
                        {/* Category chip on image */}
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
                            style={{ background: 'rgba(246,198,75,0.12)', border: '1px solid rgba(246,198,75,0.28)', color: '#F6C64B' }}>
                            <Icon className="w-3 h-3" />{ev.category}
                          </span>
                        </div>
                      </div>

                      {/* Card body */}
                      <div className="flex flex-col flex-1 p-6 gap-3">
                        <h4 className="text-base font-bold text-white leading-snug">{ev.title}</h4>
                        <p className="text-sm font-semibold" style={{ color: '#F6C64B' }}>{ev.date}</p>
                        <p className="text-sm text-white/55 leading-relaxed flex-1">{ev.description}</p>

                        <div className="flex flex-col gap-1 pt-2 border-t border-white/[0.06]">
                          {[
                            { Icon: MapPin, val: ev.venue },
                            { Icon: Clock, val: ev.time },
                          ].map(({ Icon: I, val }) => (
                            <div key={val} className="flex items-center gap-1.5 text-xs text-white/35">
                              <I className="w-3.5 h-3.5 text-[#F6C64B]/40 flex-shrink-0" />
                              <span className="truncate">{val}</span>
                            </div>
                          ))}
                        </div>

                        {/* Learn more button */}
                        <button
                          onClick={() => setSelectedEvent(ev)}
                          className="mt-2 self-start rounded-lg border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-white/75 transition-all duration-300 hover:border-[#F6C64B]/50 hover:bg-[#F6C64B]/08 hover:text-[#F6C64B]"
                        >
                          View details
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

const UpcomingEventModal = ({ event, onClose }) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = keyEvent => {
      if (keyEvent.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(18px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
        onClick={clickEvent => clickEvent.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${event.title} photo gallery`}
        className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F6C64B]/20"
        style={{ background: 'rgba(10,10,10,0.98)', boxShadow: '0 0 80px rgba(246,198,75,0.12)' }}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-8 py-6 border-b border-white/08"
          style={{ background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)' }}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <Calendar className="w-4 h-4 text-[#F6C64B]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#F6C64B]">
                {event.category}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-white font-display">{event.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close event gallery"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center
              text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-8">
          <EventDetailView event={event} onBack={onClose} />
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SECTION COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const UpcomingEvents = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showPastEvents, setShowPastEvents] = useState(false);
  const [selectedUpcomingEvent, setSelectedUpcomingEvent] = useState(null);
  const sectionRef    = useRef(null);
  const headerRef     = useRef(null);
  const gridRef       = useRef(null);
  const trackRef      = useRef(null);

  const filtered = activeFilter === 'All'
    ? EVENTS
    : EVENTS.filter(e => e.category === activeFilter);

  // GSAP scroll-triggered stagger reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(headerRef.current?.children, {
        opacity: 0, y: 40,
        duration: 1, stagger: .15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Re-animate cards on filter change
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.event-card-wrapper');
    gsap.fromTo(cards,
      { opacity: 0, y: 30, scale: .97 },
      { opacity: 1, y: 0, scale: 1, duration: .55, stagger: .08, ease: 'power3.out' }
    );
  }, [activeFilter]);

  return (
    <>
    <section
      id="this-year-events"
      className="relative py-16 sm:py-20 overflow-hidden border-b border-white/[0.06]"
      style={{ background: '#080808' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#F6C64B]/25 bg-[#F6C64B]/08 text-[#F6C64B] text-xs font-bold uppercase tracking-[0.25em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C64B] animate-pulse" />
            KNOW-I Highlights
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white tracking-[-0.04em]">
            Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD54A] to-[#F6A623]">Highlights</span>
          </h2>
        </div>
        <div className="flex justify-center">
          {THIS_YEAR_EVENTS.map(event => (
            <div key={event.id} className="w-full max-w-5xl">
              <EventCard
                event={event}
                onClick={() => setSelectedUpcomingEvent(event)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
    <section
      ref={sectionRef}
      id="upcoming-events"
      className="relative py-20 sm:py-24 overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* ── Ambient background glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] rounded-full bg-[#F6C64B]/[0.04] blur-[130px]" />
        <div className="absolute top-1/2 -left-40 w-[30rem] h-[30rem] rounded-full bg-[#F6C64B]/[0.03] blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[25rem] h-[25rem] rounded-full bg-[#F6C64B]/[0.025] blur-[90px]" />
        <ParticleCanvas />
        {/* Subtle top border glow line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F6C64B]/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">

        {/* ─────── SECTION HEADER ─────── */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4 mb-12">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#F6C64B]/25 bg-[#F6C64B]/08 text-[#F6C64B] text-xs font-bold uppercase tracking-[0.25em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C64B] animate-pulse" />
            Community Activities
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display text-white tracking-[-0.04em] leading-[1.05]">
            Upcoming{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD54A] to-[#F6A623]">
              Events
            </span>
          </h2>

          <p className="max-w-2xl text-base sm:text-lg text-white/60 leading-relaxed">
            Workshops, hackathons, and hands-on opportunities to learn by building.
          </p>


        </div>

        {/* ─────── FILTER PILLS ─────── */}
        <div className="mb-12">
          <FilterPills active={activeFilter} onChange={setActiveFilter} />
        </div>

        {/* ─────── HORIZONTAL SCROLL CAROUSEL ─────── */}
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div ref={gridRef} className="relative">
            {filtered.length > 1 && (
              <>
                {/* Fade edges */}
                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 z-10"
                  style={{ background: 'linear-gradient(90deg, #050505 0%, transparent 100%)' }} />
                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 z-10"
                  style={{ background: 'linear-gradient(270deg, #050505 0%, transparent 100%)' }} />

                {/* Arrow buttons */}
                <button
                  onClick={() => trackRef.current?.scrollBy({ left: -380, behavior: 'smooth' })}
                  className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full
                    border border-[#F6C64B]/30 text-[#F6C64B] flex items-center justify-center
                    hover:bg-[#F6C64B] hover:text-[#050505] transition-all duration-300
                    shadow-[0_0_20px_rgba(246,198,75,0.2)] backdrop-blur-sm"
                  style={{ background: 'rgba(5,5,5,0.85)' }}
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => trackRef.current?.scrollBy({ left: 380, behavior: 'smooth' })}
                  className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full
                    border border-[#F6C64B]/30 text-[#F6C64B] flex items-center justify-center
                    hover:bg-[#F6C64B] hover:text-[#050505] transition-all duration-300
                    shadow-[0_0_20px_rgba(246,198,75,0.2)] backdrop-blur-sm"
                  style={{ background: 'rgba(5,5,5,0.85)' }}
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <div
              ref={trackRef}
              className={`flex gap-5 pb-4 snap-x snap-mandatory ${
                filtered.length === 1 ? 'justify-center' : 'overflow-x-auto'
              }`}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filtered.map((ev) => (
                <div
                  key={ev.id}
                  className={`event-card-wrapper flex-shrink-0 snap-start ${
                    filtered.length === 1 ? 'w-full max-w-5xl' : 'w-[85vw] sm:w-[42vw] lg:w-[31%]'
                  }`}
                >
                  <EventCard
                    event={ev}
                    onClick={ev.galleryImages ? () => setSelectedUpcomingEvent(ev) : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─────── VIEW PAST EVENTS BUTTON ─────── */}
        <div className="flex justify-center mt-16">
          <button
            onClick={() => setShowPastEvents(true)}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden
              border border-[#F6C64B]/30 text-[#F6C64B] font-bold tracking-wide text-sm
              hover:border-[#F6C64B] transition-all duration-500
              hover:shadow-[0_0_40px_rgba(246,198,75,0.3)]"
          >
            <span className="absolute inset-0 bg-[#F6C64B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-full" />
            <History className="relative w-4 h-4 group-hover:text-[#050505] transition-colors duration-300" />
            <span className="relative group-hover:text-[#050505] transition-colors duration-300">View Past Events</span>
            <ChevronRight className="relative w-4 h-4 group-hover:text-[#050505] group-hover:translate-x-1 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Past Events Modal */}
      <AnimatePresence>
        {showPastEvents && <PastEventsModal onClose={() => setShowPastEvents(false)} />}
        {selectedUpcomingEvent && (
          <UpcomingEventModal
            event={selectedUpcomingEvent}
            onClose={() => setSelectedUpcomingEvent(null)}
          />
        )}
      </AnimatePresence>
    </section>
    </>
  );
};

export default UpcomingEvents;
