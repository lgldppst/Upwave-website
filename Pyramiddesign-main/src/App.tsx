import { CrystalCore } from "./components/CrystalCore";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-8 overflow-hidden relative">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-2">
            UPWAVE AI
          </h1>
          <p className="text-cyan-300/60">Crystal Core Architecture</p>
        </div>
        
        <CrystalCore />
      </div>
    </div>
  );
}
