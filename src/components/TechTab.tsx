import React, { useState, useEffect, useRef } from "react";
import { Shield, Play, RefreshCw, HelpCircle, Trophy, Zap, AlertCircle } from "lucide-react";
import { FIELD_TECHNOLOGIES, FieldTech } from "../data";

interface Fly {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  status: "active" | "caught" | "dizzy";
  angle: number;
}

export default function TechTab() {
  const [selectedTechId, setSelectedTechId] = useState("targets");
  const activeTech = FIELD_TECHNOLOGIES.find((t) => t.id === selectedTechId) || FIELD_TECHNOLOGIES[0];

  // Game States
  const [targetColor, setTargetColor] = useState<"blue" | "black" | "white">("blue");
  const [isGameRunning, setIsGameRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [escapedFlies, setEscapedFlies] = useState(0);
  const [flies, setFlies] = useState<Fly[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const flyIdCounter = useRef(0);

  // Restart game simulation
  const startSimulation = () => {
    setIsGameRunning(true);
    setScore(0);
    setEscapedFlies(0);
    flyIdCounter.current = 0;
    
    // Spawn 6 initial flies
    const initialFlies: Fly[] = Array.from({ length: 6 }).map(() => createRandomFly());
    setFlies(initialFlies);
  };

  const stopSimulation = () => {
    setIsGameRunning(false);
    setFlies([]);
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
  };

  const createRandomFly = (): Fly => {
    flyIdCounter.current += 1;
    const side = Math.floor(Math.random() * 4);
    let x = 50;
    let y = 50;
    
    // Spawn at borders
    if (side === 0) { x = 0; y = Math.random() * 100; }
    else if (side === 1) { x = 100; y = Math.random() * 100; }
    else if (side === 2) { x = Math.random() * 100; y = 0; }
    else { x = Math.random() * 100; y = 100; }

    const angle = Math.random() * 2 * Math.PI;
    const speed = 0.5 + Math.random() * 0.7; // general speed

    return {
      id: flyIdCounter.current,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      status: "active",
      angle
    };
  };

  // Fly physics loop
  useEffect(() => {
    if (!isGameRunning) return;

    const tick = () => {
      setFlies((prevFlies) => {
        // Spawn more occasionally
        let updated = [...prevFlies];
        if (Math.random() < 0.04 && updated.length < 12) {
          updated.push(createRandomFly());
        }

        return updated
          .map((fly) => {
            if (fly.status === "caught") return fly;

            // Target positioning details on 100x100 canvas (Target is centered at x=50, y=50, radius=18)
            const dx = 50 - fly.x;
            const dy = 50 - fly.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            let newVx = fly.vx;
            let newVy = fly.vy;
            let newStatus = fly.status;

            // If target is blue (High Wavelength visual attraction draw)
            if (targetColor === "blue") {
              if (dist < 40) {
                // Smooth gravitational pull towards center target
                newVx += (dx / dist) * 0.04;
                newVy += (dy / dist) * 0.04;
              }
              if (dist < 15) {
                newStatus = "dizzy"; // Chemically slowed/drunk
                newVx *= 0.8;
                newVy *= 0.8;
              }
            }
            // If target is black (High-contrast landing reflex stimulus)
            else if (targetColor === "black") {
              if (dist < 22) {
                // Strong direct dive towards the black target panel to land!
                newVx = (dx / dist) * 1.5;
                newVy = (dy / dist) * 1.5;
                newVx += (Math.random() - 0.5) * 0.1;
                newVy += (Math.random() - 0.5) * 0.1;
              }
              if (dist < 6) {
                // Enters landing status, stationary
                newVx = 0;
                newVy = 0;
              }
            }
            // If target is white (Highly repellent / ignores target, speedy erratic dash)
            else if (targetColor === "white") {
              // Rapid random walks away from center
              if (dist < 35) {
                newVx -= (dx / dist) * 0.08;
                newVy -= (dy / dist) * 0.08;
                newVx += (Math.random() - 0.5) * 0.4;
                newVy += (Math.random() - 0.5) * 0.4;
              }
            }

            // Normal update coordinates
            let nextX = fly.x + newVx;
            let nextY = fly.y + newVy;

            // check if offscreen
            if (nextX < -5 || nextX > 105 || nextY < -5 || nextY > 105) {
              setEscapedFlies((esc) => esc + 1);
              return null; // Cull fly structure
            }

            return {
              ...fly,
              x: nextX,
              y: nextY,
              vx: newVx,
              vy: newVy,
              status: newStatus,
              angle: Math.atan2(newVy, newVx)
            };
          })
          .filter((f): f is Fly => f !== null);
      });

      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isGameRunning, targetColor]);

  // Handle clicking on a fly
  const handleCatchFly = (id: number, status: "active" | "dizzy") => {
    setFlies((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: "caught" as const } : f))
    );
    
    // Clicking black fly is 2x score due to erratic diving speed
    let addedPoints = 10;
    if (targetColor === "black") addedPoints = 20;
    if (status === "dizzy") addedPoints = 15; // captured on active targets

    setScore((s) => s + addedPoints);

    // Remove from array after a brief stagger
    setTimeout(() => {
      setFlies((prev) => prev.filter((f) => f.id !== id));
    }, 200);
  };

  return (
    <div className="space-y-8" id="tk-tech-hub">
      {/* Page Header */}
      <div className="pb-4 border-b border-gray-200">
        <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">Front-Line Field Operations</span>
        <h2 className="text-2xl font-display font-bold text-gray-950 mt-1">Suppression Technologies & Field Simulation</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* left menu of technologies 4 cols */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-mono font-semibold text-gray-400 block px-2">Featured Field Tools (8 Nodes)</span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-2">
            {FIELD_TECHNOLOGIES.map((tech) => {
              const active = tech.id === selectedTechId;
              return (
                <button
                  key={tech.id}
                  onClick={() => setSelectedTechId(tech.id)}
                  className={`p-3.5 rounded-xl text-left border transition-all flex items-start gap-3 ${
                    active
                      ? "bg-[#0057B8] border-[#0057B8] text-white shadow-md shadow-blue-900/15"
                      : "bg-white border-gray-100 hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <Shield className={`w-5 h-5 flex-shrink-0 mt-0.5 ${active ? "text-[#f2b705]" : "text-[#0088CC]"}`} />
                  <div>
                    <h4 className="font-display font-medium text-xs md:text-sm">{tech.name}</h4>
                    <p className={`text-[10px] line-clamp-1 mt-0.5 ${active ? "text-blue-100" : "text-gray-400"}`}>
                      {tech.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Details Panel and Simulator splits 8 cols */}
        <div className="lg:col-span-8 space-y-8">
          {/* Detailed Technology Specs Card */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
              <div>
                <span className="text-[10px] font-mono bg-blue-50 text-[#0057B8] px-2.5 py-1 rounded-full font-bold">
                  {activeTech.category.toUpperCase()} SYSTEM
                </span>
                <h3 className="text-lg font-display font-bold text-gray-900 mt-2">{activeTech.name}</h3>
              </div>
              <div className="text-xs text-right hidden sm:block font-mono text-gray-400">
                {activeTech.specification}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h5 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Physics & Attraction Mechanics</h5>
                  <p className="text-sm text-gray-700 leading-relaxed mt-1">{activeTech.mechanism}</p>
                </div>
                <div>
                  <h5 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Host & Community Application</h5>
                  <p className="text-sm text-gray-700 leading-relaxed mt-1">{activeTech.application}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-mono font-bold text-[#0057B8] uppercase tracking-wider mb-2">
                    Lusulu Field Operational Protocol
                  </h5>
                  <ul className="space-y-2 text-xs text-gray-600">
                    {activeTech.operationalDetails.map((detail, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-[#0088CC] font-bold">▪</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-[10px] text-gray-400 font-mono italic mt-4 pt-4 border-t border-gray-200">
                  Ref Link: Zimbabwe Veterinary Services Standards Section 4B
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Game: Target Physics Lab */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                  LUSULU FIELD LAB: Target Attraction Physics Simulation
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Rotate target fabrics to see fly responses. Blue is high visual draw, black triggers land reflex, white repels.
                </p>
              </div>

              {/* Start Controls */}
              {!isGameRunning ? (
                <button
                  onClick={startSimulation}
                  className="px-4 py-2 bg-[#0057B8] hover:bg-[#004799] text-white rounded-lg text-xs font-mono font-bold flex items-center gap-2 transition"
                >
                  <Play className="w-3.5 h-3.5" /> Start Field Experiment
                </button>
              ) : (
                <button
                  onClick={stopSimulation}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-2 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Stop & Clear Lab
                </button>
              )}
            </div>

            {/* Simulated Canvas Box */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Controls Column */}
              <div className="md:col-span-1 space-y-4">
                {/* Score panel */}
                <div className="bg-slate-50 rounded-xl p-4 border border-gray-200/60 grid grid-cols-2 gap-4">
                  <div className="text-center bg-white p-2.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Tally Caught</span>
                    <p className="text-lg font-display font-bold text-emerald-700 flex items-center justify-center gap-1 mt-0.5">
                      <Trophy className="w-4 h-4 text-amber-500" /> {score}
                    </p>
                  </div>
                  <div className="text-center bg-white p-2.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Fly Escaped</span>
                    <p className="text-lg font-display font-bold text-rose-700 flex items-center justify-center gap-1 mt-0.5">
                      <AlertCircle className="w-4 h-4" /> {escapedFlies}
                    </p>
                  </div>
                </div>

                {/* Color Buttons */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-gray-400 block">Select Active Target Color:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setTargetColor("blue")}
                      className={`py-2 px-1.5 rounded-lg text-[10px] sm:text-xs font-mono font-bold transition-all border text-center ${
                        targetColor === "blue"
                          ? "bg-[#0088CC] border-[#0088CC] text-white shadow-sm"
                          : "bg-white border-gray-200 hover:bg-gray-50 text-[#0088CC]"
                      }`}
                    >
                      Royal Blue
                    </button>
                    <button
                      onClick={() => setTargetColor("black")}
                      className={`py-2 px-1.5 rounded-lg text-[10px] sm:text-xs font-mono font-bold transition-all border text-center ${
                        targetColor === "black"
                          ? "bg-slate-950 border-slate-950 text-white shadow-sm"
                          : "bg-white border-gray-200 hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      Jet Black
                    </button>
                    <button
                      onClick={() => setTargetColor("white")}
                      className={`py-2 px-1.5 rounded-lg text-[10px] sm:text-xs font-mono font-bold transition-all border text-center ${
                        targetColor === "white"
                          ? "bg-white border-gray-400 text-gray-800 shadow-sm"
                          : "bg-white border-gray-200 hover:bg-gray-50 text-gray-500"
                      }`}
                    >
                      Control White
                    </button>
                  </div>
                </div>

                {/* Legend of attraction */}
                <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100/50 text-xs space-y-2 text-[#0057B8]">
                  <h6 className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wide">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> Wavelength Mechanics
                  </h6>
                  {targetColor === "blue" && (
                    <p className="leading-relaxed">
                      <strong>Royal Blue (450nm)</strong> acts as a biological attractant. Flies will deviate towards this target and become sluggish/dizzy due to deltamethrin.
                    </p>
                  )}
                  {targetColor === "black" && (
                    <p className="leading-relaxed">
                      <strong>Jet Black</strong> triggers their biological landing reflex. They accelerate to dive directly onto black targets, giving high risk!
                    </p>
                  )}
                  {targetColor === "white" && (
                    <p className="leading-relaxed">
                      <strong>White</strong> reflects maximum solar rays, ignoring tsetse eye optics. Tsetse fly away from white objects, causing no attraction.
                    </p>
                  )}
                </div>
              </div>

              {/* Graphical Simulator Arena */}
              <div className="md:col-span-2 relative h-64 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[size:16px_16px]"></div>
                
                {/* Outer Field Boundaries and National Park Limit */}
                <span className="absolute bottom-2 left-2 text-[8px] font-mono text-slate-500 uppercase tracking-widest">
                  Lusulu S-Sector Boundary
                </span>

                {/* Dynamic Center target cloth */}
                <div className="absolute z-10 flex flex-col items-center justify-center pointer-events-none">
                  <div
                    className={`w-14 h-14 rounded-lg transform rotate-45 border-2 transition-all duration-300 flex items-center justify-center ${
                      targetColor === "blue"
                        ? "bg-[#0088CC] border-blue-300 shadow-lg shadow-[#0088CC]/30"
                        : targetColor === "black"
                        ? "bg-slate-900 border-slate-700 shadow-md shadow-white/5"
                        : "bg-white border-gray-400"
                    }`}
                  >
                    {/* Small inner logo marker representing odor bottle bait */}
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-white animate-pulse"></div>
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 mt-5 uppercase tracking-wider">
                    {targetColor.toUpperCase()} BAIT PANEL
                  </span>
                </div>

                {isGameRunning ? (
                  flies.map((fly) => (
                    <button
                      key={fly.id}
                      onClick={() => handleCatchFly(fly.id, fly.status)}
                      style={{
                        left: `${fly.x}%`,
                        top: `${fly.y}%`,
                        transform: "translate(-50%, -50%)"
                      }}
                      className={`absolute z-20 transition-all p-1 cursor-pointer select-none outline-none group hover:scale-125`}
                    >
                      <div className="relative">
                        {/* Outer interactive buzz wave */}
                        {fly.status === "dizzy" && (
                          <span className="absolute inset-0 w-8 h-8 rounded-full border border-red-500/50 -left-1.5 -top-1.5 animate-ping"></span>
                        )}
                        <svg
                          className={`w-6 h-6 transition-transform ${
                            fly.status === "caught" ? "scale-0 rotate-180 text-emerald-500" : "text-amber-200"
                          }`}
                          style={{
                            transform: `rotate(${fly.angle * (180 / Math.PI) + 90}deg)`
                          }}
                          viewBox="0 0 24 24"
                        >
                          {/* Wing flutter vectors */}
                          <path
                            d="M 12,12 Q 4,8 2,12 Q 4,16 12,12"
                            fill="currentColor"
                            opacity={fly.status === "dizzy" ? "0.3" : "0.7"}
                            className="animate-pulse"
                          />
                          <path
                            d="M 12,12 Q 20,8 22,12 Q 20,16 12,12"
                            fill="currentColor"
                            opacity={fly.status === "dizzy" ? "0.3" : "0.7"}
                            className="animate-pulse"
                          />
                          {/* Chonky Fly center */}
                          <ellipse cx="12" cy="12" rx="2.5" ry="5.5" fill="#5c4d3c" stroke="#1c1917" strokeWidth="1" />
                          <circle cx="12" cy="7.5" r="2" fill={fly.status === "dizzy" ? "#e11d48" : "#a8a29e"} />
                        </svg>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center z-30">
                    <AlertCircle className="w-8 h-8 text-amber-500 mb-2 animate-bounce" />
                    <h5 className="text-white text-xs font-mono font-bold uppercase tracking-widest">
                      SYSTEM READY FOR INSECT DISPERSAL
                    </h5>
                    <p className="text-[10px] text-gray-400 max-w-xs mt-1 leading-relaxed">
                      Hit 'Start' to disperse active Glossina vectors across the testing corridor. Click flies to capture and net them.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
