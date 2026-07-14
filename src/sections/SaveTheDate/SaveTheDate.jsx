import { forwardRef } from "react";
import { motion } from "framer-motion";
import wedding from "../../data/wedding";
import Countdown from "../../components/Countdown/Countdown";
import "./SaveTheDate.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const SaveTheDate = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="save-date">
      <motion.div
        className="save-date-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{
          staggerChildren: 0.18,
        }}
      >
        <motion.p variants={fadeUp} className="section-subtitle">
          SAVE THE DATE
        </motion.p>

        <motion.div variants={fadeUp} className="calendar">
          <span className="month">JULY</span>

          <h1>26</h1>

          <span className="day">Sunday</span>
        </motion.div>

        <motion.h2 variants={fadeUp}>Nikah</motion.h2>

        <motion.p variants={fadeUp} className="time">
          {wedding.nikahTime}
        </motion.p>

        <motion.div variants={fadeUp} className="divider" />

        <Countdown />
      </motion.div>
    </section>
  );
});

export default SaveTheDate;
