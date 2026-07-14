import { motion } from "framer-motion";

import wedding from "../../data/wedding";
import venueImage from "../../assets/venue.jpg";
import "./Venue.css";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Venue() {
  return (
    <section className="venue-section">
      <motion.div
        className="venue-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          staggerChildren: 0.2,
        }}
      >
        <motion.p variants={fadeUp} className="venue-subtitle">
          THE VENUE
        </motion.p>

        <motion.h2 variants={fadeUp} className="venue-title">
          {wedding.venue}
        </motion.h2>

        <motion.div variants={fadeUp} className="venue-image-wrapper">
          <img src={venueImage} alt={wedding.venue} className="venue-image" />
        </motion.div>

        <motion.p variants={fadeUp} className="venue-location">
          {wedding.location}
        </motion.p>

        <motion.div variants={fadeUp} className="venue-time">
          <span>{wedding.date}</span>
          <span>•</span>
          <span>{wedding.nikahTime}</span>
        </motion.div>

        <motion.a
          variants={fadeUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={wedding.mapLink}
          target="_blank"
          rel="noreferrer"
          className="venue-btn"
        >
          View Location
        </motion.a>
      </motion.div>
    </section>
  );
}
