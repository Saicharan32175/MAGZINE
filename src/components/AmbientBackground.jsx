import React, { useEffect, useRef } from 'react';

const SECTION_PALETTES = [
  // 0: Cover (Royal Gold & Velvet Mahogany)
  {
    bg: [13, 7, 20],
    glow: [229, 193, 88],
    glow2: [183, 110, 121],
    glowAlpha: 0.32,
    leafHues: ['#E5C158', '#B76E79', '#D4AF37', '#f4ead9']
  },
  // 1: Editor's Note (Warm Espresso & Rose Wine)
  {
    bg: [22, 10, 14],
    glow: [183, 110, 121],
    glow2: [225, 140, 110],
    glowAlpha: 0.35,
    leafHues: ['#B76E79', '#e8aeb8', '#D4AF37', '#cda36a']
  },
  // 2: Facets / Portrait (Deep Emerald & Sunlight Gold)
  {
    bg: [6, 20, 16],
    glow: [52, 168, 120],
    glow2: [229, 193, 88],
    glowAlpha: 0.34,
    leafHues: ['#34A878', '#E5C158', '#52D69B', '#D4AF37']
  },
  // 3: Quote (Midnight Amethyst & Starlight)
  {
    bg: [12, 7, 26],
    glow: [168, 85, 247],
    glow2: [236, 72, 153],
    glowAlpha: 0.32,
    leafHues: ['#C084FC', '#F472B6', '#E5C158', '#f4ead9']
  },
  // 4: Gallery Finale (Golden Sunset Blossom)
  {
    bg: [26, 8, 22],
    glow: [229, 193, 88],
    glow2: [244, 114, 182],
    glowAlpha: 0.38,
    leafHues: ['#E5C158', '#F472B6', '#B76E79', '#D4AF37']
  }
];

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Current lerp color state
    const curBg = [...SECTION_PALETTES[0].bg];
    const curGlow = [...SECTION_PALETTES[0].glow];
    const curGlow2 = [...SECTION_PALETTES[0].glow2];
    let curAlpha = SECTION_PALETTES[0].glowAlpha;

    // 160 ambient stars
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
    }));

    // Dynamic leaves list: starts empty, spawned on cursor drag/move!
    let leaves = [];
    let lastX = null;
    let lastY = null;
    let activePaletteHues = SECTION_PALETTES[0].leafHues;

    // Mouse / Touch drag leaf spawner
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      if (lastX === null || lastY === null) {
        lastX = clientX;
        lastY = clientY;
        return;
      }

      const dx = clientX - lastX;
      const dy = clientY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Spawn leaves when cursor is dragged/moved > 12px
      if (dist > 12) {
        lastX = clientX;
        lastY = clientY;

        const count = Math.min(3, Math.floor(dist / 15) + 1);
        for (let i = 0; i < count; i++) {
          // 1 in 20 spawns → gold sparkle particle
          const isSparkle = Math.random() < 0.05;
          if (isSparkle) {
            leaves.push({
              x: clientX + (Math.random() * 16 - 8),
              y: clientY + (Math.random() * 16 - 8),
              size: Math.random() * 2.5 + 1.5,
              speedY: -(Math.random() * 0.8 + 0.3), // float upward
              speedX: (Math.random() - 0.5) * 1.5,
              swayFreq: Math.random() * 0.06 + 0.02,
              swayAmp: Math.random() * 0.8 + 0.3,
              rot: 0,
              rotSpeed: 0,
              opacity: 1.0,
              type: 'sparkle',
              color: '#FFD700',
              fadeRate: 0.025, // faster fade
            });
          } else {
            const color = activePaletteHues[Math.floor(Math.random() * activePaletteHues.length)];
            leaves.push({
              x: clientX + (Math.random() * 20 - 10),
              y: clientY + (Math.random() * 20 - 10),
              size: Math.random() * 10 + 8,
              speedY: Math.random() * 1.2 + 0.6,
              speedX: (Math.random() - 0.5) * 1.2,
              swayFreq: Math.random() * 0.03 + 0.01,
              swayAmp: Math.random() * 1.5 + 0.5,
              rot: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.04,
              opacity: 1.0,
              type: Math.random() > 0.4 ? 'leaf' : 'petal',
              color: color,
              fadeRate: 0.006,
            });
          }
        }
      }
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    // Draw single leaf/petal/sparkle shape
    const drawLeaf = (l) => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.globalAlpha = Math.max(0, l.opacity * 0.9);

      if (l.type === 'sparkle') {
        // Bright gold circle with glow
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 6;
        ctx.fillStyle = l.color;
        ctx.beginPath();
        ctx.arc(0, 0, l.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (l.type === 'leaf') {
        ctx.fillStyle = l.color;
        ctx.beginPath();
        ctx.moveTo(0, -l.size);
        ctx.bezierCurveTo(l.size * 0.6, -l.size * 0.4, l.size * 0.6, l.size * 0.4, 0, l.size);
        ctx.bezierCurveTo(-l.size * 0.6, l.size * 0.4, -l.size * 0.6, -l.size * 0.4, 0, -l.size);
        ctx.fill();
      } else {
        ctx.fillStyle = l.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, l.size * 0.45, l.size * 0.9, Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let t = 0;

    const loop = () => {
      t += 1;

      // Calculate scroll progress (0 to 1) and active palette
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScroll));
      
      const paletteCount = SECTION_PALETTES.length;
      const rawIndex = scrollRatio * (paletteCount - 1);
      const idx1 = Math.floor(rawIndex);
      const idx2 = Math.min(paletteCount - 1, idx1 + 1);
      const factor = rawIndex - idx1;

      const p1 = SECTION_PALETTES[idx1];
      const p2 = SECTION_PALETTES[idx2];
      activePaletteHues = p1.leafHues;

      // Lerp RGB color values toward target scroll palette
      const targetBg = p1.bg.map((c, i) => c + (p2.bg[i] - c) * factor);
      const targetGlow = p1.glow.map((c, i) => c + (p2.glow[i] - c) * factor);
      const targetGlow2 = p1.glow2.map((c, i) => c + (p2.glow2[i] - c) * factor);
      const targetAlpha = p1.glowAlpha + (p2.glowAlpha - p1.glowAlpha) * factor;

      for (let i = 0; i < 3; i++) {
        curBg[i] += (targetBg[i] - curBg[i]) * 0.05;
        curGlow[i] += (targetGlow[i] - curGlow[i]) * 0.05;
        curGlow2[i] += (targetGlow2[i] - curGlow2[i]) * 0.05;
      }
      curAlpha += (targetAlpha - curAlpha) * 0.05;

      const bgRgb = `rgb(${Math.round(curBg[0])}, ${Math.round(curBg[1])}, ${Math.round(curBg[2])})`;
      const glowRgb = `rgba(${Math.round(curGlow[0])}, ${Math.round(curGlow[1])}, ${Math.round(curGlow[2])}, ${curAlpha.toFixed(2)})`;
      const glow2Rgb = `rgba(${Math.round(curGlow2[0])}, ${Math.round(curGlow2[1])}, ${Math.round(curGlow2[2])}, ${(curAlpha * 0.7).toFixed(2)})`;

      ctx.fillStyle = bgRgb;
      ctx.fillRect(0, 0, W, H);

      // Primary radial ambient glow
      const grad1 = ctx.createRadialGradient(W * 0.75, H * 0.25, 0, W * 0.75, H * 0.25, W * 0.85);
      grad1.addColorStop(0, glowRgb);
      grad1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, W, H);

      // Secondary ambient glow
      const grad2 = ctx.createRadialGradient(W * 0.2, H * 0.8, 0, W * 0.2, H * 0.8, W * 0.7);
      grad2.addColorStop(0, glow2Rgb);
      grad2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, W, H);

      // Draw twinkling stars
      stars.forEach((s) => {
        const tw = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = 0.2 + tw * 0.65;
        ctx.fillStyle = '#f4ead9';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Draw & update cursor-dragged falling leaves + sparkles
      leaves = leaves.filter((l) => l.opacity > 0.02 && l.y < H + 40 && l.y > -20);
      leaves.forEach((l) => {
        l.y += l.speedY;
        l.x += l.speedX + Math.sin(t * l.swayFreq) * l.swayAmp;
        l.rot += l.rotSpeed;
        l.opacity -= (l.fadeRate || 0.006); // per-particle fade rate

        drawLeaf(l);
      });

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  );
}
