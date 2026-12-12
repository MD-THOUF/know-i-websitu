import React, { useRef, useEffect } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// PREMIUM FUTURISTIC 3D HUMAN BRAIN VISUALIZATION (ANATOMICAL WIREFRAME)
// ─────────────────────────────────────────────────────────────────────────────

const GOLD = { r: 246, g: 198, b: 75 };
const WHITE = { r: 255, g: 253, b: 245 };
const TAU = Math.PI * 2;

export default function HeroAnimation() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = W / 2;
      const cy = H / 2;
      mouseRef.current.tx = (e.clientX - rect.left - cx) / cx;
      mouseRef.current.ty = (e.clientY - rect.top - cy) / cy;
    };

    const onMouseLeave = () => {
      mouseRef.current.tx = 0;
      mouseRef.current.ty = 0;
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // ─────────────────────────────────────────────────────────────────────────
    // ANATOMICAL 3D BRAIN STRUCTURE GENERATOR
    // ─────────────────────────────────────────────────────────────────────────
    const nodes = [];
    const scaleFactor = Math.min(W, H) / 520;
    
    // Scale parameters to fit layout
    const cerebrumScaleX = 145 * scaleFactor;
    const cerebrumScaleY = 105 * scaleFactor;
    const cerebrumScaleZ = 100 * scaleFactor;

    // 1. CEREBRUM (Left and Right Hemispheres with realistic gyri folds)
    const uSteps = 15;
    const vSteps = 22;

    for (let i = 0; i < uSteps; i++) {
      const u = (i / (uSteps - 1)) * Math.PI - Math.PI / 2; // latitude (-pi/2 to pi/2)
      for (let j = 0; j < vSteps; j++) {
        const v = (j / vSteps) * TAU; // longitude (0 to 2pi)

        // Mathematical model of gyri (winding grooves and ridges)
        // Combining two frequencies of sine waves to form organic, non-linear folds
        const gyriWave = Math.sin(7.5 * u) * Math.cos(7.5 * v) + 0.3 * Math.sin(15 * u) * Math.cos(15 * v);
        const R_mod = 1.0 + 0.12 * gyriWave;

        // Base ellipsoid points
        let lx = cerebrumScaleX * Math.cos(u) * Math.cos(v) * R_mod;
        let ly = cerebrumScaleY * Math.sin(u) * R_mod;
        let lz = cerebrumScaleZ * Math.cos(u) * Math.sin(v) * R_mod;

        // Separate hemispheres along the longitudinal fissure (deep groove at z = 0)
        const hemSide = lz >= 0 ? 1 : -1;
        // Pull points in slightly towards center to define the deep fissure
        const fissurePull = Math.max(0, 1 - Math.abs(lz) / (40 * scaleFactor));
        lz += hemSide * 8 * scaleFactor * (1 - fissurePull);

        // Adjust temporal lobe protrusion & frontal narrowing
        if (lx < 0) {
          // Front of brain: narrow slightly
          ly *= 0.95;
          lz *= 0.9;
        } else {
          // Back of brain: slightly wider
          ly *= 1.02;
        }

        // Shift cerebrum upward to make room for stem/cerebellum
        const displacementY = -22 * scaleFactor;

        nodes.push({
          x: lx,
          y: ly + displacementY,
          z: lz,
          baseX: lx,
          baseY: ly + displacementY,
          baseZ: lz,
          r: (1.2 + Math.random() * 1.5) * scaleFactor,
          color: GOLD,
          // Calculate ridge factor to highlight peaks (gyri) with brighter glow
          ridge: (gyriWave + 1.3) / 2.6,
          pulseOffset: Math.random() * TAU,
          pulseSpeed: 1.2 + Math.random() * 1.8,
          type: 'cerebrum'
        });
      }
    }

    // 2. CEREBELLUM (Smaller structure at the bottom back/right)
    const cbStepsU = 8;
    const cbStepsV = 12;
    const cbScaleX = 55 * scaleFactor;
    const cbScaleY = 38 * scaleFactor;
    const cbScaleZ = 50 * scaleFactor;
    const cbCenterX = 68 * scaleFactor;  // Posterior shift
    const cbCenterY = 55 * scaleFactor;  // Inferior shift
    const cbCenterZ = 0;

    for (let i = 0; i < cbStepsU; i++) {
      const u = (i / (cbStepsU - 1)) * Math.PI - Math.PI / 2;
      for (let j = 0; j < cbStepsV; j++) {
        const v = (j / cbStepsV) * TAU;

        // Tighter, parallel horizontal folds for the cerebellum structure
        const cbWave = Math.sin(12 * u);
        const R_mod = 1.0 + 0.08 * cbWave;

        const lx = cbScaleX * Math.cos(u) * Math.cos(v) * R_mod + cbCenterX;
        const ly = cbScaleY * Math.sin(u) * R_mod + cbCenterY;
        const lz = cbScaleZ * Math.cos(u) * Math.sin(v) * R_mod + cbCenterZ;

        nodes.push({
          x: lx,
          y: ly,
          z: lz,
          baseX: lx,
          baseY: ly,
          baseZ: lz,
          r: (1.0 + Math.random() * 1.0) * scaleFactor,
          color: GOLD,
          ridge: (cbWave + 1) / 2,
          pulseOffset: Math.random() * TAU,
          pulseSpeed: 2.0,
          type: 'cerebellum'
        });
      }
    }

    // 3. BRAINSTEM (Tube extending down from center/bottom)
    const stemRows = 7;
    const stemCircum = 8;
    const stemScaleY = 85 * scaleFactor;
    const stemCenterY = 45 * scaleFactor;
    const stemCenterX = 10 * scaleFactor;

    for (let r = 0; r < stemRows; r++) {
      const t = r / (stemRows - 1); // 0 to 1
      const yPos = stemCenterY + t * stemScaleY;
      const radius = (20 - t * 8) * scaleFactor; // Tapers downwards

      for (let c = 0; c < stemCircum; c++) {
        const angle = (c / stemCircum) * TAU;
        const lx = Math.cos(angle) * radius + stemCenterX;
        const lz = Math.sin(angle) * radius;

        nodes.push({
          x: lx,
          y: yPos,
          z: lz,
          baseX: lx,
          baseY: yPos,
          baseZ: lz,
          r: (1.4 + Math.random() * 0.8) * scaleFactor,
          color: GOLD,
          ridge: 0.5,
          pulseOffset: Math.random() * TAU,
          pulseSpeed: 1.5,
          type: 'stem'
        });
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // CONNECTIVE NEURAL WIREFRAME (FITTING FOLDS)
    // ─────────────────────────────────────────────────────────────────────────
    const edges = [];
    const maxDistCerebrum = 38 * scaleFactor;
    const maxDistCerebellum = 24 * scaleFactor;
    const maxDistStem = 28 * scaleFactor;

    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      const targets = [];

      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];

        // Ensure nodes only connect to nodes of their same anatomical structure
        if (n1.type !== n2.type) continue;

        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dz = n1.z - n2.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        let maxDist = maxDistCerebrum;
        if (n1.type === 'cerebellum') maxDist = maxDistCerebellum;
        if (n1.type === 'stem') maxDist = maxDistStem;

        if (dist < maxDist) {
          targets.push({ node: n2, dist });
        }
      }

      // Connect closest neighbors to preserve cortical folding contours
      targets.sort((a, b) => a.dist - b.dist);
      targets.slice(0, 3).forEach((t) => {
        edges.push({
          a: n1,
          b: t.node,
          pulseProgress: Math.random(),
          pulseSpeed: 0.005 + Math.random() * 0.008,
          active: Math.random() > 0.12,
        });
      });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // ORBITING NEURAL PARTICLES
    // ─────────────────────────────────────────────────────────────────────────
    const orbits = [];
    const orbitCount = 42;
    for (let i = 0; i < orbitCount; i++) {
      orbits.push({
        angle: Math.random() * TAU,
        speed: 0.004 + Math.random() * 0.006,
        radius: (150 + Math.random() * 85) * scaleFactor,
        tiltX: (Math.random() - 0.5) * 0.6,
        tiltZ: (Math.random() - 0.5) * 0.6,
        size: (0.7 + Math.random() * 1.5) * scaleFactor,
        color: Math.random() > 0.75 ? WHITE : GOLD,
      });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // DUST FIELDS
    // ─────────────────────────────────────────────────────────────────────────
    const dustParticles = [];
    const dustCount = 35;
    for (let i = 0; i < dustCount; i++) {
      dustParticles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: 0.5 + Math.random() * 0.8,
        alpha: 0.08 + Math.random() * 0.35,
      });
    }

    // ─────────────────────────────────────────────────────────────────────────
    // COORDINATED RENDERING ENGINE
    // ─────────────────────────────────────────────────────────────────────────
    let time = 0;
    let frameId = null;

    const fov = 450;
    let rotX = -0.15;
    let rotY = 0;

    let sweepY = -H;
    let sweepSpeed = 2.5 * scaleFactor;

    const render = () => {
      time += 0.016;

      // Transparent Canvas rendering to blend cleanly with the hero background
      ctx.clearRect(0, 0, W, H);

      // Render drifting background dust particles
      dustParticles.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = W;
        if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H;
        if (d.y > H) d.y = 0;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, TAU);
        ctx.fillStyle = `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${d.alpha})`;
        ctx.fill();
      });

      const cx = W / 2;
      const cy = H / 2;

      // Soft volumetric gold glow centered behind the brain shape
      const glowR = 260 * scaleFactor;
      const radialGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      const pulseIntensity = 0.05 + 0.015 * Math.sin(time * 1.3);
      radialGlow.addColorStop(0, `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${pulseIntensity})`);
      radialGlow.addColorStop(0.5, `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${pulseIntensity * 0.35})`);
      radialGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(cx - glowR, cy - glowR, glowR * 2, glowR * 2);

      // Easing functions for breathing and floating vectors
      const floatY = Math.sin(time * 0.8) * 9 * scaleFactor;
      const scaleBreathe = 1.0 + 0.024 * Math.sin(time * 1.35);

      // Cursor movement tracking
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.07;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.07;

      // Update 3D Rotations
      rotY = time * 0.12 + mouseRef.current.x * 0.48;
      rotX = -0.10 + mouseRef.current.y * 0.28;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Project Nodes
      nodes.forEach((node) => {
        const lx = node.baseX * scaleBreathe;
        const ly = node.baseY * scaleBreathe;
        const lz = node.baseZ * scaleBreathe;

        let x1 = lx * cosY - lz * sinY;
        let z1 = lx * sinY + lz * cosY;

        let y2 = ly * cosX - z1 * sinX;
        let z2 = ly * sinX + z1 * cosX;

        node.rx = x1;
        node.ry = y2;
        node.rz = z2;

        const scaleDepth = fov / (fov + z2);
        node.px = cx + x1 * scaleDepth;
        node.py = cy + y2 * scaleDepth + floatY;
        node.pSize = Math.max(0.3, node.r * scaleDepth * 1.35);
      });

      // Update sweep trigger
      sweepY += sweepSpeed;
      if (sweepY > H + 220 * scaleFactor) {
        sweepY = -280 * scaleFactor;
      }

      // Project Orbits
      const orbitsProjected = [];
      orbits.forEach((orbit) => {
        orbit.angle += orbit.speed;
        const ox = Math.cos(orbit.angle) * orbit.radius;
        const oz = Math.sin(orbit.angle) * orbit.radius;
        const tiltedY = ox * orbit.tiltX + oz * orbit.tiltZ;

        const x1 = ox * cosY - oz * sinY;
        const z1 = ox * sinY + oz * cosY;

        const y2 = tiltedY * cosX - z1 * sinX;
        const z2 = tiltedY * sinX + z1 * cosX;

        const scaleDepth = fov / (fov + z2);
        orbitsProjected.push({
          px: cx + x1 * scaleDepth,
          py: cy + y2 * scaleDepth + floatY,
          pz: z2,
          pSize: orbit.size * scaleDepth,
          color: orbit.color,
          alpha: scaleDepth * 0.70,
        });
      });

      // 3D Depth sorting list
      const drawList = [];

      nodes.forEach((n) => {
        drawList.push({ type: 'node', z: n.rz, data: n });
      });

      edges.forEach((e) => {
        const midZ = (e.a.rz + e.b.rz) / 2;
        drawList.push({ type: 'edge', z: midZ, data: e });
      });

      orbitsProjected.forEach((o) => {
        drawList.push({ type: 'orbit', z: o.pz, data: o });
      });

      drawList.sort((a, b) => b.z - a.z);

      // Render elements in depth order
      drawList.forEach((item) => {
        if (item.type === 'edge') {
          const e = item.data;
          const ax = e.a.px;
          const ay = e.a.py;
          const bx = e.b.px;
          const by = e.b.py;

          // Connective edges transparency based on depth & ridge factor
          const depthAlpha = Math.max(0.04, Math.min(0.42, fov / (fov + item.z)));
          // Highlight connection lines on the ridge gyri peaks
          const averageRidge = (e.a.ridge + e.b.ridge) / 2;
          let alpha = depthAlpha * (0.45 + averageRidge * 0.75);

          // Elevate intensity if mouse is within proximity range
          if (mouseRef.current.x !== 0 || mouseRef.current.y !== 0) {
            const mxPx = cx + mouseRef.current.x * cx;
            const myPx = cy + mouseRef.current.y * cy;
            const midX = (ax + bx) / 2;
            const midY = (ay + by) / 2;
            const dist = Math.hypot(midX - mxPx, midY - myPx);
            if (dist < 100 * scaleFactor) {
              alpha = Math.min(0.95, alpha * 2.0);
            }
          }

          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${alpha})`;
          ctx.lineWidth = (0.55 + averageRidge * 0.8) * scaleFactor;
          ctx.stroke();

          // Active Synapse energy pulses traveling through lines
          if (e.active) {
            e.pulseProgress += e.pulseSpeed;
            if (e.pulseProgress > 1) {
              e.pulseProgress = 0;
              e.active = Math.random() > 0.10;
            }

            const pX = ax + (bx - ax) * e.pulseProgress;
            const pY = ay + (by - ay) * e.pulseProgress;

            ctx.beginPath();
            ctx.arc(pX, pY, 1.4 * scaleFactor, 0, TAU);
            ctx.fillStyle = `rgba(${WHITE.r}, ${WHITE.g}, ${WHITE.b}, ${alpha * 3.0})`;
            ctx.fill();
          }
        } else if (item.type === 'node') {
          const n = item.data;

          // Light sweep boost
          const inSweep = Math.abs(n.py - sweepY) < 45 * scaleFactor;
          const sweepBoost = inSweep ? 2.6 : 1.0;

          // Calculate final alpha based on node ridge factor (gyri peak)
          const nodePulse = 0.5 + 0.5 * Math.sin(time * n.pulseSpeed + n.pulseOffset);
          const depthAlpha = Math.max(0.12, Math.min(1.0, fov / (fov + item.z)));
          const alpha = depthAlpha * (0.2 + n.ridge * 0.8) * nodePulse * sweepBoost;

          // Radial bloom glow behind ridge nodes to create high quality depth
          if (alpha > 0.55 && n.ridge > 0.6) {
            const glowSize = n.pSize * 5.0 * alpha;
            const nodeGlow = ctx.createRadialGradient(n.px, n.py, 0, n.px, n.py, glowSize);
            nodeGlow.addColorStop(0, `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${alpha * 0.32})`);
            nodeGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');
            ctx.fillStyle = nodeGlow;
            ctx.beginPath();
            ctx.arc(n.px, n.py, glowSize, 0, TAU);
            ctx.fill();
          }

          // Node center point
          ctx.beginPath();
          ctx.arc(n.px, n.py, n.pSize * (0.8 + n.ridge * 0.4), 0, TAU);
          ctx.fillStyle = `rgba(${sweepBoost > 1.2 ? WHITE.r : GOLD.r}, ${sweepBoost > 1.2 ? WHITE.g : GOLD.g}, ${sweepBoost > 1.2 ? WHITE.b : GOLD.b}, ${Math.min(1, alpha * 1.25)})`;
          ctx.fill();
        } else if (item.type === 'orbit') {
          const o = item.data;
          ctx.beginPath();
          ctx.arc(o.px, o.py, o.pSize, 0, TAU);
          ctx.fillStyle = `rgba(${o.color.r}, ${o.color.g}, ${o.color.b}, ${o.alpha})`;
          ctx.fill();
        }
      });

      frameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      const sNew = Math.min(W, H) / 520;

      nodes.forEach((n) => {
        n.r = (n.r / scaleFactor) * sNew;
        n.baseX = (n.baseX / scaleFactor) * sNew;
        n.baseY = (n.baseY / scaleFactor) * sNew;
        n.baseZ = (n.baseZ / scaleFactor) * sNew;
      });

      orbits.forEach((o) => {
        o.radius = (o.radius / scaleFactor) * sNew;
        o.size = (o.size / scaleFactor) * sNew;
      });

      sweepSpeed = 2.5 * sNew;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{
        display: 'block',
        background: 'transparent',
        touchAction: 'none',
      }}
      aria-label="3D Anatomical AI Neural Brain Visualization"
    />
  );
}
