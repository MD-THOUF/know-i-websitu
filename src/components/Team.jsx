import React, {
  useState, useEffect, useRef, useCallback, useMemo,
} from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  Users, Code2, Megaphone, CalendarCheck, Crown, ChevronLeft, ChevronRight,
} from 'lucide-react';

// Inline SVG icons not available in this lucide-react version
const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

// Team Members Data
const TEAM_MEMBERS = [
  // Faculty
  {
    id: 1, name: 'Ms. R. K. Kapilavani', role: 'Faculty Coordinator',
    department: 'Faculty Coordinators',
    tagline: 'Guiding student research and academic excellence.',
    bio: 'Assistant Professor, Dept. of CSE. Specialized in artificial intelligence and systems engineering.',
    image: '',
    linkedin: '#', github: '#', email: 'faculty1@svce.ac.in', initials: 'RK',
  },
  {
    id: 2, name: 'Ms. V. Radha', role: 'Faculty Coordinator',
    department: 'Faculty Coordinators',
    tagline: 'Fostering innovation and engineering research.',
    bio: 'Assistant Professor, Dept. of CSE. Actively mentors students in deep learning and web systems development.',
    image: '',
    linkedin: '#', github: '#', email: 'faculty2@svce.ac.in', initials: 'VR',
  },
  // Office Bearers
  {
    id: 3, name: 'Adithi Kalyanaraman', role: 'President',
    department: 'President',
    tagline: 'Leading with vision, intelligence, and curiosity.',
    bio: 'Believes in the power of collaborative AI research. Directs club activities and strategic growth.',
    image: '/team-images/adithi.webp',
    linkedin: '#', github: '#', email: 'president@svce.ac.in', initials: 'AK',
    coreMembers: true,
  },
  {
    id: 4, name: 'Devananth V', role: 'Vice President',
    department: 'Vice President',
    tagline: 'Fine-tuning ideas into scalable solutions.',
    bio: 'Oversees technical project execution and coordinates operations across all engineering departments.',
    image: '/team-images/devaanath.webp',
    linkedin: '#', github: '#', email: 'vp@svce.ac.in', initials: 'DV',
    coreMembers: true,
  },
  {
    id: 5, name: 'Arun Vellayan Srinivasan', role: 'Director of Operations',
    department: 'Operations Executives',
    tagline: 'Optimising system execution and operations.',
    bio: 'Manages operational workflows, event logistics, and cross-functional coordination for club activities.',
    image: '/team-images/arun.webp',
    linkedin: '#', github: '#', email: 'operations@svce.ac.in', initials: 'AV',
    coreMembers: true,
  },
  {
    id: 6, name: 'Keerthana G', role: 'Director of Research',
    department: 'Research Team',
    tagline: 'Pushing the frontiers of machine intelligence.',
    bio: 'Drives academic papers, experiments, and research initiatives within the Department of CSE.',
    image: '/team-images/keerthana.webp',
    linkedin: '#', github: '#', email: 'research@svce.ac.in', initials: 'KG',
    coreMembers: true,
  },
  {
    id: 7, name: 'Madhushree Naga', role: 'Operations Advisor',
    department: 'Operations Executives',
    tagline: 'Guiding logistics and strategic development.',
    bio: 'Provides mentorship on operational strategies and event planning policies.',
    image: '/team-images/mridula.webp',
    linkedin: '#', github: '#', email: 'advisor.ops@svce.ac.in', initials: 'MN',
    coreMembers: true,
  },
  {
    id: 8, name: 'Kevin Christoper S', role: 'Research Advisor',
    department: 'Research Team',
    tagline: 'Advising student-led research initiatives.',
    bio: 'Supports the research team with technical guidance and project direction.',
    image: '/team-images/kevin-christopher.jpg',
    linkedin: '#', github: '#', email: '', initials: 'KC',
    coreMembers: true,
  },

  // Leads
  {
    id: 9, name: 'Fayaz Ahmed T', role: 'Marketing Lead',
    department: 'Marketing Team',
    tagline: 'Amplifying the club voice and brand presence.',
    bio: 'Leads digital growth, social media campaigns, and public relations for club initiatives.',
    image: '/team-images/fayaz ahmed.webp',
    linkedin: '#', github: '#', email: 'marketing.lead@svce.ac.in', initials: 'FA',
    coreMembers: true,
  },
  {
    id: 10, name: 'Navya S', role: 'Design Lead',
    department: 'Marketing Team',
    tagline: 'Translating concepts into gorgeous visual systems.',
    bio: 'Directs overall user interface styling, banner designs, and visual guidelines.',
    image: '/team-images/navya.webp',
    linkedin: '#', github: '#', email: 'design.lead@svce.ac.in', initials: 'NS',
    coreMembers: true,
  },
  {
    id: 11, name: 'Safwan Ahamed S', role: 'Chief Marketing Officer',
    department: 'Marketing Team',
    tagline: 'Strategizing growth and outreach.',
    bio: 'Oversees marketing strategies, sponsor relationships, and community engagement.',
    image: '/team-images/safwan.webp',
    linkedin: '#', github: '#', email: 'cmo@svce.ac.in', initials: 'SA',
    coreMembers: true,
  },
  {
    id: 12, name: 'Sanjitha Ravishankar', role: 'Planning Lead',
    department: 'Planning Team',
    tagline: 'Meticulously planning events and roadmap.',
    bio: 'Coordinates execution pathways, timelines, and budgets for all workshop events.',
    image: '/team-images/sanjitha.webp',
    linkedin: '#', github: '#', email: 'planning.lead@svce.ac.in', initials: 'SR',
    coreMembers: true,
  },
  {
    id: 13, name: 'Sam Joushua S', role: 'Chief of Strategy',
    department: 'Planning Team',
    tagline: 'Architecting long-term plans and partnerships.',
    bio: 'Formulates overall development roadmap, collaborative tracks, and strategic opportunities.',
    image: '/team-images/sam joshua.webp',
    linkedin: '#', github: '#', email: 'strategy@svce.ac.in', initials: 'SJ',
    coreMembers: true,
  },
  {
    id: 14, name: 'P Prathana', role: 'Research Lead',
    department: 'Research Team',
    tagline: 'Leading exploratory AI research projects.',
    bio: 'Manages research teams working on computer vision, NLP, and reinforcement learning.',
    image: '/team-images/prathana.webp',
    linkedin: '#', github: '#', email: 'research.lead@svce.ac.in', initials: 'PP',
    coreMembers: true,
  },
  {
    id: 15, name: 'Dravid E', role: 'Web Lead',
    department: 'Web Development Team',
    tagline: 'Building fluid digital web interfaces.',
    bio: 'Leads full-stack application development, styling infrastructure, and site deployment.',
    image: '/team-images/dravid.webp',
    linkedin: '#', github: '#', email: 'web.lead@svce.ac.in', initials: 'DE',
    coreMembers: true,
  },
  {
    id: 16, name: 'Pranav G', role: 'Secretary',
    department: 'Planning Team',
    tagline: 'Organizing resources and communications.',
    bio: 'Manages administrative duties, official communications, and documentation compliance.',
    image: '/team-images/pranav.webp',
    linkedin: '#', github: '#', email: 'secretary@svce.ac.in', initials: 'PG',
    coreMembers: true,
  },

  // Operations Executives
  ...[
    { name: 'Yuvakannan', initials: 'YK' },
    { name: 'Harini Sharon', initials: 'HS' },
    { name: 'Pooja', initials: 'PJ' },
    { name: 'Tannishta', initials: 'TN' },
    { name: 'Smruthi', initials: 'SM' },
    { name: 'Abhishek Roy', initials: 'AR' },
    { name: 'Kheerthesh Kumar', initials: 'KK' }
  ].map((m, idx) => ({
    id: 18 + idx,
    name: m.name,
    role: 'Operations Executive',
    department: 'Operations Executives',
    tagline: 'Ensuring seamless operations & logistics.',
    bio: 'Actively coordinates logistical tasks, venue organization, and registration setups.',
    image: '',
    linkedin: '#', github: '#', email: `${m.name.toLowerCase().replace(' ', '')}@svce.ac.in`,
    initials: m.initials
  })),
  // Research Executives
  ...[
    { name: 'Akhshaya Murugan', initials: 'AM', image: '/team-photos/Research%20team/akhshaya-murugan.webp' },
    { name: 'Akshara S', initials: 'AS', image: '/team-photos/Research%20team/akshara.webp' },
    { name: 'Akshaya Gowtam M.L.', initials: 'AG', image: '/team-photos/Research%20team/akshaya-gowtam-m-l.webp' },
    { name: 'G Sadhana', initials: 'GS', image: '/team-photos/Research%20team/g-sadhana.webp' },
    { name: 'Gayatri V', initials: 'GV', image: '/team-photos/Research%20team/gayatri-v.webp' },
    { name: 'Haritha Muthukumaran', initials: 'HM', image: '/team-photos/Research%20team/haritha-muthukumaran.webp' },
    { name: 'Iniyan R', initials: 'IR', image: '/team-photos/Research%20team/iniyan-r.webp' },
    { name: 'Kishore A', initials: 'KA', image: '/team-photos/Research%20team/kishore-a.webp' },
    { name: 'Krish Shah', initials: 'KS', image: '/team-photos/Research%20team/krish-shah.webp' },
    { name: 'Lineysha K', initials: 'LK', image: '/team-photos/Research%20team/lineysha-k.webp' },
    { name: 'Niyati Arun', initials: 'NA', image: '/team-photos/Research%20team/niyati-arun.webp' },
  ].map((m, idx) => ({
    id: 25 + idx,
    name: m.name,
    role: 'Research Executive',
    department: 'Research Team',
    tagline: 'Exploring neural model implementations.',
    bio: 'Investigates cutting-edge AI architectures, parameter tuning, and algorithm efficiency.',
    image: m.image,
    linkedin: '#', github: '#', email: `${m.name.toLowerCase().replace(/[\s\.]/g, '')}@svce.ac.in`,
    initials: m.initials
  })),
  // Marketing Executives
  ...[
    { name: 'Afro Marshal', initials: 'AM', image: '/team-photos/Marketing%20team/afro.webp' },
    { name: 'Devalakshitha N', initials: 'DL', image: '/team-photos/Marketing%20team/devalakshitha-n.webp' },
    { name: 'Chamitha S', initials: 'CH', image: '/team-photos/Marketing%20team/chamitha-s.webp' },
    { name: 'Harish M', initials: 'HM', image: '/team-photos/Marketing%20team/harish-m.webp' },
    { name: 'Ananya Kannan', initials: 'AK', image: '/team-photos/Marketing%20team/ananya-kannan.webp' },
    { name: 'Harshitha M', initials: 'HM', image: '/team-photos/Marketing%20team/harshitha-m.webp' },
    { name: 'Krithy Arunkumar', initials: 'KA', image: '/team-photos/Marketing%20team/krithy-arunkumar.webp' },
    { name: 'Amirtha', initials: 'AM', image: '/team-photos/Marketing%20team/amirtha.webp' },
    { name: 'Alahari Ananya', initials: 'AA', image: '/team-photos/Marketing%20team/alahari-ananya.webp' },
    { name: 'S Mohamed Aatif', initials: 'MA', image: '/team-photos/Marketing%20team/aatif.webp' },
    { name: 'Nithis Kumar A.L.', initials: 'NK', image: '/team-photos/Marketing%20team/nithis.webp' },
    { name: 'Sanjana Shree J', initials: 'SJ', image: '/team-photos/Marketing%20team/sanjana-shree-j.webp' },
  ].map((m, idx) => ({
    id: 36 + idx,
    name: m.name,
    role: ['Afro Marshal', 'Ananya Kannan', 'S Mohamed Aatif', 'Nithis Kumar A.L.', 'Sanjana Shree J'].includes(m.name)
      ? 'Senior Marketing Executive'
      : 'Marketing Executive',
    department: 'Marketing Team',
    tagline: 'Driving user engagement and branding.',
    bio: 'Develops visual branding, publishes newsletters, and coordinates community outreach campaigns.',
    image: m.image,
    linkedin: '#', github: '#', email: `${m.name.toLowerCase().replace(/[\s\.]/g, '')}@svce.ac.in`,
    initials: m.initials
  })),
  // Web Team Members
  ...[
    { name: 'Agnes Hepsiba S', initials: 'AH', image: '/team-photos/web%20team/agnes-hepsiba-s.webp' },
    { name: 'Alamelu K', initials: 'AK', image: '/team-photos/web%20team/alamelu-k.webp' },
    { name: 'Brinda', initials: 'BR', image: '/team-photos/web%20team/brinda.webp' },
    { name: 'Haripranesh', initials: 'HP', image: '/team-photos/web%20team/haripranesh.webp' },
    { name: 'Mohammed Thoufeeq S', initials: 'MT', image: '/team-photos/web%20team/mohammed-thoufeeq-s.webp' },
    { name: 'Priyashi', initials: 'PY', image: '/team-photos/web%20team/priyashi.webp' },
    { name: 'Varunkumar', initials: 'VK', image: '/team-photos/web%20team/varunkumar.webp' },
    { name: 'Aruna', initials: 'AR', image: '/team-photos/web%20team/aruna.webp', id: 63 },
    { name: 'Rithic Hitesh', initials: 'RH', id: 64 },
  ].map((m, idx) => ({
    id: m.id ?? (47 + idx),
    name: m.name,
    role: ['Rithic Hitesh', 'Varunkumar', 'Haripranesh'].includes(m.name) ? 'Senior Web Developer' : 'Web Developer',
    department: 'Web Development Team',
    tagline: 'Crafting responsive user interfaces.',
    bio: 'Develops components, ensures smooth performance, and maintains website code quality.',
    image: m.image,
    linkedin: '#', github: '#', email: `${m.name.toLowerCase().replace(/[\s\.]/g, '')}@svce.ac.in`,
    initials: m.initials
  })),
  ...[
    { name: 'Abhishek Roy V', initials: 'AR', image: '/team-photos/planning%20team/abhishek-roy-v.webp' },
    { name: 'Harini Sharon', initials: 'HS', image: '/team-photos/planning%20team/harini-sharon.webp' },
    { name: 'Keerthaesh Kumar', initials: 'KK', image: '/team-photos/planning%20team/keerthaesh-kumar.webp' },
    { name: 'Pooja R', initials: 'PR', image: '/team-photos/planning%20team/pooja-r.webp' },
    { name: 'Smruthi', initials: 'SM', image: '/team-photos/planning%20team/smruthi.webp' },
    { name: 'Tannishtha', initials: 'TN', image: '/team-photos/planning%20team/tannishtha.webp' },
    { name: 'Yuvakannan D', initials: 'YK', image: '/team-photos/planning%20team/yuvakannan-d.webp' },
    { name: 'Kavya', initials: 'KV' },
  ].map((member, idx) => ({
    id: 55 + idx,
    name: member.name,
    role: 'Operations Executive',
    department: 'Planning Team',
    tagline: 'Supporting the club planning team.',
    bio: 'Contributes to planning and coordinating KNOW-I activities.',
    image: member.image,
    linkedin: '#',
    github: '#',
    email: '',
    initials: member.initials,
  }))
];

