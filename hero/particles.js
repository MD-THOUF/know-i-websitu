// Orbit & Background Dust Particle Generators for KNOW-I Hero Animation

class ParticleSystem {
  constructor(width, height, scale) {
    this.width = width;
    this.height = height;
    this.scale = scale;
    this.orbits = [];
    this.dust = [];
    this.generateOrbits();
    this.generateDust();
  }

  generateOrbits() {
    const GOLD = { r: 246, g: 198, b: 75 };
    const WHITE = { r: 255, g: 253, b: 245 };
    const orbitCount = 38;

    this.orbits = [];
    for (let i = 0; i < orbitCount; i++) {
      this.orbits.push({
        angle: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.008,
        radius: (140 + Math.random() * 80) * this.scale,
        tiltX: (Math.random() - 0.5) * 0.5,
        tiltZ: (Math.random() - 0.5) * 0.5,
        size: (0.7 + Math.random() * 1.5) * this.scale,
        color: Math.random() > 0.6 ? WHITE : GOLD
      });
    }
  }

  generateDust() {
    const dustCount = 45;
    this.dust = [];
    for (let i = 0; i < dustCount; i++) {
      this.dust.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: 0.5 + Math.random() * 1.0,
        alpha: 0.1 + Math.random() * 0.45
      });
    }
  }

  update(width, height, scale) {
    this.width = width;
    this.height = height;
    this.scale = scale;
    // Rescale orbit radii
    this.orbits.forEach(o => {
      o.radius = (o.radius / o.size) * scale * (o.size / scale); // adjust radius proportionally
    });
  }
}
