import { motion } from "framer-motion";
import "./Dua.css";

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

export default function Dua() {
  return (
    <section className="dua-section">
      <motion.div
        className="dua-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          staggerChildren: 0.25,
        }}
      >
        <motion.p variants={fadeUp} className="dua-subtitle">
          A PRAYER
        </motion.p>

        <motion.h2 variants={fadeUp} className="arabic">
          اللهم بارك لهما وبارك عليهما واجمع بينهما في خير
        </motion.h2>

        <motion.p variants={fadeUp} className="translation">
          "O Allah, bless them, shower Your blessings upon them, and unite them
          together in goodness."
        </motion.p>

        <motion.div variants={fadeUp} className="divider"></motion.div>

        <motion.p variants={fadeUp} className="dua-message">
          May Allah (SWT) fill this marriage with love, mercy, patience and
          endless barakah, and make it a means of happiness in this life and the
          Hereafter.
        </motion.p>
      </motion.div>
    </section>
  );
}
