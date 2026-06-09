import React, { useState, useEffect } from "react";
import { 
  BookOpen, 
  RefreshCw, 
  AlertTriangle, 
  Eye, 
  HelpCircle,
  Award,
  BookMarked,
  Layers,
  ChevronRight,
  ArrowRight,
  Trophy,
  Zap,
  RotateCcw,
  Sparkles
} from "lucide-react";
import { 
  EDUCATIONAL_MODULES, 
  QUIZ_QUESTIONS, 
  FLASHCARDS 
} from "../data";

interface LearnTabProps {
  preselectedChapterId?: string | null;
  initialSubView?: "lessons" | "sandbox";
}

export default function LearnTab({ preselectedChapterId, initialSubView }: LearnTabProps) {
  const [activeModuleId, setActiveModuleId] = useState("biology");
  const [subView, setSubView] = useState<"lessons" | "sandbox">("lessons");
  
  // Interactive tools states
  const [viviparityStep, setViviparityStep] = useState(0);
  const [wingCompare, setWingCompare] = useState<"tsetse" | "housefly" | "mosquito">("tsetse");

  // Quiz States
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isQuizAnswered, setIsQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizResults, setShowQuizResults] = useState(false);

  // Flashcards States
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Router synchronization
  useEffect(() => {
    if (preselectedChapterId) {
      setActiveModuleId(preselectedChapterId);
      setSubView("lessons");
    }
  }, [preselectedChapterId]);

  useEffect(() => {
    if (initialSubView) {
      setSubView(initialSubView);
    }
  }, [initialSubView]);

  const activeModule = EDUCATIONAL_MODULES.find((m) => m.id === activeModuleId) || EDUCATIONAL_MODULES[0];

  const viviparitySteps = [
    {
      title: "1. Ovulation & Internal Uterine Nesting",
      desc: "Unlike standard flies that lay hundreds of eggs on decaying garbage, the female tsetse fly ovulates a single egg. It is retained inside a highly modified uterus. The egg is incubated internally, safe from desiccation and forest predators.",
      biologyCode: "Glossina Ovular Retainment",
      color: "bg-blue-50 text-blue-800 border-blue-200"
    },
    {
      title: "2. Sequential Larval Hatching",
      desc: "The egg hatches internally. The young larva remains housed inside the warm uterine pouch. It passes through the first larval instar and enters the second larval stage within the mother's body, never touching the outer elements.",
      biologyCode: "Instar I - II Progression",
      color: "bg-amber-50 text-amber-800 border-amber-200"
    },
    {
      title: "3. 'Lactation' via Specialized Milk Glands",
      desc: "To feed the growing larva, the mother fly possesses highly specialized uterine branch glands. These glands secrete a thick, yellowish-white liquid high in proteins, basic lipids, and amino acids. This is essentially insect milk, enabling rapid growth of the larva internally.",
      biologyCode: "Adenotrophic Secretion Mode",
      color: "bg-emerald-50 text-emerald-800 border-emerald-200"
    },
    {
      title: "4. Live Parturition (Birth)",
      desc: "Once the third-stage larva reaches full weight, the mother seeks a shaded, moist sandy spot under mopane logs or tree root systems. She deposits a single, large, active white maggot. This live birth is exceptionally rare for insects.",
      biologyCode: "Larval Parturition (Larviparous)",
      color: "bg-purple-50 text-purple-800 border-purple-200"
    },
    {
      title: "5. Rapid Subterranean Pupation",
      desc: "Within 15 minutes of live birth, the soft writhing white larva uses its body muscles to burrow 2 to 5 centimeters down into the cool loose sand. It rapidly hardens its soft skin, forming a solid, dark, mahogany-colored barrel-shaped puparium.",
      biologyCode: "Barrel-pupae Underbed Formation",
      color: "bg-rose-50 text-rose-800 border-rose-200"
    },
    {
      title: "6. Population Bottleneck & Suppression Gap",
      desc: "Since the mother invests so much energy feeding each larva singly, she can only deposit one pupa every 9 to 11 days, yielding between 6 to 12 total offspring in her lifetime. This incredibly low reproductive rate is the fatal flaw that makes tsetse populations collapse rapidly under target-bait control campaigns.",
      biologyCode: "Low-Volume Birth Vulnerability",
      color: "bg-indigo-50 text-indigo-800 border-indigo-200",
      isBottleneck: true
    }
  ];

  // Handle Quiz answering
  const handleAnswerSubmit = (optionIndex: number) => {
    if (isQuizAnswered) return;
    setSelectedOptIdx(optionIndex);
    setIsQuizAnswered(true);
    if (optionIndex === QUIZ_QUESTIONS[currentQuizIdx].answerIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOptIdx(null);
    setIsQuizAnswered(false);
    if (currentQuizIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuizIdx((p) => p + 1);
    } else {
      setShowQuizResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedOptIdx(null);
    setIsQuizAnswered(false);
    setQuizScore(0);
    setShowQuizResults(false);
  };

  // Handle Flashcards navigation
  const nextFlashcard = () => {
    setIsCardFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev < FLASHCARDS.length - 1 ? prev + 1 : 0));
    }, 150);
  };

  const prevFlashcard = () => {
    setIsCardFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev > 0 ? prev - 1 : FLASHCARDS.length - 1));
    }, 150);
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]" id="tk-learning-suite">
      
      {/* Tab Sub-Header Toggle */}
      <div className="flex flex-col md:flex-row justify-between md:items-center pb-4 border-b border-gray-200 gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">Diagnostic Encyclopedia</span>
          <h2 className="text-2xl font-display font-bold text-gray-950 mt-1">Glossina E-Learning Academy</h2>
        </div>

        {/* Curation Subviews */}
        <div className="flex bg-slate-100 p-1.5 rounded-xl self-start font-mono text-xs font-bold">
          <button
            onClick={() => setSubView("lessons")}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              subView === "lessons" 
                ? "bg-white text-[#0057B8] shadow-sm" 
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <BookMarked className="w-4 h-4" /> 📖 Curation Chapters ({EDUCATIONAL_MODULES.length})
          </button>
          <button
            onClick={() => setSubView("sandbox")}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              subView === "sandbox" 
                ? "bg-white text-[#0057B8] shadow-sm" 
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-500" /> 🎓 Student Sandbox (Quiz & Cards)
          </button>
        </div>
      </div>

      {subView === "lessons" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Index Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono font-bold text-slate-400 block px-2 uppercase tracking-widest">
              Digital Encyclopedia
            </span>
            <div className="flex flex-col gap-1">
              {EDUCATIONAL_MODULES.map((mod) => {
                const isSelected = activeModuleId === mod.id;
                return (
                  <button
                    key={mod.id}
                    id={`sidebar-chapter-${mod.id}`}
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`p-3 rounded-xl text-left border transition text-xs font-semibold flex items-center justify-between group ${
                      isSelected
                        ? "bg-[#0057B8] text-white border-[#0057B8] shadow-sm shadow-blue-500/10"
                        : "bg-white text-slate-700 border-transparent hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="truncate">
                      <span className={`block font-mono text-[9px] mb-0.5 uppercase ${isSelected ? "text-blue-100" : "text-slate-400"}`}>
                        {mod.badge}
                      </span>
                      <span className="font-display font-bold leading-normal truncate block">{mod.title}</span>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isSelected && "opacity-100 text-[#f2b705]"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Content Reading Desk (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0057B8] via-[#0088CC] to-[#f2b705]" />
              
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-blue-50 text-[#0057B8] font-mono text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {activeModule.badge}
                </span>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                  INDEX: ZB-{activeModule.id.toUpperCase()}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">
                {activeModule.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 italic mt-1 pb-4 border-b border-slate-100">
                {activeModule.subtitle}
              </p>

              {/* Sections detail rendering lists */}
              <div className="space-y-6 pt-5">
                {activeModule.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="text-sm font-display font-extrabold text-slate-900 uppercase tracking-tight flex items-center gap-1.5 border-l-2 border-[#0057B8] pl-2.5">
                      {sec.heading}
                    </h4>
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {para}
                      </p>
                    ))}

                    {/* rendering bullet specifications */}
                    {sec.bullets && (
                      <ul className="space-y-2 pt-1">
                        {sec.bullets.map((bullet, bIdx) => {
                          const dividerIdx = bullet.indexOf(":");
                          const heading = dividerIdx !== -1 ? bullet.substring(0, dividerIdx + 1) : "";
                          const body = dividerIdx !== -1 ? bullet.substring(dividerIdx + 1) : bullet;
                          return (
                            <li key={bIdx} className="flex gap-2 text-xs text-slate-600 leading-normal pl-1.5">
                              <span className="text-[#0088CC] font-bold mt-0.5">•</span>
                              <div>
                                {heading && <strong className="text-slate-900 font-bold">{heading}</strong>}
                                {body}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Scientific Tools column (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Interactive Reproduction Tool */}
            <div className="bg-white rounded-xl p-5 border border-slate-150 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <BookOpen className="w-4.5 h-4.5 text-[#f2b705]" />
                <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wide">
                  Reproduction Mode
                </h4>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Click cycles of <strong>Adenotrophic Viviparity</strong> to trace embryonic and larval uterine feeding.
              </p>

              {/* Mother Uterine silhouette display */}
              <div className="relative h-32 rounded-lg bg-slate-950 flex flex-col items-center justify-center p-2 overflow-hidden border border-slate-800">
                <svg className="w-full h-full max-h-24" viewBox="0 0 200 100">
                  <path d="M 40,50 Q 100,20 160,50 Q 100,80 40,50 Z" fill="#2d3748" opacity="0.15" stroke="#4a5568" strokeWidth="0.5" strokeDasharray="2,2"/>
                  <ellipse cx="100" cy="50" rx="20" ry="14" fill="#311014" stroke="#dc2626" strokeWidth="1" className="animate-pulse" />
                  
                  {viviparityStep === 0 && <circle cx="100" cy="50" r="3.5" fill="#f59e0b" className="animate-ping" />}
                  {viviparityStep === 1 && <ellipse cx="100" cy="50" rx="7" ry="4" fill="#fef08a" />}
                  {viviparityStep === 2 && (
                    <g>
                      <ellipse cx="100" cy="50" rx="14" ry="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1" />
                      <line x1="94" y1="50" x2="106" y2="50" stroke="#f59e0b" strokeWidth="0.5" />
                    </g>
                  )}
                  {viviparityStep === 3 && (
                    <g className="translate-y-2 animate-bounce">
                      <ellipse cx="100" cy="62" rx="14" ry="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                    </g>
                  )}
                  {viviparityStep === 4 && <rect x="88" y="44" width="24" height="12" rx="4" fill="#451a03" stroke="#78350f" strokeWidth="1.5" />}
                  {viviparityStep === 5 && (
                    <g>
                      <rect x="88" y="42" width="24" height="13" rx="4" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="1" />
                      <line x1="50" y1="75" x2="150" y2="75" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="2,2" />
                    </g>
                  )}
                </svg>

                <div className="absolute top-1.5 right-1.5 bg-black/60 px-2 py-0.5 rounded text-[8px] font-mono text-slate-300">
                  {viviparitySteps[viviparityStep].biologyCode}
                </div>

                {viviparitySteps[viviparityStep].isBottleneck && (
                  <div className="absolute inset-0 bg-red-950/90 flex flex-col justify-center items-center p-3 text-center z-10 transition-all">
                    <AlertTriangle className="w-5 h-5 text-[#f2b705] mb-1 animate-bounce" />
                    <span className="text-white text-[9px] font-extrabold uppercase">Fatal Population Vulnerability</span>
                  </div>
                )}
              </div>

              {/* Detail Step Box */}
              <div className={`p-4 rounded-xl border transition-all text-[11px] leading-relaxed ${viviparitySteps[viviparityStep].color}`}>
                <h5 className="font-extrabold mb-1">{viviparitySteps[viviparityStep].title}</h5>
                <p>{viviparitySteps[viviparityStep].desc}</p>
              </div>

              {/* Slider Dots */}
              <div className="flex items-center justify-between gap-1 pt-1.5">
                <button
                  onClick={() => setViviparityStep((p) => (p > 0 ? p - 1 : viviparitySteps.length - 1))}
                  className="p-1 px-2 mb-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] font-mono transition"
                >
                  ◀
                </button>
                <div className="flex gap-1.5">
                  {viviparitySteps.map((_, idx) => (
                    <span
                      key={idx}
                      onClick={() => setViviparityStep(idx)}
                      className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                        idx === viviparityStep ? "bg-[#0057B8] scale-110" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setViviparityStep((p) => (p < viviparitySteps.length - 1 ? p + 1 : 0))}
                  className="p-1 px-2 mb-0.5 bg-[#0057B8] hover:bg-[#004799] text-white rounded text-[10px] font-mono transition"
                >
                  ▶
                </button>
              </div>
            </div>

            {/* Resting Posture comparator Tool */}
            <div className="bg-white rounded-xl p-5 border border-slate-150 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Eye className="w-4.5 h-4.5 text-[#0088CC]" />
                <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wide">
                  Anatomical Posture Lens
                </h4>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Rangers identify real vectors by checking wing styles. Tsetse fold wings completely flat over one another like scissors.
              </p>

              <div className="flex border-b border-slate-100 text-[10px] font-semibold font-mono">
                {["tsetse", "housefly", "mosquito"].map((bug) => (
                  <button
                    key={bug}
                    onClick={() => setWingCompare(bug as any)}
                    className={`flex-1 pb-1.5 capitalize transition ${
                      wingCompare === bug
                        ? "border-b-2 border-[#0057B8] text-[#0057B8] font-bold"
                        : "text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {bug}
                  </button>
                ))}
              </div>

              {/* Vector SVG posture board */}
              <div className="h-28 bg-[#F8FAFC] rounded-lg flex items-center justify-center p-3 border border-slate-100 relative">
                <svg className="w-20 h-20" viewBox="0 0 100 100">
                  <ellipse cx="50" cy="50" rx="5" ry="13" fill="#4b5563" />
                  <circle cx="50" cy="29" r="6" fill="#374151" />
                  {wingCompare === "tsetse" && (
                    <>
                      <line x1="50" y1="23" x2="50" y2="4" stroke="#111827" strokeWidth="1.5" />
                      <path d="M 50,44 Q 53,65 50,85 Q 47,65 50,44" fill="#94a3b8" opacity="0.8" stroke="#475569" strokeWidth="0.8" />
                      <path d="M 50,44 Q 48,65 50,88 Q 52,65 50,44" fill="#cbd5e1" opacity="0.65" stroke="#475569" strokeWidth="0.8" />
                    </>
                  )}
                  {wingCompare === "housefly" && (
                    <>
                      <path d="M 47,44 Q 25,65 20,78 Q 38,65 47,44" fill="#e2e8f0" opacity="0.8" stroke="#475569" strokeWidth="0.8" />
                      <path d="M 53,44 Q 75,65 80,78 Q 62,65 53,44" fill="#e2e8f0" opacity="0.8" stroke="#475569" strokeWidth="0.8" />
                    </>
                  )}
                  {wingCompare === "mosquito" && (
                    <>
                      <path d="M 48,46 Q 22,46 15,48 Q 33,48 48,46" fill="#f1f5f9" opacity="0.8" stroke="#64748b" strokeWidth="0.5" />
                      <path d="M 52,46 Q 78,46 85,48 Q 67,48 52,46" fill="#f1f5f9" opacity="0.8" stroke="#64748b" strokeWidth="0.5" />
                    </>
                  )}
                </svg>
              </div>

              {/* Legend detailed labels */}
              <div className="bg-[#F8FAFC] p-3 rounded-lg text-[10px] leading-relaxed border border-slate-100 text-slate-500">
                {wingCompare === "tsetse" && (
                  <p>
                    <strong className="text-slate-900 font-bold block mb-0.5">True Glossina features:</strong>
                    Closed scissor wings completely flat. Long rigid biting proboscis nose. Strict blood-diet vector.
                  </p>
                )}
                {wingCompare === "housefly" && (
                  <p>
                    <strong className="text-slate-900 font-bold block mb-0.5">Standard Musca fly:</strong>
                    Wings split outward in a clear "V" shape. No biting needle. Soft mouthpads sponge organic liquids.
                  </p>
                )}
                {wingCompare === "mosquito" && (
                  <p>
                    <strong className="text-slate-900 font-bold block mb-0.5">Culicidae mosquitos:</strong>
                    Thin cylindrical bodies, long thread legs, separate horizontal wide wings. Only female mosquitoes bite.
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* STUDY SANDBOX SUITE WITH QUIZ AND FLASHCARDS */
        <div className="space-y-10">
          
          {/* Top Panel explaining the sandbox */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-[#f2b705] tracking-widest uppercase font-extrabold">Active learning interface</span>
              <h3 className="text-lg font-display font-bold">Zimbabwe Front-Line Flash & Quiz Deck</h3>
              <p className="text-xs text-slate-300 max-w-xl font-sans">
                Review core entomology, pesticide target guidelines, and geographical stations details through active retrieval tasks designed for junior veterinary officers.
              </p>
            </div>
            <div className="text-center md:text-right font-mono text-[#f2b705] text-xs">
              <Sparkles className="w-5 h-5 mx-auto md:ml-auto mb-1 animate-pulse"/>
              <span>Interactive Simulator Suite</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Module: Interactive Multiple Choice Quiz */}
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs flex flex-col justify-between min-h-[440px]">
              <div className="space-y-6">
                
                {/* Header scores */}
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[9px] font-mono bg-blue-50 text-[#0057B8] px-2.5 py-0.5 rounded font-extrabold uppercase">Active Exam Module</span>
                    <h4 className="text-xs sm:text-sm font-display font-bold text-slate-900 mt-1">Veterinary Proficiency Test</h4>
                  </div>
                  <span className="font-mono text-xs text-slate-500 font-bold">
                    Q: {currentQuizIdx + 1} of {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                {!showQuizResults ? (
                  <div className="space-y-4">
                    {/* Progress bar line */}
                    <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                      <div className="bg-[#0057B8] h-full transition-all" style={{ width: `${((currentQuizIdx) / QUIZ_QUESTIONS.length) * 100}%` }} />
                    </div>

                    {/* Question text */}
                    <h5 className="text-xs sm:text-sm font-display font-extrabold text-slate-900 leading-normal">
                      {QUIZ_QUESTIONS[currentQuizIdx].question}
                    </h5>

                    {/* Options list */}
                    <div className="flex flex-col gap-2">
                      {QUIZ_QUESTIONS[currentQuizIdx].options.map((opt, oIdx) => {
                        const isSelected = selectedOptIdx === oIdx;
                        const isCorrect = oIdx === QUIZ_QUESTIONS[currentQuizIdx].answerIndex;
                        let optionStyle = "border-slate-150 hover:bg-slate-50 hover:border-slate-300";

                        if (isQuizAnswered) {
                          if (isSelected) {
                            optionStyle = isCorrect 
                              ? "bg-emerald-50 border-emerald-400 text-emerald-800" 
                              : "bg-rose-50 border-rose-400 text-rose-800";
                          } else if (isCorrect) {
                            optionStyle = "bg-emerald-50 border-emerald-300 text-emerald-800";
                          } else {
                            optionStyle = "opacity-55 border-slate-100 bg-slate-50 bg-opacity-40";
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={isQuizAnswered}
                            onClick={() => handleAnswerSubmit(oIdx)}
                            className={`p-3 text-left rounded-xl border text-xs font-semibold transition flex items-start gap-2.5 ${optionStyle}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 font-mono text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Correctness Feedback explanation */}
                    {isQuizAnswered && (
                      <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl text-[11px] leading-relaxed text-slate-600 animate-[fadeIn_0.3s_ease-out]">
                        <strong className="text-slate-900 block font-bold mb-1 uppercase text-[10px] tracking-wide flex items-center gap-1">
                          {selectedOptIdx === QUIZ_QUESTIONS[currentQuizIdx].answerIndex ? (
                            <span className="text-emerald-600">✓ Correct Answer!</span>
                          ) : (
                            <span className="text-rose-600">✕ Incorrect Choice</span>
                          )}
                        </strong>
                        {QUIZ_QUESTIONS[currentQuizIdx].explanation}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Final Score display card */
                  <div className="text-center py-6 space-y-4 animate-[fadeIn_0.4s_ease-out]">
                    <div className="w-16 h-16 bg-blue-50 text-[#0057B8] rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">
                      🏆
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-slate-900 text-base">Competency Quiz Completed!</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Score outcome calculated on response metrics.</p>
                    </div>
                    
                    {/* Big score counter */}
                    <div className="max-w-xs mx-auto bg-slate-50 border border-slate-100 p-4 rounded-xl">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Correct submissions:</span>
                      <span className="text-2xl font-display font-extrabold text-slate-900">
                        {quizScore} <span className="text-slate-400 text-sm">/ {QUIZ_QUESTIONS.length}</span>
                      </span>
                      <p className="text-[11px] text-emerald-600 font-semibold mt-1.5 font-mono">
                        {quizScore >= 5 ? "🎖️ LEVEL A FIELD ACCREDITATION SECURED" : "📖 REVIEW FRONT PROTOCOLS AND RETAKE"}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Flow triggers */}
              <div className="pt-4 border-t border-slate-100 mt-6 flex justify-between items-center text-xs">
                {!showQuizResults ? (
                  <>
                    <span className="text-slate-400 font-mono">Points Accumulated: {quizScore * 10}</span>
                    <button
                      disabled={!isQuizAnswered}
                      onClick={handleNextQuiz}
                      className="px-4 py-2 bg-[#0057B8] hover:bg-[#004799] disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-lg font-mono font-bold transition flex items-center gap-1"
                    >
                      {currentQuizIdx < QUIZ_QUESTIONS.length - 1 ? "Next Question" : "Complete Exam"} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={resetQuiz}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-mono font-bold transition flex items-center gap-1.5 mx-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5"/> Retake Evaluation Quiz
                  </button>
                )}
              </div>
            </div>

            {/* Right Module: Interactive Curation Flashcards Deck */}
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs flex flex-col justify-between min-h-[440px]">
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[9px] font-mono bg-yellow-50 text-yellow-800 px-2.5 py-0.5 rounded font-extrabold uppercase">Curation Study Deck</span>
                    <h4 className="text-xs sm:text-sm font-display font-bold text-slate-900 mt-1">Anatomy & Field Targets Cards</h4>
                  </div>
                  <span className="font-mono text-xs text-slate-500 font-bold">
                    Card: {currentCardIdx + 1} of {FLASHCARDS.length}
                  </span>
                </div>

                {/* Flip Interaction Box */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase text-center">Click Card Body to Flip and Reveal Answer</span>
                  
                  {/* Card Flipper container element */}
                  <div
                    onClick={() => setIsCardFlipped(!isCardFlipped)}
                    className="cursor-pointer group relative h-48 w-full perspective-1000"
                  >
                    <div className={`relative w-full h-full text-center transition-all duration-300 preserve-3d flex items-center justify-center ${isCardFlipped ? "rotate-y-180" : ""}`}>
                      
                      {/* Front Card styling */}
                      <div className="absolute inset-0 bg-slate-50/50 hover:bg-slate-50 group-hover:border-[#0088CC]/60 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between backface-hidden shadow-xs">
                        <div className="text-[10px] font-mono text-slate-400 block tracking-widest uppercase text-left flex items-center gap-1.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-indigo-500"></span> FIELD INVESTIGATION INQUIRY:
                        </div>
                        <p className="text-sm font-display font-extrabold text-slate-900 leading-normal max-w-sm mx-auto">
                          {FLASHCARDS[currentCardIdx].front}
                        </p>
                        <span className="text-[9px] font-mono text-slate-400 uppercase text-right">
                          Tap to inspect answer ↷
                        </span>
                      </div>

                      {/* Back Card styling */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#0f172a] to-[#1e1b4b] border border-[#ffb000]/20 rounded-2xl p-5 flex flex-col justify-between rotate-y-180 backface-hidden text-white shadow-xl">
                        <div className="text-[10px] font-mono text-[#f2b705] block tracking-widest uppercase text-left flex items-center gap-1.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span> CALIBRATED FIELD BRIEF:
                        </div>
                        <p className="text-xs sm:text-xs leading-relaxed max-w-sm mx-auto text-slate-200 font-sans whitespace-pre-line">
                          {FLASHCARDS[currentCardIdx].back}
                        </p>
                        <span className="text-[9px] font-mono text-[#f2b705] uppercase text-right">
                          Tap to read question again ↶
                        </span>
                      </div>

                    </div>
                  </div>

                  {/* Hint box */}
                  <div className="space-y-2 text-center">
                    {!showHint ? (
                      <button
                        onClick={() => setShowHint(true)}
                        className="text-[10px] font-mono font-bold text-[#0057B8] hover:underline"
                      >
                        Need an investigator hint? Click to reveal.
                      </button>
                    ) : (
                      <div className="px-4 py-2 bg-amber-50/50 border border-amber-200 rounded-xl text-[10.5px] leading-relaxed text-slate-600 animate-[fadeIn_0.3s_ease-out]">
                        <strong className="text-amber-800 font-bold uppercase text-[9px] tracking-wide block mb-0.5">💡 Investigator Hint:</strong>
                        {FLASHCARDS[currentCardIdx].hint}
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Navigation row */}
              <div className="pt-4 border-t border-slate-100 mt-6 flex justify-between items-center text-xs">
                <button
                  onClick={prevFlashcard}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-mono font-bold transition"
                >
                  ◀ Previous Card
                </button>
                <button
                  onClick={nextFlashcard}
                  className="px-3.5 py-2 bg-[#0057B8] hover:bg-[#004799] text-white rounded-lg font-mono font-bold transition"
                >
                  Next Card ▶
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
