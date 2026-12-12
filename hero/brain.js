// 3D Neural Brain Topology & Edge Connections for KNOW-I Hero Animation

class Brain3D {
  constructor(cx, cy, scale) {
    this.cx = cx;
    this.cy = cy;
    this.scale = scale;
    this.nodes = [];
    this.edges = [];
    this.generate();
  }

  generate() {
    this.nodes = [];
    this.edges = [];
    const brainScale = 145 * this.scale;
    const GOLD = { r: 246, g: 198, b: 75 };

    // Generate Left & Right hemispheres
    const lobes = [
      { side: -1, color: GOLD }, // Left
      { side: 1, color: GOLD }   // Right
    ];

    lobes.forEach(lobe => {
      const uSteps = 12;
      const vSteps = 16;
      for (let i = 0; i < uSteps; i++) {
        const u = (i / (uSteps - 1)) * Math.PI - Math.PI / 2;
        for (let j = 0; j < vSteps; j++) {
          const v = (j / vSteps) * Math.PI * 2;

          const deformation = 1 + 0.12 * Math.cos(7 * u) * Math.sin(7 * v);
          const rx = 1.0 * brainScale * deformation;
          const ry = 1.15 * brainScale * deformation;
          const rz = 0.95 * brainScale * deformation;

          const lx = rx * Math.cos(u) * Math.cos(v);
          const ly = ry * Math.sin(u);
          const lz = rz * Math.cos(u) * Math.sin(v);

          const displacementX = lobe.side * 28 * this.scale;
          const displacementY = -12 * this.scale;

          this.nodes.push({
            x: lx + displacementX,
            y: ly + displacementY,
            z: lz,
            baseX: lx + displacementX,
            baseY: ly + displacementY,
            baseZ: lz,
            color: lobe.color,
            r: (0.9 + Math.random() * 1.5) * this.scale,
            glow: 0.15 + Math.random() * 0.85,
            pulseOffset: Math.random() * Math.PI * 2,
            pulseSpeed: 1.5 + Math.random() * 2,
            isCore: false
          });
        }
      }
    });

    // Stem / Cerebellum nodes
    const stemCount = 18;
    for (let i = 0; i < stemCount; i++) {
      const t = i / (stemCount - 1);
      const angle = t * Math.PI * 6;
      const radius = (20 - t * 12) * this.scale;
      const sx = Math.cos(angle) * radius;
      const sy = (70 + t * 65) * this.scale;
      const sz = Math.sin(angle) * radius + (Math.random() - 0.5) * 8 * this.scale;

      this.nodes.push({
        x: sx,
        y: sy,
        z: sz,
        baseX: sx,
        baseY: sy,
        baseZ: sz,
        color: GOLD,
        r: (1.2 + Math.random() * 1.2) * this.scale,
        glow: 0.3 + Math.random() * 0.7,
        pulseOffset: Math.random() * Math.PI * 2,
        pulseSpeed: 2,
        isCore: true
      });
    }

    // Connect edges based on proximity
    const maxConnectionDist = 65 * this.scale;
    for (let i = 0; i < this.nodes.length; i++) {
      const n1 = this.nodes[i];
      const targets = [];

      for (let j = i + 1; j < this.nodes.length; j++) {
        const n2 = this.nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dz = n1.z - n2.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxConnectionDist) {
          const sameSide = (n1.baseX * n2.baseX > 0) || n1.isCore || n2.isCore;
          if (sameSide || dist < 35 * this.scale) {
            targets.push({ node: n2, dist });
          }
        }
      }

      targets.sort((a, b) => a.dist - b.dist);
      targets.slice(0, 3).forEach(t => {
        this.edges.push({
          a: n1,
          b: t.node,
          pulseProgress: Math.random(),
          pulseSpeed: 0.006 + Math.random() * 0.008,
          active: Math.random() > 0.15
        });
      });
    }
  }

  update(cx, cy, scale) {
    this.cx = cx;
    this.cy = cy;
    this.scale = scale;
    this.generate();
  }
}
