import PropTypes from "prop-types";
import { motion } from "framer-motion";

const TAGS = {
  div: motion.div,
  article: motion.article,
  figure: motion.figure,
  li: motion.li,
};

// A pane of glass in the wall. On load the first-viewport panes drop in and settle on a spring,
// like glass being set into a frame; further down the page panes rise into place as they scroll in.
// MotionConfig reducedMotion="user" (App.jsx) turns the movement off for people who ask for less motion.
const Pane = ({ as = "div", i = 0, onLoad = false, className = "", children, ...rest }) => {
  const M = TAGS[as];
  const tilt = i % 2 ? 1.4 : -1.4;
  const hidden = onLoad
    ? { opacity: 0, y: -64, rotate: tilt, scale: 0.96 }
    : { opacity: 0, y: 44, scale: 0.985 };
  const shown = {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 210,
      damping: 19,
      mass: 0.9,
      delay: onLoad ? 0.1 + i * 0.13 : Math.min(i, 4) * 0.08,
    },
  };
  const motionProps = onLoad
    ? { initial: hidden, animate: shown }
    : { initial: hidden, whileInView: shown, viewport: { once: true, amount: 0.15 } };

  return (
    <M className={`pane ${className}`} {...motionProps} {...rest}>
      {children}
    </M>
  );
};

Pane.propTypes = {
  as: PropTypes.oneOf(Object.keys(TAGS)),
  i: PropTypes.number,
  onLoad: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Pane;
