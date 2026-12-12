// Main rendering coordination loop and 3D projection for KNOW-I Hero Animation

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = (canvas.width = canvas.offsetWidth);
  let H = (canvas.height = canvas.offsetHeight);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = W / 2;
    const cy = H / 2;
    mouse.tx = (e.clientX - rect.left - cx) / cx;
    mouse.ty = (e.clientY - rect.top - cy) / cy;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.tx = 0;
    mouse.ty = 0;
  });

  // Setup instances
  let scale = Math.min(W, H) / 520;
  const brain = new Brain3D(W / 2, H / 2, scale);
  const particles = new ParticleSystem(W, H, scale);

  window.addEventListener('resize', () => {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    scale = Math.min(W, H) / 520;
    brain.update(W / 2, H / 2, scale);
    particles.update(W, H, scale);
  });

  const GOLD = { r: 246, g: 198, b: 75 };
  const WHITE = { r: 255, g: 253, b: 245 };
  const TAU = Math.PI * 2;
  const fov = 420;

  let time = 0;
  let rotX = -0.15;
  let rotY = 0;
  let sweepY = -H;

  const glow = (x, y, radius, color, alpha) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${color.r},${color.g},${color.b},${alpha})`);
    g.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const lerp = (a, b, t) => a + (b - a) * t;

  const render = () => {
    time += 0.016;

    // Clear Canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, W, H);

    // Render Background Dust Particles
    particles.dust.forEach((d) => {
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

    // Soft Golden Ambient Glow behind Brain
    const glowRadius = 240 * scale;
    const pulseIntensity = 0.045 + 0.015 * Math.sin(time * 1.5);
    glow(cx, cy, glowRadius, GOLD, pulseIntensity);

    // Floating motion variables
    const floatY = Math.sin(time * 0.9) * 8 * scale;
    const scaleBreathe = 1 + 0.022 * Math.sin(time * 1.4);

    // Mouse easing
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;

    rotY = time * 0.15 + mouse.x * 0.55;
    rotX = -0.15 + mouse.y * 0.35;

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // Projection calculation for brain nodes
    brain.nodes.forEach((n) => {
      const lx = n.baseX * scaleBreathe;
      const ly = n.baseY * scaleBreathe;
      const lz = n.baseZ * scaleBreathe;

      const x1 = lx * cosY - lz * sinY;
      const z1 = lx * sinY + lz * cosY;

      const y2 = ly * cosX - z1 * sinX;
      const z2 = ly * sinX + z1 * cosX;

      n.rx = x1;
      n.ry = y2;
      n.rz = z2;

      const scaleDepth = fov / (fov + z2);
      n.px = cx + x1 * scaleDepth;
      n.py = cy + y2 * scaleDepth + floatY;
      n.pSize = Math.max(0.2, n.r * scaleDepth * 1.3);
    });

    // Update light sweep speed and location
    sweepY += 2.8 * scale;
    if (sweepY > H + 200 * scale) {
      sweepY = -250 * scale;
    }

    // Projection calculation for orbit particles
    const orbitsProjected = [];
    particles.orbits.forEach((orbit) => {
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
        alpha: scaleDepth * 0.75
      });
    });

    // Depth Sorting List
    const drawList = [];

    brain.nodes.forEach((n) => {
      drawList.push({ type: 'node', z: n.rz, data: n });
    });

    brain.edges.forEach((e) => {
      const midZ = (e.a.rz + e.b.rz) / 2;
      drawList.push({ type: 'edge', z: midZ, data: e });
    });

    orbitsProjected.forEach((o) => {
      drawList.push({ type: 'orbit', z: o.pz, data: o });
    });

    drawList.sort((a, b) => b.z - a.z);

    // Draw elements
    drawList.forEach((item) => {
      if (item.type === 'edge') {
        const e = item.data;
        const ax = e.a.px;
        const ay = e.a.py;
        const bx = e.b.px;
        const by = e.b.py;

        const isCoreEdge = e.a.isCore || e.b.isCore;
        const depthAlpha = Math.max(0.04, Math.min(0.38, fov / (fov + item.z)));
        let alpha = depthAlpha * (isCoreEdge ? 0.95 : 0.65);

        if (mouse.x !== 0 || mouse.y !== 0) {
          const mxPx = cx + mouse.x * cx;
          const myPx = cy + mouse.y * cy;
          const midX = (ax + bx) / 2;
          const midY = (ay + by) / 2;
          const distToMouse = Math.hypot(midX - mxPx, midY - myPx);
          if (distToMouse < 90 * scale) {
            alpha = Math.min(0.9, alpha * 2.2);
          }
        }

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${alpha})`;
        ctx.lineWidth = (isCoreEdge ? 0.95 : 0.5) * scale;
        ctx.stroke();

        if (e.active) {
          e.pulseProgress += e.pulseSpeed;
          if (e.pulseProgress > 1) {
            e.pulseProgress = 0;
            e.active = Math.random() > 0.08;
          }
          const pX = ax + (bx - ax) * e.pulseProgress;
          const pY = ay + (by - ay) * e.pulseProgress;

          ctx.beginPath();
          ctx.arc(pX, pY, 1.3 * scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${WHITE.r}, ${WHITE.g}, ${WHITE.b}, ${alpha * 2.8})`;
          ctx.fill();
        }
      } else if (item.type === 'node') {
        const n = item.data;
        const inSweep = Math.abs(n.py - sweepY) < 45 * scale;
        const sweepBoost = inSweep ? 2.5 : 1.0;

        const nodePulse = 0.55 + 0.45 * Math.sin(time * n.pulseSpeed + n.pulseOffset);
        const depthAlpha = Math.max(0.12, Math.min(1.0, fov / (fov + item.z)));
        const alpha = depthAlpha * n.glow * nodePulse * sweepBoost;

        if (alpha > 0.5 && n.pSize > 1.2 * scale) {
          const glowR = n.pSize * 4.5 * alpha;
          glow(n.px, n.py, glowR, GOLD, alpha * 0.28);
        }

        ctx.beginPath();
        ctx.arc(n.px, n.py, n.pSize, 0, TAU);
        ctx.fillStyle = `rgba(${sweepBoost > 1.2 ? WHITE.r : GOLD.r}, ${sweepBoost > 1.2 ? WHITE.g : GOLD.g}, ${sweepBoost > 1.2 ? WHITE.b : GOLD.b}, ${Math.min(1, alpha)})`;
        ctx.fill();
      } else if (item.type === 'orbit') {
        const o = item.data;
        ctx.beginPath();
        ctx.arc(o.px, o.py, o.pSize, 0, TAU);
        ctx.fillStyle = `rgba(${o.color.r}, ${o.color.g}, ${o.color.b}, ${o.alpha})`;
        ctx.fill();
      }
    });

    // Light sweep gradient overlay
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const sweepGradient = ctx.createLinearGradient(0, sweepY - 50 * scale, 0, sweepY + 50 * scale);
    sweepGradient.addColorStop(0, 'rgba(246, 198, 75, 0)');
    sweepGradient.addColorStop(0.5, `rgba(246, 198, 75, ${0.03 * scaleBreathe})`);
    sweepGradient.addColorStop(1, 'rgba(246, 198, 75, 0)');
    ctx.fillStyle = sweepGradient;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
});
