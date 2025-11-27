import { motion } from "motion/react";
import { useState } from "react";

interface LayerProps {
  level: string;
  title: string;
  size: number;
  color: string;
  glowColor: string;
  delay: number;
  zIndex: number;
  opacity: number;
}

function CrystalLayer({ level, title, size, color, glowColor, delay, zIndex, opacity }: LayerProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="absolute left-1/2 -translate-x-1/2 cursor-pointer"
      style={{ 
        bottom: `${zIndex * 120}px`,
        zIndex,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
        {/* Isometric crystal shape */}
        <div 
          className="relative transition-all duration-500"
          style={{ 
            width: `${size}px`,
            height: `${size * 0.6}px`,
            transformStyle: "preserve-3d",
            transform: "rotateX(60deg) rotateZ(45deg)",
          }}
        >
          {/* Top face */}
          <div
            className="absolute inset-0 transition-all duration-500 backdrop-blur-sm"
            style={{
              background: isHovered 
                ? `linear-gradient(135deg, ${color}40, ${color}20)`
                : `linear-gradient(135deg, ${color}${opacity}, ${color}20)`,
              boxShadow: isHovered
                ? `0 0 40px ${glowColor}, inset 0 0 40px ${glowColor}`
                : `0 0 20px ${glowColor}40, inset 0 0 20px ${glowColor}20`,
              border: `1px solid ${glowColor}`,
            }}
          >
            {/* Grid texture for L3 */}
            {level === "L3" && (
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(${glowColor}20 1px, transparent 1px),
                    linear-gradient(90deg, ${glowColor}20 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px",
                  opacity: isHovered ? 0.8 : 0.4,
                }}
              />
            )}
            
            {/* Energy flow for L2 */}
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
            
            {/* Crystalline effect for L1 */}
            {level === "L1" && (
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${glowColor}60, transparent 70%)`,
                }}
                animate={{
                  opacity: isHovered ? [0.6, 1, 0.6] : [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          {/* Neon edges - Top */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isHovered ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />
          
          {/* Neon edges - Left */}
          <div
            className="absolute top-0 left-0 bottom-0 w-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(180deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isHovered ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />
          
          {/* Neon edges - Right */}
          <div
            className="absolute top-0 right-0 bottom-0 w-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(180deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isHovered ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />
          
          {/* Neon edges - Bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
              boxShadow: isHovered ? `0 0 10px ${glowColor}` : `0 0 5px ${glowColor}`,
            }}
          />
        </div>

        {/* Label */}
        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-28">
          <div className="text-xs text-cyan-400/80 mb-1">{level}</div>
          <div className="text-sm text-white/90">{title}</div>
          <motion.div
            className="h-[1px] mt-2"
            style={{ background: glowColor }}
            initial={{ width: 0 }}
            animate={{ width: isHovered ? "100%" : "50%" }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function CrystalCore() {
  return (
    <div className="relative w-full h-[600px] flex items-center justify-center">
      <div className="relative w-full h-full">
        {/* L3 - Validation (Base) */}
        <CrystalLayer
          level="L3"
          title="Validation"
          size={280}
          color="#3b82f6"
          glowColor="#60a5fa"
          delay={0}
          zIndex={1}
          opacity={30}
        />
        
        {/* L2 - Scale (Middle) */}
        <CrystalLayer
          level="L2"
          title="Scale"
          size={220}
          color="#8b5cf6"
          glowColor="#a78bfa"
          delay={0.5}
          zIndex={2}
          opacity={35}
        />
        
        {/* L1 - System (Top) */}
        <CrystalLayer
          level="L1"
          title="System"
          size={160}
          color="#06b6d4"
          glowColor="#22d3ee"
          delay={1}
          zIndex={3}
          opacity={40}
        />
      </div>
    </div>
  );
}
