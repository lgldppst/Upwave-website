import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const ParallaxBackground = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -300]), springConfig);
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -600]), springConfig);
  const y3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), springConfig);

  return (
    <div ref={ref} className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Deep Background Gradient */}
      <div className="absolute inset-0 bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black" />

      {/* Layer 1: Slow moving distant stars/particles */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 w-full h-[200%] opacity-30">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-white rounded-full blur-[2px]" />
        <div className="absolute top-[30%] left-[80%] w-3 h-3 bg-brand-primary rounded-full blur-[4px]" />
        <div className="absolute top-[50%] left-[40%] w-2 h-2 bg-purple-500 rounded-full blur-[2px]" />
        <div className="absolute top-[80%] left-[10%] w-4 h-4 bg-brand-secondary rounded-full blur-[6px]" />
      </motion.div>

      {/* Layer 2: Medium speed shapes */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-[200%] opacity-20">
         <div className="absolute top-[5%] right-[10%] w-64 h-64 bg-brand-primary/20 rounded-full blur-[80px]" />
         <div className="absolute top-[40%] left-[5%] w-96 h-96 bg-brand-secondary/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* Layer 3: Faster foreground elements */}
      <motion.div style={{ y: y2 }} className="absolute inset-0 w-full h-[200%]">
         {/* Grid overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </motion.div>
    </div>
  );
};