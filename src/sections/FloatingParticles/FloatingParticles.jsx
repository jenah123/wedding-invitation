import { useMemo } from "react";
import "./FloatingParticles.css";

const FloatingParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 8 + Math.random() * 8,
      delay: -(Math.random() * 15),
      opacity: 0.15 + Math.random() * 0.25,
    }));
  }, []);

  return (
    <div className="particles">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
