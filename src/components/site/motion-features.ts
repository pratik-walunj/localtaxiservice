// Animation features for framer-motion's <LazyMotion>, split into their own chunk so they
// load after the page is interactive rather than with it. domMax includes layout (layoutId) animations.
import { domMax } from "framer-motion";

export default domMax;
