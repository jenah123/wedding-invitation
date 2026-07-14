import "./FloatingPetals.css";

import petal1 from "../../assets/petal1.png";
import petal2 from "../../assets/petal2.png";
import petal3 from "../../assets/petal3.png";

const petals = [petal1, petal2, petal3];

const FloatingPetals = () => {
  const flowerList = Array.from({ length: 12 }).map((_, index) => ({
    id: index,
    image: petals[Math.floor(Math.random() * petals.length)],
    left: Math.random() * 100,
    delay: -(Math.random() * 20),
    duration: 14 + Math.random() * 12,
    size: 18 + Math.random() * 25,
    rotate: Math.random() * 360,
    opacity: 0.35 + Math.random() * 0.5,
  }));

  return (
    <div className="petals">
      {flowerList.map((petal) => (
        <img
          key={petal.id}
          src={petal.image}
          alt=""
          className="petal"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            opacity: petal.opacity,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            transform: `rotate(${petal.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingPetals;
