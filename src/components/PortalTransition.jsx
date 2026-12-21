import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import DimensionalPortal from "./DimensionalPortal";

/**
 * Dimensional gate transition overlay triggered when navigating between sections.
 * Supports distinct visual styles per section while keeping transitions fast (650ms).
 */
export default function PortalTransition({ activeTransition }) {
  return (
    <AnimatePresence>
      {activeTransition && (
        <motion.div
          key={activeTransition.id + "-" + activeTransition.timestamp}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center bg-[#080808]/80 backdrop-blur-md"
        >
          {/* Expanding Portal Ring */}
          <motion.div
            initial={{ scale: 0.2, opacity: 0, rotate: -30 }}
            animate={{ scale: 1.5, opacity: 1, rotate: 25 }}
            exit={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <DimensionalPortal
              size={340}
              primaryColor={activeTransition.portalColor}
              secondaryColor={activeTransition.secondaryColor}
              intensity={1.1}
              interactive={false}
            />
          </motion.div>

          {/* Dimension Label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="absolute text-center"
          >
            <p
              className="text-[11px] tracking-[0.35em] uppercase font-medium mb-1"
              style={{ color: activeTransition.portalColor }}
            >
              ENTERING DIMENSION
            </p>
            <p className="text-xl sm:text-2xl font-bold tracking-wider text-white">
              {activeTransition.dimensionName}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
