import React, { useEffect, useRef } from 'react';

type MetaBallsProps = {
  color?: string;
  speed?: number;
  enableMouseInteraction?: boolean;
  hoverSmoothness?: number;
  animationSize?: number;
  ballCount?: number;
  clumpFactor?: number;
  cursorBallSize?: number;
  cursorBallColor?: string;
  enableTransparency?: boolean;
};

const MetaBalls: React.FC<MetaBallsProps> = ({
  color = '#ffffff',
  speed = 0.3,
  enableMouseInteraction = true,
  hoverSmoothness = 0.05,
  animationSize = 30,
  ballCount = 15,
  clumpFactor = 1,
  cursorBallSize = 3,
  cursorBallColor = '#ffffff',
  enableTransparency = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Fallback implementation using canvas 2D context for simplicity
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    container.appendChild(canvas);

    const resize = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    let animationId: number;
    let time = 0;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      if (!enableMouseInteraction) return;
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    if (enableMouseInteraction) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    const animate = () => {
      if (!ctx) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
      );
      
      // Parse colors
      const parseColor = (hex: string) => {
        const c = hex.replace('#', '');
        const r = parseInt(c.substring(0, 2), 16) / 255;
        const g = parseInt(c.substring(2, 4), 16) / 255;
        const b = parseInt(c.substring(4, 6), 16) / 255;
        return { r, g, b };
      };

      const mainColor = parseColor(color);
      const cursorColor = parseColor(cursorBallColor);

      gradient.addColorStop(0, `rgba(${mainColor.r * 255}, ${mainColor.g * 255}, ${mainColor.b * 255}, 0.8)`);
      gradient.addColorStop(0.5, `rgba(${mainColor.r * 255}, ${mainColor.g * 255}, ${mainColor.b * 255}, 0.4)`);
      gradient.addColorStop(1, `rgba(${mainColor.r * 255}, ${mainColor.g * 255}, ${mainColor.b * 255}, 0.1)`);

      // Draw animated balls
      for (let i = 0; i < ballCount; i++) {
        const angle = (i / ballCount) * Math.PI * 2 + time * speed;
        const radius = animationSize * (1 + Math.sin(time * speed * 2 + i) * 0.3);
        const x = canvas.width / 2 + Math.cos(angle) * radius * clumpFactor;
        const y = canvas.height / 2 + Math.sin(angle) * radius * clumpFactor;
        
        const ballGradient = ctx.createRadialGradient(x, y, 0, x, y, 20);
        ballGradient.addColorStop(0, `rgba(${mainColor.r * 255}, ${mainColor.g * 255}, ${mainColor.b * 255}, 0.8)`);
        ballGradient.addColorStop(1, `rgba(${mainColor.r * 255}, ${mainColor.g * 255}, ${mainColor.b * 255}, 0)`);
        
        ctx.fillStyle = ballGradient;
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw cursor ball
      if (enableMouseInteraction) {
        const cursorGradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, cursorBallSize * 10);
        cursorGradient.addColorStop(0, `rgba(${cursorColor.r * 255}, ${cursorColor.g * 255}, ${cursorColor.b * 255}, 0.8)`);
        cursorGradient.addColorStop(1, `rgba(${cursorColor.r * 255}, ${cursorColor.g * 255}, ${cursorColor.b * 255}, 0)`);
        
        ctx.fillStyle = cursorGradient;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, cursorBallSize * 10, 0, Math.PI * 2);
        ctx.fill();
      }

      time += 0.01;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (enableMouseInteraction) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [
    color,
    cursorBallColor,
    speed,
    enableMouseInteraction,
    hoverSmoothness,
    animationSize,
    ballCount,
    clumpFactor,
    cursorBallSize,
    enableTransparency
  ]);

  return <div ref={containerRef} className="w-full h-full relative" />;
};

export default MetaBalls;