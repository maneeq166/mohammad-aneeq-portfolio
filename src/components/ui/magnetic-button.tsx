import { memo, useRef, type ReactNode, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const MagneticButton = memo(({ children, strength = 0.8, maxDistance = 100 }: {
  children: ReactNode; strength?: number; maxDistance?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 25, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 25, mass: 0.1 });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!ref.current || e.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    let dx = (e.clientX - rect.left - rect.width / 2) * strength;
    let dy = (e.clientY - rect.top - rect.height / 2) * strength;
    const distance = Math.hypot(dx, dy);
    if (distance > maxDistance) { dx *= maxDistance / distance; dy *= maxDistance / distance; }
    x.set(dx); y.set(dy);
  };
  return <div ref={ref} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}
    className="cursor-pointer rounded-xl transition-colors duration-150 hover:bg-blue-500/10">
    <motion.div style={{ x: springX, y: springY }}>{children}</motion.div>
  </div>;
});