const TEAM_CATEGORIES = [
  'Faculty Coordinators', 'Research Team', 'Planning Team', 'Marketing Team', 'Web Development Team',
];

const CATEGORIES = ['Core Members', ...TEAM_CATEGORIES];

const DEPT_ICONS = {
  'Core Members':          Crown,
  'Faculty Coordinators':  Users,
  'Research Team':         Search,
  'Planning Team':         CalendarCheck,
  'Web Development Team':  Code2,
  'Marketing Team':        Megaphone,
};

// ─────────────────────────────────────────────────────────────────────────────
// Floating Particle Canvas
// ─────────────────────────────────────────────────────────────────────────────
const ParticleCanvas = () => {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    let raf;
    let W = (c.width = c.offsetWidth);
    let H = (c.height = c.offsetHeight);
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.3 + 0.35,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(246,198,75,0.13)';
        ctx.fill();
        pts.slice(i + 1).forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 95) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(246,198,75,${0.05 * (1 - d / 95)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => {
      W = c.width = c.offsetWidth;
      H = c.height = c.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// ─────────────────────────────────────────────────────────────────────────────
// Avatar — circular image with spinning gradient ring + glow halo
// ─────────────────────────────────────────────────────────────────────────────
const Avatar = ({ member }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="relative flex-shrink-0 mx-auto mb-6" style={{ width: 100, height: 100 }}>
      {/* Outer glow halo */}
      <div
        className="absolute rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          inset: '-12px',
          background: 'radial-gradient(circle, rgba(246,198,75,0.20) 0%, transparent 70%)',
        }}
      />
      {/* Spinning gradient ring */}
      <div
        className="absolute rounded-full"
        style={{
          inset: '-3px',
          background: 'conic-gradient(from 0deg, #F6C64B, #FFD54A, #F6A623, #F6C64B)',
          animation: 'teamSpin 8s linear infinite',
          opacity: 0.65,
        }}
      />
      {/* Inner dark gap */}
      <div
        className="absolute rounded-full bg-[#050505]"
        style={{ inset: '-1px' }}
      />
      {/* Profile image or initials */}
      <div
        className="relative rounded-full overflow-hidden bg-[#0d0d0d] z-10
          group-hover:scale-105 transition-transform duration-500"
        style={{ width: 100, height: 100 }}
      >
        {member.image && !imgError ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0d0d0d] to-[#1a1400]">
            <span className="text-2xl font-black text-[#F6C64B] font-display">{member.initials}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Social Icon Button
// ─────────────────────────────────────────────────────────────────────────────
const SocialLink = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target={href !== '#' ? '_blank' : undefined}
    rel="noreferrer"
    aria-label={label}
    className="w-8 h-8 rounded-lg flex items-center justify-center
      border border-white/10 text-white/40
      hover:border-[#F6C64B]/50 hover:text-[#F6C64B]
      hover:shadow-[0_0_12px_rgba(246,198,75,0.25)]
      transition-all duration-300"
    style={{ background: 'transparent' }}
    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(246,198,75,0.08)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
  >
    <Icon className="w-3.5 h-3.5" />
  </a>
);

// ─────────────────────────────────────────────────────────────────────────────
// Member Card with 3D tilt + cursor glow
// ─────────────────────────────────────────────────────────────────────────────
const MemberCard = ({ member }) => {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    gsap.to(el, {
      rotateX: (-(y - cy) / cy) * 4,
      rotateY: ((x - cx) / cx) * 4,
      duration: 0.25,
      ease: 'power2.out',
      transformPerspective: 900,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.65, ease: 'power3.out' });
    card.style.border = '1.5px solid rgba(255,255,255,0.13)';
    card.style.boxShadow = '0 4px 32px rgba(0,0,0,0.55)';
  }, []);

  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="team-card group relative flex flex-col cursor-default overflow-hidden rounded-xl
        transition-all duration-400"
      style={{
        transformStyle: 'preserve-3d',
        background: 'rgba(14,14,14,0.9)',
        border: '1.5px solid rgba(255,255,255,0.13)',
        boxShadow: '0 4px 32px rgba(0,0,0,0.55)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.border = '1.5px solid rgba(246,198,75,0.45)';
        e.currentTarget.style.boxShadow = '0 8px 48px rgba(0,0,0,0.7), 0 0 32px rgba(246,198,75,0.08)';
      }}
    >
      {/* Portrait photo area — takes up ~68% of card height */}
      <div
        className="relative w-full overflow-hidden flex-shrink-0"
        style={{ paddingBottom: '115%', background: '#0a0a0a' }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111] to-[#080808]" />

        {/* Photo or initials placeholder */}
        {member.image && !imgError ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-top
              group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          /* Stylised initials placeholder */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            {/* Decorative ring */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute rounded-full"
                style={{
                  inset: -3,
                  background: 'conic-gradient(from 0deg, #F6C64B, #FFD54A, #F6A623, #F6C64B)',
                  animation: 'teamSpin 8s linear infinite',
                  opacity: 0.55,
                }}
              />
              <div className="absolute rounded-full bg-[#0a0a0a]" style={{ inset: -1 }} />
              <div
                className="relative rounded-full flex items-center justify-center z-10"
                style={{ width: 88, height: 88, background: 'rgba(246,198,75,0.07)' }}
              >
                <span className="text-3xl font-black text-[#F6C64B] font-display tracking-tight">
                  {member.initials}
                </span>
              </div>
            </div>
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#F6C64B]/25 uppercase mt-1">
              Photo coming soon
            </span>
          </div>
        )}

        {/* Gradient overlay at bottom for text bleed-in */}
        <div className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(14,14,14,0.95) 0%, transparent 100%)' }} />
      </div>

      {/* Text area — name + role, clean and minimal */}
      <div className="px-4 pt-3 pb-4 flex flex-col gap-1">
        <h3 className="text-sm font-bold text-white leading-tight group-hover:text-[#FFD54A] transition-colors duration-300 truncate">
          {member.name}
        </h3>
        <p className="text-xs text-white/50 truncate">{member.role}</p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Category Filter Tabs
// ─────────────────────────────────────────────────────────────────────────────
const FilterTabs = ({ active, onChange }) => {
  return (
    <div
      aria-label="Filter members by team"
      className="flex flex-wrap justify-center gap-2 pb-2"
    >
      {CATEGORIES.map(cat => {
        const Icon = DEPT_ICONS[cat] || Users;
        const isActive = active === cat;
        return (
          <button
            key={cat}
            data-active={isActive}
            aria-pressed={isActive}
            onClick={() => onChange(cat)}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full
              text-xs font-semibold uppercase tracking-wide whitespace-nowrap border
              transition-all duration-300"
            style={isActive
              ? {
                  background: '#F6C64B',
                  borderColor: '#F6C64B',
                  color: '#050505',
                  boxShadow: '0 0 20px rgba(246,198,75,0.35)',
                }
              : {
                  background: 'rgba(255,255,255,0.04)',
                  borderColor: 'rgba(255,255,255,0.10)',
                  color: 'rgba(255,255,255,0.50)',
                }}
          >
            <Icon className="w-3 h-3" />
            {cat === 'Web Development Team' ? 'Web Team' : cat}
          </button>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Empty State
// ─────────────────────────────────────────────────────────────────────────────
const EmptyState = ({ query }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 16 }}
    className="col-span-full flex flex-col items-center gap-4 py-24 text-center"
  >
    <div
      className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center"
      style={{ background: 'rgba(255,255,255,0.03)' }}
    >
      <Users className="w-8 h-8 text-[#F6C64B]/35" />
    </div>
    <p className="text-xl font-bold text-white/50">
      {query ? 'No results for "' + query + '"' : 'No Team Members Found'}
    </p>
    <p className="text-sm text-white/25 max-w-xs">
      {query ? 'Try a different name or clear your search.' : 'Please check back later.'}
    </p>
  </motion.div>
);

// ─────────────────────────────────────────────────────────────────────────────
// MAIN TEAM SECTION
// ─────────────────────────────────────────────────────────────────────────────
const Team = () => {
  const [activeFilter, setActiveFilter] = useState('Core Members');
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const gridRef    = useRef(null);
  const teamTrackRef = useRef(null);

  // Keep image-free members out of Core Members so that category has no placeholders.
  const filtered = useMemo(() => {
    const result = activeFilter === 'Core Members'
      ? TEAM_MEMBERS.filter(m => m.coreMembers === true && m.image)
      : TEAM_MEMBERS.filter(m => m.department === activeFilter && !m.coreMembers);
    return [...result].sort((a, b) => {
      const aHasPhoto = Boolean(a.image);
      const bHasPhoto = Boolean(b.image);
      if (aHasPhoto === bHasPhoto) return 0;
      return aHasPhoto ? -1 : 1;
    });
  }, [activeFilter]);

  // GSAP header scroll reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!headerRef.current) return;
      gsap.from(Array.from(headerRef.current.children), {
        opacity: 0,
        y: 44,
        duration: 1,
        stagger: 0.14,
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

  // Re-animate cards when the selected team changes.
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.team-card');
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 28, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [filtered]);

  return (
    <section
      ref={sectionRef}
      id="team-directory"
      className="relative py-20 sm:py-24 overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            top: '-8rem', left: '50%', transform: 'translateX(-50%)',
            width: '70rem', height: '28rem',
            background: 'rgba(246,198,75,0.035)',
            filter: 'blur(140px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: '60%', right: '-10rem',
            width: '30rem', height: '30rem',
            background: 'rgba(246,198,75,0.025)',
            filter: 'blur(100px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: 0, left: 0,
            width: '25rem', height: '25rem',
            background: 'rgba(246,198,75,0.02)',
            filter: 'blur(90px)',
          }}
        />
        {/* Top border line */}
        <div
          className="absolute top-0 inset-x-0"
          style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(246,198,75,0.30), transparent)' }}
        />
        <ParticleCanvas />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">

        {/* ── Section Header ── */}
        <div ref={headerRef} className="flex flex-col items-center text-center gap-4 mb-10">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full
              border border-[#F6C64B]/25 text-[#F6C64B]
              text-xs font-bold uppercase tracking-[0.25em]"
            style={{ background: 'rgba(246,198,75,0.08)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C64B] animate-pulse" />
            The Minds Behind KNOW-I
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display
            text-white tracking-[-0.04em] leading-[1.05]">
            Meet Our{' '}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(90deg, #FFD54A, #F6C64B, #F6A623)' }}
            >
              Team
            </span>
          </h2>

          {/* Subtitle */}
          <p className="max-w-2xl text-base sm:text-lg text-white/60 leading-relaxed">
            Meet the passionate innovators, developers, designers, researchers, and leaders
            driving our AI &amp; ML Research Club.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mt-1">
            {[
              {
                num: TEAM_MEMBERS.filter(member =>
                  !member.coreMembers
                  && TEAM_CATEGORIES.includes(member.department)
                  && member.department !== 'Faculty Coordinators'
                ).length,
                label: 'Team Members',
              },
              { num: TEAM_CATEGORIES.filter(category => category !== 'Faculty Coordinators').length, label: 'Subteams' },
              { num: TEAM_MEMBERS.filter(member => member.department === 'Faculty Coordinators').length, label: 'Faculty Coordinators' },
            ].map(({ num, label }) => (
              <div key={label} className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#F6C64B] font-display leading-none">{num}</span>
                <span className="text-xs uppercase tracking-widest text-white/35 mt-1">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 mb-10">
          <FilterTabs active={activeFilter} onChange={setActiveFilter} />
        </div>

        {/* ── Horizontal Scroll Carousel ── */}
        {filtered.length === 0 ? (
          <EmptyState key="empty" query="" />
        ) : (
          <div ref={gridRef} className="relative">
            {/* Fade edges — only visible when content overflows */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-14 z-10"
              style={{ background: 'linear-gradient(90deg, #050505 0%, transparent 100%)' }} />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-14 z-10"
              style={{ background: 'linear-gradient(270deg, #050505 0%, transparent 100%)' }} />

            {/* Arrow buttons — hidden for small sets */}
            {filtered.length > 4 && (
              <>
                <button
                  onClick={() => teamTrackRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
                  className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full
                    border border-[#F6C64B]/30 text-[#F6C64B] flex items-center justify-center
                    hover:bg-[#F6C64B] hover:text-[#050505] transition-all duration-300
                    shadow-[0_0_20px_rgba(246,198,75,0.2)] backdrop-blur-sm"
                  style={{ background: 'rgba(5,5,5,0.85)' }}
                  aria-label="Scroll team left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => teamTrackRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
                  className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full
                    border border-[#F6C64B]/30 text-[#F6C64B] flex items-center justify-center
                    hover:bg-[#F6C64B] hover:text-[#050505] transition-all duration-300
                    shadow-[0_0_20px_rgba(246,198,75,0.2)] backdrop-blur-sm"
                  style={{ background: 'rgba(5,5,5,0.85)' }}
                  aria-label="Scroll team right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <div
              ref={teamTrackRef}
              className={`flex gap-5 pb-4 ${
                filtered.length <= 4
                  ? 'flex-wrap justify-center'
                  : 'overflow-x-auto snap-x snap-mandatory'
              }`}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filtered.map(member => (
                <div
                  key={member.id}
                  className="team-card-wrapper flex-shrink-0 snap-start w-[80vw] sm:w-[42vw] lg:w-[calc(25%-1.25rem)] xl:w-[22%]"
                >
                  <MemberCard member={member} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Keyframe injection */}
      <style>{`
        @keyframes teamSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Team;
