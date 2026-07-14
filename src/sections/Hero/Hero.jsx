import { motion } from "framer-motion";
import heroBg from "../../assets/hero-bg.jpg";
import "./Hero.css";
import FloatingPetals from "../FloatingPetals/FloatingPetals";
import FloatingParticles from "../FloatingParticles/FloatingParticles";
import wedding from "../../data/wedding";
const Hero = ({ onOpen, opened }) => {
  return (
    <motion.section
      className="hero"
      transition={{
        duration: 1,
        ease: "easeInOut",
      }}
    >
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
      ></div>

      <div className="overlay"></div>

      <FloatingPetals />
      <FloatingParticles />

      <motion.div
        className="invitation"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >
        <motion.div
          className="monogram"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
        >
          <span>J</span>

          <div className="circle">♥</div>

          <span>H</span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.4,
            duration: 0.6,
          }}
        >
          WEDDING INVITATION
        </motion.p>

        <div className="line"></div>

        <motion.h1
          className="name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.6,
          }}
        >
          {wedding.bride}
        </motion.h1>

        <motion.div
          className="heart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.8,
            duration: 0.5,
          }}
        >
          &
        </motion.div>

        <motion.h1
          className="name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 0.6,
          }}
        >
          {wedding.groom}
        </motion.h1>

        <motion.p
          className="invite-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.2,
            duration: 0.6,
          }}
        >
          Together with our beloved families,
          <br />
          request the pleasure of your presence
          <br />
          at the celebration of our marriage.
        </motion.p>

        <motion.button
          className="open-btn"
          onClick={onOpen}
          disabled={opened}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.4,
            duration: 0.6,
          }}
        >
          Open Invitation
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
