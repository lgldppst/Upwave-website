import React, { useState } from 'react';
import { PYRAMID_UI_CONFIG } from '../constants';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

interface LayerProps {
  level: string;
  title: string;
  size: number;
  color: string;
  glowColor: string;
  delay: number;
  zIndex: number;
  opacity: number;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function CrystalLayer({ level, title, size, color, glowColor, delay, zIndex, opacity, isActive, onHover, onLeave }: LayerProps) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 cursor-pointer"
      style={{
        bottom: `${zIndex * 120}px`,
        zIndex,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <motion.div
        className="relative"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          delay: delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="relative transition-all duration-500"
          style={{
            width: `${size}px`,
            height: `${size * 0.6}px`,
            transformStyle: "preserve-3d",
            transform: "rotateX(60deg) rotateZ(45deg)",
          }}
        >
          <div
            className="absolute inset-0 transition-all duration-500 backdrop-blur-sm"
            style={{
              background: isActive
                ? `linear-gradient(135deg, ${color}40, ${color}20)`
                : `linear-gradient(135deg, ${color}${opacity}, ${color}20)`,
              boxShadow: isActive
                ? `0 0 40px ${glowColor}, inset 0 0 40px ${glowColor}`
                : `0 0 20px ${glowColor}40, inset 0 0 20px ${glowColor}20`,
              border: `1px solid ${glowColor}`,
            }}
          >
            {level === "L3" && (
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(${glowColor}20 1px, transparent 1px),
                    linear-gradient(90deg, ${glowColor}20 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px",
                  opacity: isActive ? 0.8 : 0.4,
                }}
              />
            )}

            {level === "L2" && (
              <>
                <motion.div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${glowColor}40, transparent)`,
                  }}
                  animate={{
                    x: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <motion.div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    background: `linear-gradient(0deg, transparent, ${glowColor}30, transparent)`,
                  }}
                  animate={{
                    y: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.5,
                  }}
                />
              </>
            )}

            {level === "L1" && (
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${glowColor}60, transparent 70%)`,
                }}
                animate={{
                  opacity: isActive ? [0.6, 1, 0.6] : [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          <div
            className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isActive ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />

          <div
            className="absolute top-0 left-0 bottom-0 w-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(180deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isActive ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />

          <div
            className="absolute top-0 right-0 bottom-0 w-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(180deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isActive ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />

          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isActive ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />
        </div>

        <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-20">
          <div className="text-sm font-semibold text-white/80">{title}</div>
        </div>
      </motion.div>
    </div>
  );
}

export const Pyramid = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const { content } = useLanguage();
  const stepsContent = content.pyramid.steps;

  // Merge content with UI config
  const steps = stepsContent.map((step, idx) => ({
    ...step,
    ...PYRAMID_UI_CONFIG[idx]
  }));

  const layers = steps.map((step, index) => {
    // English titles are inside parens in the main title for now, or could be separate fields
    // Extracting short title for the crystal label if needed, essentially hardcoded logic based on original design
    const shortTitle = ["System", "Scale", "Validation"][index]; 

    return {
      ...step.levelConfig,
      title: shortTitle,
      color: step.color === "text-brand-accent" ? "#06b6d4" : step.color === "text-brand-primary" ? "#8b5cf6" : "#3b82f6", // Mapping tailwind text colors to hex for canvas/inline styles approximately
      // Overriding above simplistic mapping with the config from constants to be safe
      ...PYRAMID_UI_CONFIG[index], 
      delay: index * 0.5,
    };
  });

  return (
    <section id="methodology" className="py-24 bg-[#0B0F19] relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-[50%] bg-[linear-gradient(to_right,#2a2a2a_1px,transparent_1px),linear-gradient(to_bottom,#2a2a2a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_top,black,transparent)] opacity-20 transform perspective-[500px] rotateX(60deg) origin-bottom"></div>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
             <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
                {content.pyramid.title}
             </h2>
             <div className="h-1 w-24 bg-brand-primary mx-auto rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

          <div className="w-full lg:w-1/2 h-[600px] flex items-center justify-center relative">
            <div className="relative w-full h-full">
              {steps.map((step, index) => {
                const layerConfig = layers[index];
                return (
                  <CrystalLayer
                    key={index}
                    level={layerConfig.levelConfig.level}
                    title={layerConfig.title}
                    size={layerConfig.levelConfig.size}
                    color={layerConfig.color} // Hex color from UI config
                    glowColor={layerConfig.glowColor}
                    delay={layerConfig.delay}
                    zIndex={layerConfig.levelConfig.zIndex}
                    opacity={layerConfig.levelConfig.opacity}
                    isActive={activeStep === index}
                    onHover={() => setActiveStep(index)}
                    onLeave={() => setActiveStep(null)}
                  />
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
             {steps.map((step, index) => {
                 const isActive = activeStep === index;
                 const layerColors = [
                   { color: '#06b6d4', glowColor: '#22d3ee' },
                   { color: '#8b5cf6', glowColor: '#a78bfa' },
                   { color: '#3b82f6', glowColor: '#60a5fa' },
                 ];
                 const layer = layerColors[index];

                 return (
                     <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onMouseEnter={() => setActiveStep(index)}
                        onMouseLeave={() => setActiveStep(null)}
                        className="relative group perspective-1000"
                     >
                         <div className={`
                             relative overflow-hidden rounded-r-xl border-l-4 p-6 transition-all duration-500
                             ${isActive
                                ? 'bg-white/10 border-white'
                                : 'bg-white/5 border-gray-700 hover:bg-white/10'
                             }
                         `}
                         style={{ borderColor: isActive ? layer.glowColor : undefined }}
                         >
                             {isActive && (
                                 <motion.div
                                    layoutId="activeGlow"
                                    className="absolute inset-0 opacity-20 pointer-events-none"
                                    style={{ background: `linear-gradient(90deg, ${layer.color}, transparent)` }}
                                 />
                             )}

                             <div className="flex items-start justify-between relative z-10">
                                 <div>
                                     <div className="flex items-center gap-3 mb-3">
                                         <span className={`
                                             text-xs font-mono px-2 py-1 rounded border
                                             ${isActive ? 'text-white border-white/50' : 'text-gray-500 border-gray-700'}
                                         `}
                                         style={{ backgroundColor: isActive ? layer.color : 'transparent' }}
                                         >
                                             LEVEL 0{index + 1}
                                         </span>
                                         <h3 className={`text-xl font-bold ${isActive ? 'text-white' : 'text-gray-300'}`}>
                                             {step.title}
                                         </h3>
                                     </div>
                                     <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
                                         {step.description}
                                     </p>
                                 </div>

                                 <div className={`
                                     p-3 rounded-lg border transition-colors
                                     ${isActive
                                        ? 'bg-black/40 text-white'
                                        : 'bg-black/20 border-white/10 text-gray-500'
                                     }
                                 `}
                                 style={{ borderColor: isActive ? layer.glowColor : undefined }}
                                 >
                                     <step.icon size={24} color={isActive ? layer.glowColor : undefined} />
                                 </div>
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
