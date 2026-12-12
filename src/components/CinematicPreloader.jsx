import React, { useEffect, useRef, useState } from 'react';

const knowiLogoPath = '/knowi.jpeg';

// 9 Phases constants
const PHASE_VOID = 0;          // 0.0 - 0.6s
const PHASE_NEURAL = 1;        // 0.6 - 1.5s
const PHASE_ZOOM = 2;          // 1.5 - 2.2s
const PHASE_COLLAPSE = 3;      // 2.2 - 2.8s
const PHASE_BURST = 4;         // 2.8 - 3.2s
const PHASE_LOGO_REVEAL = 5;   // 3.2 - 3.8s
const PHASE_BRAND_TEXT = 6;    // 3.8 - 4.3s
const PHASE_TAGLINE = 7;       // 4.3 - 4.7s
const PHASE_TRANSITION = 8;    // 4.7 - 5.2s

export default function CinematicPreloader({ onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const logoWrapperRef = useRef(null);
  const [phase, setPhase] = useState(PHASE_VOID);
  const [targetLogoRect, setTargetLogoRect] = useState(null);

  // We find the header logo element to animate the preloader logo directly to it in phase 9
  useEffect(() => {
    // Look for navbar logo container (or approximate it if not mounted)
    const findNavbarLogo = () => {
      // The logo has className containing 'h-9 w-9'
      const navLogo = document.querySelector('header img[alt="KNOW-I logo"]') || document.querySelector('header .h-9.w-9');
      if (navLogo) {
        const rect = navLogo.getBoundingClientRect();
        setTargetLogoRect(rect);
      } else {
        // Fallback target: Top left corner of the screen
        setTargetLogoRect({
          left: 48,
          top: 24,
          width: 36,
          height: 36
        });
      }
    };

    // Delay slightly to let the layout settle or compute dynamically
    const timer = setTimeout(findNavbarLogo, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Easing helpers
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInBack = (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return c3 * t * t * t - c1 * t * t;
    };

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle Setup
    const particles = [];
    const particleCount = 120;

    // Logo layout target positions (Simplified K lettermark / futuristic hexagon nodes inside center area)
    const logoNodes = [];
    // Design a neat hexagonal/neural geometry outlining "K" & "I" structure:
    // Left vertical bar of K
    logoNodes.push({ x: -60, y: -80 }, { x: -60, y: -40 }, { x: -60, y: 0 }, { x: -60, y: 40 }, { x: -60, y: 80 });
    // K diagonals
    logoNodes.push({ x: -20, y: -40 }, { x: 20, y: -80 });
    logoNodes.push({ x: -20, y: 0 });
    logoNodes.push({ x: 20, y: 40 }, { x: 60, y: 80 });
    // Dot of I and I body
    logoNodes.push({ x: 110, y: -80 }); // dot
    logoNodes.push({ x: 110, y: -30 }, { x: 110, y: 10 }, { x: 110, y: 50 }, { x: 110, y: 90 }); // line

    // Fill up remaining node slots with random outer orbit nodes
    while (logoNodes.length < particleCount) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 180 + Math.random() * 80;
      logoNodes.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius
      });
    }

    class Particle {
      constructor(index) {
        this.index = index;
        this.resetDrift();
        this.x = this.driftX;
        this.y = this.driftY;
        this.size = Math.random() * 1.8 + 0.6;
        this.speedScale = Math.random() * 0.4 + 0.8;
        this.angle = Math.random() * Math.PI * 2;
        this.depth = Math.random(); // Parallax value (0 to 1)
        this.targetNode = logoNodes[index];
      }

      resetDrift() {
        const radius = Math.random() * Math.min(width, height) * 0.45;
        const angle = Math.random() * Math.PI * 2;
        this.driftX = width / 2 + Math.cos(angle) * radius;
        this.driftY = height / 2 + Math.sin(angle) * radius;
        this.vx = (Math.random() - 0.5) * 0.22;
        this.vy = (Math.random() - 0.5) * 0.22;
      }

      update(elapsedTime, phaseProgress, currentPhase) {
        if (currentPhase === PHASE_VOID || currentPhase === PHASE_NEURAL) {
          // Slow floating drift
          this.x += this.vx * this.speedScale;
          this.y += this.vy * this.speedScale;
          // Boundary bounce
          if (this.x < 0 || this.x > width) this.vx *= -1;
          if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        else if (currentPhase === PHASE_ZOOM) {
          // Parallax camera zoom: move slowly away from center
          const dx = this.x - width / 2;
          const dy = this.y - height / 2;
          const zoomRate = 0.003 * (1 + this.depth * 1.5) * this.speedScale;
          this.x += dx * zoomRate;
          this.y += dy * zoomRate;
        }
        else if (currentPhase === PHASE_COLLAPSE) {
          // Collapse toward center sphere
          const p = easeInBack(phaseProgress);
          const startX = this.x;
          const startY = this.y;
          const targetX = width / 2 + (Math.random() - 0.5) * 8;
          const targetY = height / 2 + (Math.random() - 0.5) * 8;
          this.x = startX + (targetX - startX) * p;
          this.y = startY + (targetY - startY) * p;
        }
        else if (currentPhase === PHASE_BURST) {
          // Burst out radially
          const p = easeOutCubic(phaseProgress);
          const angle = (this.index / particleCount) * Math.PI * 2 + this.angle * 0.2;
          const startX = width / 2;
          const startY = height / 2;
          const burstDist = (160 + this.depth * 180) * p;
          this.x = startX + Math.cos(angle) * burstDist;
          this.y = startY + Math.sin(angle) * burstDist;
        }
        else {
          // Form the logo structure
          const startX = this.x;
          const startY = this.y;
          const targetX = width / 2 + this.targetNode.x;
          const targetY = height / 2 + this.targetNode.y;

          // Interpolate with easeOutCubic
          const p = easeOutCubic(Math.min(phaseProgress * 1.3, 1));
          this.x = startX + (targetX - startX) * p;
          this.y = startY + (targetY - startY) * p;
        }
      }

      draw(currentPhase, phaseProgress) {
        ctx.beginPath();
        let opacity = 0.5;

        if (currentPhase === PHASE_VOID) {
          opacity = Math.min(phaseProgress * 0.6, 0.6);
        } else if (currentPhase === PHASE_COLLAPSE) {
          opacity = 0.6 + phaseProgress * 0.4;
        } else if (currentPhase >= PHASE_BURST) {
          opacity = 0.8;
        }

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 198, 75, ${opacity})`;
        ctx.shadowBlur = currentPhase >= PHASE_COLLAPSE ? 6 : 0;
        ctx.shadowColor = '#F6C64B';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(i));
    }

    // Timeline Configuration (Times in ms)
    const timeline = [
      { phase: PHASE_VOID, duration: 400 },
      { phase: PHASE_NEURAL, duration: 550 },
      { phase: PHASE_ZOOM, duration: 450 },
      { phase: PHASE_COLLAPSE, duration: 400 },
      { phase: PHASE_BURST, duration: 250 },
      { phase: PHASE_LOGO_REVEAL, duration: 450 },
      { phase: PHASE_BRAND_TEXT, duration: 900 },
      { phase: PHASE_TAGLINE, duration: 450 },
      { phase: PHASE_TRANSITION, duration: 600 },
    ];

    const startTime = performance.now();

    const loop = (time) => {
      const elapsed = time - startTime;

      let accumulatedTime = 0;
      let currentPhaseIdx = 0;
      let currentPhaseDuration = timeline[0].duration;

      for (let i = 0; i < timeline.length; i++) {
        accumulatedTime += timeline[i].duration;
        if (elapsed < accumulatedTime) {
          currentPhaseIdx = i;
          currentPhaseDuration = timeline[i].duration;
          break;
        }
        if (i === timeline.length - 1) {
          currentPhaseIdx = timeline.length - 1;
          currentPhaseDuration = timeline[i].duration;
        }
      }

      const currentPhase = timeline[currentPhaseIdx].phase;
      const phaseElapsed = elapsed - (accumulatedTime - currentPhaseDuration);
      const phaseProgress = Math.max(0, Math.min(phaseElapsed / currentPhaseDuration, 1));

      // Trigger state updates React side
      setPhase(currentPhase);

      // Render Loop
      ctx.clearRect(0, 0, width, height);

      // Update and Draw Particles
      particles.forEach((p) => {
        p.update(elapsed, phaseProgress, currentPhase);
        p.draw(currentPhase, phaseProgress);
      });

      // Draw Connections (Neural Network)
      if (currentPhase === PHASE_NEURAL || currentPhase === PHASE_ZOOM) {
        const threshold = 120;
        ctx.lineWidth = 0.65;
        let connectionBaseOpacity = 0.22;

        if (currentPhase === PHASE_NEURAL) {
          connectionBaseOpacity = phaseProgress * 0.22;
        }

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < threshold) {
              const alpha = (1 - dist / threshold) * connectionBaseOpacity;
              ctx.strokeStyle = `rgba(246, 198, 75, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw Energy Sphere Core
      if (currentPhase === PHASE_COLLAPSE) {
        const sphereRadius = Math.max(2, phaseProgress * 36);
        const gradient = ctx.createRadialGradient(
          width / 2, height / 2, 0,
          width / 2, height / 2, sphereRadius
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.25, 'rgba(246, 198, 75, 1)');
        gradient.addColorStop(0.8, 'rgba(246, 198, 75, 0.22)');
        gradient.addColorStop(1, 'rgba(246, 198, 75, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, sphereRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (currentPhase === PHASE_BURST) {
        // Shockwave Ring Expanding
        const maxRingRadius = Math.min(width, height) * 0.38;
        const currentRingRadius = maxRingRadius * phaseProgress;
        const ringOpacity = (1 - phaseProgress) * 0.65;

        ctx.strokeStyle = `rgba(246, 198, 75, ${ringOpacity})`;
        ctx.lineWidth = 4 * (1 - phaseProgress);
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, currentRingRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Central white burst flash
        const flashRadius = 40 * (1 - phaseProgress);
        if (flashRadius > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${1 - phaseProgress})`;
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, flashRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const totalTimelineDuration = timeline.reduce((acc, curr) => acc + curr.duration, 0);
      if (elapsed < totalTimelineDuration) {
        animationFrameId = requestAnimationFrame(loop);
      } else {
        onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [onComplete]);

  // Phase 9 Flight Transition styles
  let transformStyle = {};
  if (phase === PHASE_TRANSITION && targetLogoRect) {
    const currentCX = window.innerWidth / 2;
    const currentCY = window.innerHeight / 2;

    const targetCX = targetLogoRect.left + targetLogoRect.width / 2;
    const targetCY = targetLogoRect.top + targetLogoRect.height / 2;

    const deltaX = targetCX - currentCX;
    const deltaY = targetCY - currentCY;

    const targetScale = targetLogoRect.width / 112;

    transformStyle = {
      transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${targetScale})`,
      transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.55s ease',
      borderRadius: '0.75rem',
      opacity: 0.85
    };
  }

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[80] bg-[#050505] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-600 ${phase === PHASE_TRANSITION ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[34rem] w-[34rem] rounded-full bg-[rgba(246,198,75,0.065)] blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#030303_100%)]" />
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative flex flex-col items-center gap-7 select-none">
        <div
          ref={logoWrapperRef}
          style={transformStyle}
          className={`relative h-28 w-28 rounded-[2rem] border overflow-hidden bg-[#080808]/85 flex items-center justify-center shadow-[0_0_80px_rgba(246,198,75,0.18)] transition-all duration-700 ${phase >= PHASE_BURST ? 'border-[rgba(246,198,75,0.35)] scale-100 opacity-100' : 'border-white/5 scale-75 opacity-0'
            }`}
        >
          {phase >= PHASE_LOGO_REVEAL && (
            <svg
              className={`absolute inset-0 w-full h-full p-4 z-10 cinematic-logo-svg transition-opacity duration-500 ${phase >= PHASE_BRAND_TEXT ? 'opacity-0' : 'opacity-100'
                }`}
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polygon
                points="50,6 88,28 88,72 50,94 12,72 12,28"
                className="stroke-contour"
                stroke="#F6C64B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M32 28 V72 M32 50 L48 28 M32 50 L48 72"
                className="stroke-lettermark"
                stroke="#F6C64B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="68" cy="28" r="3.5" fill="#F6C64B" className="stroke-accent-dot" />
              <path
                d="M68 40 V72"
                className="stroke-lettermark-i"
                stroke="#F6C64B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          )}

          <div
            className={`absolute inset-0 w-full h-full transition-opacity duration-[800ms] ease-out ${phase >= PHASE_BRAND_TEXT ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <img
              src={knowiLogoPath}
              alt="KNOW-I logo fill"
              className="w-full h-full object-cover scale-[1.2]"
              width="112"
              height="112"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(246,198,75,0.12)] to-transparent pointer-events-none mix-blend-color-dodge" />
            <div className="absolute inset-0 cinematic-sweep bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-25deg] -translate-x-[200%]" />
          </div>
        </div>

        <div
          className={`text-4xl font-extrabold tracking-wider font-display text-white transition-all duration-700 ${phase >= PHASE_BRAND_TEXT ? 'opacity-100 translate-y-0 cinematic-brand-text' : 'opacity-0 translate-y-4'
            }`}
        >
          KNOW-<span className="text-[#F6C64B]">I</span>
        </div>

        <div
          className={`text-xs text-white/50 tracking-[0.3em] uppercase transition-all duration-[800ms] ${phase >= PHASE_TAGLINE ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
        >
          AI & ML Research Club · CSE · SVCE
        </div>
      </div>
    </div>
  );
}
