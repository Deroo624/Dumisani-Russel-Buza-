import React, { useState, useEffect } from "react";
import { 
  MapPin, 
  Info, 
  ArrowRight, 
  Sun, 
  Droplets, 
  Sliders,
  Sparkles,
  Award,
  Layers,
  Compass,
  Activity,
  Trees
} from "lucide-react";
import { STATIONS, TOURISM_SPOTS, StationProfile } from "../data";

interface AtlasTabProps {
  initialViewMode?: "stations" | "tourism";
  preselectedStation?: string | null;
  preselectedTourismId?: string | null;
}

export default function AtlasTab({ initialViewMode, preselectedStation, preselectedTourismId }: AtlasTabProps) {
  const [viewMode, setViewMode] = useState<"stations" | "tourism">("stations");
  
  // Climatic threat models states
  const [temperature, setTemperature] = useState<number>(27);
  const [canopy, setCanopy] = useState<number>(55);
  const [season, setSeason] = useState<"rainy" | "dry">("rainy");
  
  // Selected targets
  const [selectedStationName, setSelectedStationName] = useState<string>("Lusulu Tsetse Control Station");
  const [selectedTourismIdState, setSelectedTourismIdState] = useState<string>("lake_kariba");

  // Deep routing synchronization
  useEffect(() => {
    if (initialViewMode) {
      setViewMode(initialViewMode);
    }
  }, [initialViewMode]);

  useEffect(() => {
    if (preselectedStation) {
      // Find the station by search
      const matched = STATIONS.find(s => s.name === preselectedStation || s.name.includes(preselectedStation));
      if (matched) {
        setSelectedStationName(matched.name);
      }
      setViewMode("stations");
    }
  }, [preselectedStation]);

  useEffect(() => {
    if (preselectedTourismId) {
      const matched = TOURISM_SPOTS.find(t => t.id === preselectedTourismId);
      if (matched) {
        setSelectedTourismIdState(matched.id);
      }
      setViewMode("tourism");
    }
  }, [preselectedTourismId]);

  const activeStation = STATIONS.find((s) => s.name === selectedStationName) || STATIONS[0];
  const activeTourism = TOURISM_SPOTS.find((t) => t.id === selectedTourismIdState) || TOURISM_SPOTS[0];

  // Calculate environmental threat indicators based on physical inputs
  const computeRiskAnalysis = () => {
    // Tsetse thrive best around 24-30 C, with high forest canopy (shades) and humid conditions (rainy)
    let score = 0;

    // Temperature index (Too cold or too scorching decreases densities, mid-range is extreme)
    if (temperature >= 24 && temperature <= 32) score += 40;
    else if (temperature > 32 && temperature <= 37) score += 25;
    else if (temperature > 37) score += 10; // Thermal compression stress collapse
    else score += 15; // Cool temperature hibernation slow down

    // Canopy index (Dense forest gives vital protection from sun)
    score += canopy * 0.45;

    // Season index
    if (season === "rainy") {
      score += 20; // flies expand wide out of corridors
    } else {
      score -= 5; // flies are forced to retreat to narrow gorges
    }

    let level: "LOW" | "MODERATE" | "HIGH" | "EXTREME" = "LOW";
    let color = "text-[#0088CC] bg-blue-50 border-blue-200";
    let message = "Fly populations are naturally suppressed due to climate thresholds.";

    if (score >= 80) {
      level = "EXTREME";
      color = "text-red-700 bg-red-50 border-red-200 animate-pulse";
      message = "Severe trypanosomiasis threat. Flying populations expand wide into communal cattle dipping zones!";
    } else if (score >= 55) {
      level = "HIGH";
      color = "text-amber-700 bg-amber-50 border-amber-200";
      message = "Encroachment risk. Active bridge-vectors circulating between game borders and communal farms.";
    } else if (score >= 35) {
      level = "MODERATE";
      color = "text-yellow-700 bg-yellow-50 border-yellow-200";
      message = "Stable buffer zones. Tsetse fly habits remain contained within core game reserves.";
    }

    return { level, percent: Math.min(100, Math.round(score)), color, message };
  };

  const risk = computeRiskAnalysis();

  return (
    <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]" id="tk-atlas-module">
      
      {/* Tab Header Controls */}
      <div className="flex flex-col md:flex-row justify-between md:items-center pb-4 border-b border-gray-200 gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">Geographic & Tourism GIS</span>
          <h2 className="text-2xl font-display font-bold text-gray-950 mt-1">Zimbabwe Trypanosomiasis Risk Atlas</h2>
        </div>

        {/* View Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl self-start text-xs font-bold font-mono">
          <button
            onClick={() => setViewMode("stations")}
            className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === "stations" ? "bg-white text-[#0057B8] shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Compass className="w-4 h-4 text-[#0057B8]" /> 🛰 Control Stations Map
          </button>
          <button
            onClick={() => setViewMode("tourism")}
            className={`px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === "tourism" ? "bg-white text-[#0057B8] shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Trees className="w-4 h-4 text-emerald-600" /> 🏞 Tourism & Heritage Explorer
          </button>
        </div>
      </div>

      {viewMode === "stations" ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Side: Sliders, Predictors and Zimbabwe Vector Map (8 cols) */}
          <div className="xl:col-span-8 space-y-6">
            
            {/* Sliders Jumbotron */}
            <div className="bg-white rounded-2xl p-5 border border-slate-150 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-sm sm:text-base font-display font-extrabold text-slate-900 flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-blue-600" />
                    Eco-Climate Predictor Panel
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manipulate physical thresholds to compute predictive habitat fly distribution risk vectors.
                  </p>
                </div>

                {/* Season Trigger */}
                <div className="flex bg-gray-100 p-1 rounded-lg text-xs font-mono">
                  <button
                    onClick={() => setSeason("rainy")}
                    className={`px-3 py-1 rounded-md transition-all font-bold flex items-center gap-1 ${
                      season === "rainy" ? "bg-[#0057B8] text-white shadow" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <Droplets className="w-3.5 h-3.5" /> Wet (Dispersal)
                  </button>
                  <button
                    onClick={() => setSeason("dry")}
                    className={`px-3 py-1 rounded-md transition-all font-bold flex items-center gap-1 ${
                      season === "dry" ? "bg-[#0057B8] text-white shadow" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" /> Dry (Retreat)
                  </button>
                </div>
              </div>

              {/* Sliders Double deck */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                {/* slider temp */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-500 font-bold uppercase tracking-wider">Average Temperature</span>
                    <span className="text-[#0057B8] font-bold">{temperature}°C</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="43"
                    value={temperature}
                    onChange={(e) => setTemperature(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0057B8]"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                    <span>15°C (Cool Plateau Safety)</span>
                    <span>43°C (Scorching Canopy Stress)</span>
                  </div>
                </div>

                {/* slider canopy */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-500 font-bold uppercase tracking-wider">Forest Canopy Shade Cover</span>
                    <span className="text-[#0057B8] font-bold">{canopy}% Shade</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={canopy}
                    onChange={(e) => setCanopy(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0057B8]"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                    <span>10% (Open Grassland)</span>
                    <span>90% (Thick Miombo Gorges)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Geographical Map Box */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 relative shadow-inner overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:16px_16px]"></div>
              
              <div className="flex justify-between items-center text-white border-b border-slate-800 pb-3 mb-4">
                <h4 className="font-display font-medium text-xs sm:text-sm tracking-widest text-[#0088CC] uppercase">
                  ZIMBABWE VETERINARY ENTOMOLOGICAL ECOLOGICAL GIS MATRIX
                </h4>
                <span className="text-[9px] font-mono text-slate-400 hidden sm:inline">SCALE: 1:3,150,000</span>
              </div>

              <div className="h-96 flex items-center justify-center relative">
                
                {/* Master SVG Map of Zimbabwe */}
                <svg className="w-full h-full max-h-[380px]" viewBox="0 0 500 400">
                  {/* Zimbabwe Outline Map Polygon */}
                  <path
                    d="M 110,95 L 170,55 L 260,65 L 340,78 L 400,105 L 440,165 L 450,225 L 390,290 L 350,335 L 310,360 L 230,335 L 160,295 L 105,245 L 85,190 L 100,140 Z"
                    fill="#0a0f1d"
                    stroke="#1e293b"
                    strokeWidth="2"
                    className="transition-colors duration-400"
                  />

                  {/* Lake Kariba Reservoir body */}
                  <path
                    d="M 100,140 C 120,135 150,110 160,95 C 170,90 190,110 170,120 C 150,130 125,148 100,140 Z"
                    fill="#0057B8"
                    opacity="0.6"
                    stroke="#0088CC"
                    strokeWidth="1"
                  />
                  <text x="145" y="115" fill="#38bdf8" fontSize="7" opacity="0.8" fontFamily="monospace" transform="rotate(-15, 145, 115)">
                    Lake Kariba
                  </text>

                  {/* Zambezi River line */}
                  <path
                    d="M 160,95 L 200,75 L 240,65 L 285,62 L 320,80"
                    fill="none"
                    stroke="#0057b8"
                    strokeWidth="1.5"
                    strokeDasharray="2,2"
                  />

                  {/* Core reserves polygons */}
                  {/* Chizarira National Park (Binga) */}
                  <ellipse cx="145" cy="165" rx="18" ry="12" fill="#14532d" opacity="0.3" stroke="#22c55e" strokeWidth="0.5" />
                  <text x="145" y="167" fill="#86efac" fontSize="7" textAnchor="middle">Chizarira</text>

                  {/* Matusadona National Park */}
                  <ellipse cx="205" cy="115" rx="15" ry="11" fill="#14532d" opacity="0.3" stroke="#22c55e" strokeWidth="0.5" />
                  <text x="205" y="117" fill="#86efac" fontSize="7" textAnchor="middle">Matusadona</text>

                  {/* Mana Pools National Park */}
                  <ellipse cx="280" cy="85" rx="22" ry="12" fill="#14532d" opacity="0.3" stroke="#22c55e" strokeWidth="0.5" />
                  <text x="280" y="87" fill="#86efac" fontSize="7" textAnchor="middle">Mana Pools</text>

                  {/* Dynamic Heatmap Danger Risk Area overlying the Zambezi basin based on computeRiskAnalysis score */}
                  {risk.level !== "LOW" && (
                    <path
                      d="M 100,135 Q 160,110 220,105 T 310,80 Q 315,125 210,145 T 100,140 Z"
                      fill={risk.level === "EXTREME" ? "#ef4444" : risk.level === "HIGH" ? "#f59e0b" : "#eab308"}
                      opacity={risk.level === "EXTREME" ? "0.38" : risk.level === "HIGH" ? "0.24" : "0.14"}
                      className="animate-pulse transition-all"
                    />
                  )}

                  {/* Clickable pins referencing actual tsetse control posts */}
                  {/* Lusulu */}
                  <g onClick={() => setSelectedStationName("Lusulu Tsetse Control Station")} className="cursor-pointer group">
                    <circle cx="165" cy="195" r="9" fill="#0057B8" opacity="0.2" className="animate-ping" />
                    <circle cx="165" cy="195" r="4.5" fill={selectedStationName === "Lusulu Tsetse Control Station" ? "#F2B705" : "#0057B8"} stroke="#fff" strokeWidth="1" />
                    <text x="165" y="213" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Lusulu</text>
                  </g>

                  {/* Rekomitjie */}
                  <g onClick={() => setSelectedStationName("Rekomitjie Research Station")} className="cursor-pointer group">
                    <circle cx="270" cy="98" r="9" fill="#0057B8" opacity="0.15" />
                    <circle cx="270" cy="98" r="4.5" fill={selectedStationName === "Rekomitjie Research Station" ? "#F2B705" : "#0057B8"} stroke="#fff" strokeWidth="1" />
                    <text x="284" y="101" fill="#fff" fontSize="8" fontWeight="bold" fontFamily="monospace">Rekomitjie</text>
                  </g>

                  {/* Binga Town Reference */}
                  <circle cx="115" cy="165" r="3" fill="#475569" />
                  <text x="115" y="156" fill="#94a3b8" fontSize="7" textAnchor="middle" fontFamily="sans-serif">Binga</text>

                  {/* Harare reference dot */}
                  <circle cx="330" cy="140" r="3.5" fill="#334155" />
                  <text x="338" y="143" fill="#64748b" fontSize="8" fontFamily="sans-serif">Harare</text>
                </svg>

                {/* Overlaid Floating Indicator Panel */}
                <div className="absolute top-4 right-4 bg-slate-950/90 border border-slate-800 p-4 rounded-xl max-w-[200px] space-y-2 z-10 text-xs shadow-2xl backdrop-blur-sm">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">GIS Predictor Output</span>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                    <span className="text-white font-medium">Bovine Threat</span>
                    <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded font-extrabold uppercase ${risk.color}`}>
                      {risk.level}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span>Fly Density multiplier:</span>
                      <span>{risk.percent}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          risk.level === "EXTREME"
                            ? "bg-red-500"
                            : risk.level === "HIGH"
                            ? "bg-amber-500"
                            : risk.level === "MODERATE"
                            ? "bg-yellow-500"
                            : "bg-blue-400"
                        }`}
                        style={{ width: `${risk.percent}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-300 leading-relaxed pt-1 italic font-mono">
                    "{risk.message}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Station specs selection indexes (4 cols) */}
          <div className="xl:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-4">
              <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                Control Post Registry (14 Stations)
              </h3>

              {/* Grid selectors */}
              <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-1">
                {STATIONS.map((st) => {
                  const active = st.name === selectedStationName;
                  return (
                    <button
                      key={st.name}
                      onClick={() => setSelectedStationName(st.name)}
                      className={`p-2 rounded-lg border text-left transition text-[10px] truncate ${
                        active
                          ? "bg-[#0057B8] border-[#0057B8] text-white font-bold"
                          : "bg-slate-50 border-transparent hover:border-slate-200 text-slate-700"
                      }`}
                    >
                      {st.name.replace(" Tsetse Control Station", "").replace(" Research Station", "")}
                    </button>
                  );
                })}
              </div>

              {/* Station Detail specification box */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div>
                  <span className="text-[9px] font-mono bg-blue-50 text-[#0057B8] px-2 py-0.5 rounded font-extrabold uppercase">
                    {activeStation.type}
                  </span>
                  <h4 className="text-sm font-display font-bold text-slate-900 mt-2">
                    {activeStation.name}
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-[10.5px] font-mono text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase">G-Coordinates:</span>
                    <strong className="text-slate-800">{activeStation.coordinates}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase">Altitudes:</span>
                    <strong className="text-slate-800">{activeStation.altitude}</strong>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    Strategic Significance
                  </span>
                  <p className="text-slate-600 leading-relaxed italic bg-yellow-50/50 p-3 border border-yellow-100/40 rounded-xl">
                    "{activeStation.importance}"
                  </p>
                  
                  <ul className="space-y-1.5 pt-2">
                    {activeStation.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-2 text-slate-600 leading-normal pl-1">
                        <span className="text-[#0088CC] font-bold mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* TOURISM EXPLORER VIEW MODE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Tourism Spot selector cards list (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[10px] font-mono font-bold text-slate-400 block px-2 uppercase tracking-widest">
              Natural Wonders Map Selector (6 Assets)
            </span>
            <div className="flex flex-col gap-2">
              {TOURISM_SPOTS.map((spot) => {
                const active = spot.id === selectedTourismIdState;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedTourismIdState(spot.id)}
                    className={`p-4 rounded-xl text-left border transition flex items-start gap-3.5 group ${
                      active
                        ? "bg-emerald-800 border-emerald-800 text-white shadow-md shadow-emerald-900/15"
                        : "bg-white border-slate-150 hover:bg-slate-50 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <Trees className={`w-5 h-5 flex-shrink-0 mt-0.5 ${active ? "text-yellow-400" : "text-emerald-600 group-hover:scale-110 transition-transform"}`} />
                    <div>
                      <h4 className="font-display font-extrabold text-xs sm:text-sm">{spot.name}</h4>
                      <p className={`text-[10.5px] mt-0.5 leading-normal ${active ? "text-emerald-100" : "text-slate-400"}`}>
                        {spot.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: In-Depth Selected Tourism Spot Sheet (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 to-[#f2b705]" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-50 text-emerald-800 font-mono text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      ZIM TOURS ASSET
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">COORD: {activeTourism.coordinates}</span>
                  </div>
                  <h3 className="text-xl font-display font-extrabold text-slate-900 mt-2">{activeTourism.name}</h3>
                </div>
                <div className="text-xs text-right font-mono text-emerald-700 font-semibold italic">
                  "{activeTourism.tagline}"
                </div>
              </div>

              {/* Text descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Natural Wonder Description</h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1 font-sans">
                      {activeTourism.description}
                    </p>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Tonga / Local Cultural Heritage</h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1 font-sans italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                      "{activeTourism.culturalInfo}"
                    </p>
                  </div>
                </div>

                <div className="space-y-4 bg-emerald-50/40 p-4 border border-emerald-100/60 rounded-xl">
                  <div>
                    <h5 className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Trees className="w-3.5 h-3.5" /> Ecological Protection status
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1 font-sans">
                      {activeTourism.ecologicalInfo}
                    </p>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5" /> National History & Operation Noah
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1 font-sans">
                      {activeTourism.historicalInfo}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom advice banner */}
              <div className="p-4 bg-yellow-50/50 border border-yellow-100/60 rounded-xl text-xs flex justify-between items-center text-slate-600 font-sans">
                <span>Want to know how fly barriers protect tourist cattle lines surrounding {activeTourism.name}?</span>
                <span className="text-[#0057B8] font-mono font-bold">Ref Chapter: Ecology & Wildlife</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
