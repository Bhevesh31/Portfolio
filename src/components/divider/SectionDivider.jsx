import { motion } from "framer-motion";
import 'remixicon/fonts/remixicon.css'

const SectionDivider = () => {
  return (
    <div className="w-full flex justify-center items-center py-0 lg:py-10">
      <motion.div
        className="flex items-center gap-4 w-[90%] lg:w-[70%]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Left line */}
        <motion.span
          className="h-0.5 bg-border/50 flex-1"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ transformOrigin: "right" }}
        />

        {/* Center icon */}
        <motion.span
          className="text-xl bg-[#f5e6b8] border-2 border-black rounded-md px-2 py-1"
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <i className="ri-sparkling-2-line"></i>
        </motion.span>

        {/* Right line */}
        <motion.span
          className="h-0.5 bg-border/50 flex-1"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
      </motion.div>
    </div>
  );
};

export default SectionDivider;