import { useEffect, useState } from "react";
import wedding from "../../data/wedding";
import "./Countdown.css";

export default function Countdown() {
  const target = new Date(wedding.date);

  const calculateTime = () => {
    const now = new Date();

    const difference = target - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      <p className="count-title">Counting Down</p>

      <div className="count-grid">
        <div className="count-card">
          <h2>{timeLeft.days}</h2>
          <span>Days</span>
        </div>

        <div className="count-card">
          <h2>{timeLeft.hours}</h2>
          <span>Hours</span>
        </div>

        <div className="count-card">
          <h2>{timeLeft.minutes}</h2>
          <span>Minutes</span>
        </div>

        <div className="count-card">
          <h2>{timeLeft.seconds}</h2>
          <span>Seconds</span>
        </div>
      </div>
    </div>
  );
}
