import { motion } from "framer-motion";
import ellipse from "./img/Ellipse.png";
import ellipse1 from "./img/Ellipse1.png";
import Vector from "./img/Vector.png";

const Dashboard = () => {
  const renderAnimatedText = (text) => {
    return text.split("").map((ch, i) => {
      const char = ch === " " ? "\u00A0" : ch;
      return (
        <motion.span
          key={`${char}-${i}`}
          style={{ display: "inline-block" }}
          initial={{ y: 0 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 2.4,
            ease: "easeInOut",
            delay: i * 0.06,
            repeat: Infinity,
            repeatType: "loop",
          }}>
          {char}
        </motion.span>
      );
    });
  };
  return (
    <div className="dashboard-container">
      <img src={ellipse} alt="Ellipse" className="top-center-img" />
      <img src={Vector} alt="Vector" className="left-middle-img" />

      <div className="hero">
        <div className="hero-inner">
          <motion.div
            className="assignment-badge"
            role="status"
            aria-label="Assignment badge"
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: [0, -4, 0], scale: [1, 1.02, 1] }}
            transition={{
              duration: 3.2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
            whileHover={{ scale: 1.06, y: -6 }}>
            ASSIGNMENT
          </motion.div>

          <motion.h1
            className="hero-title"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.18 } },
            }}>
            <motion.span
              style={{ display: "inline-block" }}
              variants={{
                hidden: { y: 10, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
              }}>
              {renderAnimatedText("UI DEVELOPER")}
            </motion.span>

            <motion.span
              style={{ display: "block", marginTop: 6 }}
              variants={{
                hidden: { y: 10, opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.6, delay: 0.12 },
                },
              }}>
              {renderAnimatedText("ASSIGNMENT")}
            </motion.span>
          </motion.h1>

          <motion.div
            className="company"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}>
            <motion.div
              className="company-label"
              variants={{
                hidden: { x: -12, rotate: -6, opacity: 0 },
                visible: {
                  x: 0,
                  rotate: 0,
                  opacity: 1,
                  transition: { duration: 0.5 },
                },
              }}
              whileHover={{ rotate: -2, x: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}>
              COMPANY
            </motion.div>

            <motion.div
              className="company-name company-name--float"
              variants={{
                hidden: { y: 8, opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.45, delay: 0.06 },
                },
              }}
              whileHover={{ scale: 1.03, x: 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              Juspay Technologies Private Limited
            </motion.div>
          </motion.div>
        </div>
      </div>

      <img src={ellipse1} alt="Ellipse1" className="bottom-img" />
    </div>
  );
};

export default Dashboard;
