import { motion } from "framer-motion";
import "./Gratitude.css";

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

export default function Gratitude() {
  return (
    <section className="gratitude-section">
      <motion.div
        className="gratitude-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          staggerChildren: 0.2,
        }}
      >
        <motion.p variants={fadeUp} className="gratitude-subtitle">
          WITH GRATITUDE
        </motion.p>

        <motion.h2 variants={fadeUp} className="gratitude-title">
          Thank You
        </motion.h2>

        <motion.p variants={fadeUp} className="gratitude-text">
          Your love, prayers, and blessings mean the world to us.
          <br />
          <br />
          We would be truly honoured to have you join us as we celebrate this
          beautiful beginning of our new journey together.
        </motion.p>

        <motion.div variants={fadeUp} className="gold-divider"></motion.div>

        <motion.p variants={fadeUp} className="gratitude-footer">
          We eagerly look forward to celebrating this joyful occasion with you.
        </motion.p>
      </motion.div>
    </section>
  );
}
