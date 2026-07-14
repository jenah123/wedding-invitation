import { motion } from "framer-motion";
import wedding from "../../data/wedding";
import "./Invitation.css";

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

export default function Invitation() {
  return (
    <section className="invitation-section">
      {/* Decorative Flowers */}
      <img src="/flower.png" className="flower flower-left" alt="" />

      <img src="/flower.png" className="flower flower-right" alt="" />

      <motion.div
        className="invitation-wrapper"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          staggerChildren: 0.18,
        }}
      >
        <motion.p variants={fadeUp} className="arabic">
          بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيم
        </motion.p>

        <motion.p variants={fadeUp} className="intro">
          With the blessings of Allah,
          <br />
          together with our beloved families,
          <br />
          request the honour of your presence
          <br />
          to celebrate our marriage.
        </motion.p>

        <motion.h1 variants={fadeUp} className="couple">
          {wedding.bride}
        </motion.h1>

        <motion.div variants={fadeUp} className="amp">
          &
        </motion.div>

        <motion.h1 variants={fadeUp} className="couple">
          {wedding.groom}
        </motion.h1>

        <motion.div variants={fadeUp} className="gold-line" />

        <motion.h2 variants={fadeUp} className="date">
          {wedding.date}
        </motion.h2>

        <motion.p variants={fadeUp} className="time">
          Nikah • {wedding.nikahTime}
        </motion.p>

        <motion.div variants={fadeUp} className="gold-line" />

        <motion.h3 variants={fadeUp} className="venue-title">
          Venue
        </motion.h3>

        <motion.p variants={fadeUp} className="venue">
          {wedding.venue}
        </motion.p>

        <motion.p variants={fadeUp} className="location">
          {wedding.location}
        </motion.p>

        <motion.a
          variants={fadeUp}
          whileHover={{ scale: 1.05 }}
          href={wedding.mapLink}
          target="_blank"
          rel="noreferrer"
          className="location-btn"
        >
          View Location
        </motion.a>
      </motion.div>
    </section>
  );
}
