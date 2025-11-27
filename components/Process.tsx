import React, { useRef } from 'react';
import { FLYWHEEL_STEPS } from '../constants';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Process = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate opacity and scale for quadrant labels based on scroll progress
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0.3]);
  const scale1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1.3, 1.3, 1]);
  const color1 = useTransform(scrollYProgress, [0, 0.2, 0.3], ["#fff", "#fff", "#6b7280"]);
  
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0.3, 1, 1, 0.3]);
  const scale2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [1, 1.3, 1.3, 1]);
  const color2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], ["#6b7280", "#fff", "#fff", "#6b7280"]);

  const opacity3 = useTransform(scrollYProgress, [0.45, 0.55, 0.7, 0.8], [0.3, 1, 1, 0.3]);
  const scale3 = useTransform(scrollYProgress, [0.45, 0.55, 0.7, 0.8], [1, 1.3, 1.3, 1]);
  const color3 = useTransform(scrollYProgress, [0.45, 0.55, 0.7, 0.8], ["#6b7280", "#fff", "#fff", "#6b7280"]);

  const opacity4 = useTransform(scrollYProgress, [0.7, 0.8, 1], [0.3, 1, 1]);
  const scale4 = useTransform(scrollYProgress, [0.7, 0.8, 1], [1, 1.3, 1.3]);
  const color4 = useTransform(scrollYProgress, [0.7, 0.8, 1], ["#6b7280", "#fff", "#fff"]);

  return (
    <section id="process" ref={containerRef} className="relative bg-transparent min-h-[400vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col md:flex-row items-center justify-between relative">
            
            {/* Left Side: The Rotating Flywheel Graphic */}
            <div className="w-full md:w-1/2 flex items-center justify-center relative mb-12 md:mb-0 perspective-1000">
                <div className="relative w-[300px] h-[300px] md:w-[550px] md:h-[550px]">
                    
                    {/* Continuous Rotating Meteor Layer */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 z-10 w-full h-full pointer-events-none"
                    >
                         {/* Meteor 1 */}
                         <div className="absolute top-1/2 left-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-brand-primary to-transparent rounded-full blur-[1px] origin-left -translate-y-1/2 rotate-[0deg] translate-x-24 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                         <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full blur-[1px] origin-left -translate-y-1/2 rotate-[0deg] translate-x-[16rem]" />

                         {/* Meteor 2 */}
                         <div className="absolute top-1/2 left-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-brand-accent to-transparent rounded-full blur-[1px] origin-left -translate-y-1/2 rotate-[120deg] translate-x-32 shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
                         
                         {/* Meteor 3 */}
                         <div className="absolute top-1/2 left-1/2 w-40 h-[2px] bg-gradient-to-r from-transparent via-brand-secondary to-transparent rounded-full blur-[1px] origin-left -translate-y-1/2 rotate-[240deg] translate-x-28 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                    </motion.div>

                    {/* Rotating Layer (Rings & Orbits) */}
                    <motion.div 
                        style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, 360]) }}
                        className="absolute inset-0 w-full h-full"
                    >
                        {/* Outer Ring */}
                        <div className="absolute inset-0 rounded-full border border-white/5 border-dashed"></div>
                        <div className="absolute inset-8 rounded-full border border-white/10 opacity-50"></div>
                        
                        {/* Dynamic Segments */}
                        <div className="absolute inset-4 rounded-full border-2 border-brand-primary/20 border-t-brand-primary/80 border-l-transparent border-r-transparent border-b-transparent"></div>
                        <div className="absolute inset-16 rounded-full border-2 border-brand-secondary/20 border-b-brand-secondary/80 border-l-transparent border-r-transparent border-t-transparent rotate-90"></div>
                        
                        {/* Decorative Orbiters */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-6 h-6 bg-brand-primary/20 rounded-full blur-sm"></div>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-3 h-3 bg-brand-primary rounded-full shadow-[0_0_20px_rgba(99,102,241,1)]"></div>
                        
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-4 h-4 bg-brand-secondary rounded-full shadow-[0_0_20px_rgba(168,85,247,1)]"></div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-3 h-3 bg-brand-accent rounded-full shadow-[0_0_20px_rgba(236,72,153,1)]"></div>
                    </motion.div>

                    {/* Glowing Core Background (Pulsing) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-brand-primary/10 rounded-full blur-3xl animate-pulse"></div>

                    {/* STATIC Center Text (Does NOT Rotate) */}
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                        <div className="text-center backdrop-blur-xl bg-brand-dark/40 p-8 rounded-full border border-white/10 shadow-2xl">
                            <p className="text-xs text-brand-primary uppercase tracking-[0.2em] mb-2 font-bold">AI Engine</p>
                            <h3 className="text-3xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                增长<br/>飞轮
                            </h3>
                        </div>
                    </div>

                    {/* Quadrant Labels (Static, absolute positioned around the circle) */}
                    {/* Top Left - Insight */}
                    <motion.div style={{ opacity: opacity1, color: color1, scale: scale1 }} className="absolute top-[8%] left-[8%] z-30 font-black text-2xl md:text-3xl transition-colors duration-300 origin-bottom-right">
                        洞察
                    </motion.div>
                    {/* Top Right - Strategy */}
                    <motion.div style={{ opacity: opacity2, color: color2, scale: scale2 }} className="absolute top-[8%] right-[8%] z-30 font-black text-2xl md:text-3xl transition-colors duration-300 origin-bottom-left">
                        策略
                    </motion.div>
                    {/* Bottom Right - Activation */}
                    <motion.div style={{ opacity: opacity3, color: color3, scale: scale3 }} className="absolute bottom-[8%] right-[8%] z-30 font-black text-2xl md:text-3xl transition-colors duration-300 origin-top-left">
                        执行
                    </motion.div>
                    {/* Bottom Left - System */}
                    <motion.div style={{ opacity: opacity4, color: color4, scale: scale4 }} className="absolute bottom-[8%] left-[8%] z-30 font-black text-2xl md:text-3xl transition-colors duration-300 origin-top-right">
                        回流
                    </motion.div>


                    {/* Connecting Lines (Simulated Crosshairs - Static) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-brand-primary/10 to-transparent"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[120%] w-[1px] bg-gradient-to-b from-transparent via-brand-primary/10 to-transparent"></div>

                </div>
            </div>

            {/* Right Side: The Scrolling Steps with "Plateau" Effect */}
            <div className="w-full md:w-1/2 pl-0 md:pl-16 relative h-[300px] flex items-center justify-center">
                {FLYWHEEL_STEPS.map((step, index) => {
                    const stepDuration = 1 / FLYWHEEL_STEPS.length;
                    const start = index * stepDuration;
                    const end = (index + 1) * stepDuration;
                    const fadeInEnd = start + (stepDuration * 0.15); 
                    const fadeOutStart = end - (stepDuration * 0.15);

                    const opacity = useTransform(scrollYProgress, 
                        [start, fadeInEnd, fadeOutStart, end], 
                        [0, 1, 1, 0]
                    );

                    const scale = useTransform(scrollYProgress, 
                        [start, fadeInEnd, fadeOutStart, end], 
                        [0.9, 1, 1, 0.95]
                    );

                    const filter = useTransform(scrollYProgress,
                        [start, fadeInEnd, fadeOutStart, end],
                        ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]
                    );
                    
                    const y = useTransform(scrollYProgress,
                        [start, end],
                        [30, -30]
                    );

                    const zIndex = useTransform(scrollYProgress,
                        [start, end],
                        [0, 10]
                    );

                    return (
                        <motion.div 
                            key={index}
                            style={{ opacity, scale, filter, y, zIndex }}
                            className="absolute w-full max-w-lg"
                        >
                             <div className="bg-brand-dark/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
                                {/* Glass shine effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-6xl font-black text-white/20 absolute top-4 right-6">{step.step}</span>
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-6 relative z-10">{step.title}</h3>
                                <ul className="space-y-4 mb-8 relative z-10">
                                    {step.items.map((item, i) => (
                                        <li key={i} className="flex items-start text-gray-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 mr-3 flex-shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="p-4 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/10 rounded-xl border border-brand-primary/20 relative z-10">
                                    <p className="text-brand-primary font-bold flex items-center">
                                        <span className="mr-2">👉</span> {step.outcome}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
      </div>
    </section>
  );
};