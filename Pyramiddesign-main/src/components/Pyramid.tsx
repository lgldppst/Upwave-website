export function Pyramid() {
  return (
    <div className="flex flex-col items-center gap-8">
      <h1 className="text-amber-900">Pyramid</h1>
      
      <div className="relative" style={{ perspective: "1000px" }}>
        <div
          className="relative transition-transform duration-700 hover:rotate-y-12"
          style={{
            width: "0",
            height: "0",
            borderLeft: "150px solid transparent",
            borderRight: "150px solid transparent",
            borderBottom: "260px solid #d97706",
            transformStyle: "preserve-3d",
            filter: "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.3))",
          }}
        >
          {/* Highlight effect */}
          <div
            className="absolute"
            style={{
              width: "0",
              height: "0",
              borderLeft: "75px solid transparent",
              borderRight: "75px solid transparent",
              borderBottom: "130px solid rgba(251, 191, 36, 0.5)",
              left: "-37.5px",
              top: "0",
            }}
          />
        </div>
      </div>
      
      {/* Pyramid with blocks */}
      <div className="flex flex-col items-center gap-1 mt-12">
        <div className="flex gap-1">
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
        </div>
        <div className="flex gap-1">
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
        </div>
        <div className="flex gap-1">
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
          <div className="w-12 h-12 bg-amber-600 border-2 border-amber-700"></div>
        </div>
        <div className="flex gap-1">
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
        </div>
        <div className="flex gap-1">
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
          <div className="w-12 h-12 bg-amber-700 border-2 border-amber-800"></div>
        </div>
      </div>
    </div>
  );
}
