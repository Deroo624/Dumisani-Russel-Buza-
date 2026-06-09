import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, 
  BookOpen, 
  Map, 
  MessageSquareCode, 
  Search, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  UserCheck, 
  Sparkles, 
  ArrowRight,
  BookMarked,
  Images,
  Layers,
  HelpCircle,
  Clock,
  Radio,
  Compass,
  Trophy,
  Activity,
  User,
  Heart,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

// Import custom sub-modules
import LearnTab from "./components/LearnTab";
import AtlasTab from "./components/AtlasTab";
import ChatTab from "./components/ChatTab";

// Import data
import { RESEARCH_INDEX, GALLERY_ASSETS } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "learn" | "atlas" | "gallery" | "about">("home");
  const [splashDismissed, setSplashDismissed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGalleryCat, setActiveGalleryCat] = useState<string>("all");
  
  // States to coordinate deep routing from Quick Access categories
  const [selectedLearnChapter, setSelectedLearnChapter] = useState<string | null>(null);
  const [learnSubTab, setLearnSubTab] = useState<"lessons" | "sandbox">("lessons");
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [atlasTabMode, setAtlasTabMode] = useState<"stations" | "tourism">("stations");
  const [selectedTourismId, setSelectedTourismId] = useState<string | null>(null);

  // States for Home Hero Carousel
  const [currentSlide, setCurrentSlide] = useState(0);

  const CAROUSEL_SLIDES = [
    {
      title: "The Tsetse Fly (Glossina)",
      subtitle: "Biological Marvel & Cellular Anomaly",
      desc: "An obligate blood-feeder with scissor wings folded completely flat. It rejects laying eggs, preferring live, larval births.",
      bg: "from-slate-900 to-[#0057B8]/40",
      svg: (
        <svg className="w-40 h-40 text-amber-200/80" viewBox="0 0 100 100">
          <ellipse cx="50" cy="50" rx="4" ry="12" fill="#78350f" />
          <circle cx="50" cy="27" r="5" fill="#451a03" />
          <path d="M 50,44 Q 53,65 50,85 Q 47,65 50,44" fill="#94a3b8" opacity="0.8" stroke="#475569" strokeWidth="0.8" />
          <path d="M 50,44 Q 48,65 50,88 Q 52,65 50,44" fill="#cbd5e1" opacity="0.65" stroke="#475569" strokeWidth="0.8" />
          <line x1="50" y1="22" x2="50" y2="2" stroke="#000" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: "The NGU Canopy Trap",
      subtitle: "Low-Cost Community Savior",
      desc: "An insect-netting tent designed in East Africa. Suspended flat boards mimic warthog hides, tricking savannah flies upward.",
      bg: "from-slate-900 to-[#0088CC]/30",
      svg: (
        <svg className="w-40 h-40 text-blue-300" viewBox="0 0 100 100">
          <polygon points="20,80 80,80 50,20" fill="none" stroke="#2563eb" strokeWidth="2" />
          <polygon points="50,20 50,60 50,80" stroke="#1d4ed8" strokeWidth="1.5" />
          <rect x="35" y="60" width="30" height="20" fill="#111827" />
          <circle cx="48" cy="45" r="1.5" fill="#f59e0b" />
          <circle cx="55" cy="40" r="1" fill="#ef4444" />
        </svg>
      )
    },
    {
      title: "Blue-Black Targets",
      subtitle: "Passive Chemical Defensive Walls",
      desc: "Deltamethrin-impregnated sheets baited with Cow-Breath odors. Contact with their feet kills vectors in 15 seconds.",
      bg: "from-slate-900 to-indigo-950",
      svg: (
        <svg className="w-40 h-40" viewBox="0 0 100 100">
          <rect x="15" y="25" width="23" height="50" fill="#111827" />
          <rect x="38" y="25" width="24" height="50" fill="#0284c7" />
          <rect x="62" y="25" width="23" height="50" fill="#111827" />
          <circle cx="50" cy="50" r="3" fill="#f2b705" />
          <circle cx="50" cy="65" r="1" fill="#22c55e" />
        </svg>
      )
    },
    {
      title: "Big Game Wildlife",
      subtitle: "Natural Reservoir Hosts",
      desc: "Cape Buffalo, Kudu, and Warthogs shelter trypanosomes unharmed. Suppressive barriers stop the jump to rural oxen.",
      bg: "from-slate-900 to-emerald-950",
      svg: (
        <svg className="w-40 h-40 text-slate-400" viewBox="0 0 100 100">
          <ellipse cx="50" cy="55" rx="18" ry="12" fill="#27272a" />
          <path d="M 32,55 C 20,40 35,32 50,48 C 65,32 80,40 68,55" fill="none" stroke="#71717a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="55" r="1.5" fill="#ef4444" />
        </svg>
      )
    },
    {
      title: "Lake Kariba Sea",
      subtitle: "Valley-altering Liquid Inland Sanctuary",
      desc: "Water corridors framing our veterinary stations, including Binga and Mola shores, where boat surveillance tracks belts.",
      bg: "from-slate-900 to-cyan-950",
      svg: (
        <svg className="w-40 h-40 text-blue-400" viewBox="0 0 100 100">
          <path d="M 10,70 Q 50,50 90,70 T 130,50" fill="none" stroke="#0284c7" strokeWidth="4" />
          <path d="M 20,40 L 40,25 L 30,50 Z" fill="#475569" stroke="#fff" />
          <circle cx="65" cy="30" r="8" fill="#fbbf24" opacity="0.3" />
        </svg>
      )
    },
    {
      title: "Mana Pools Reserve",
      subtitle: "UNESCO World Alluvial floodplains",
      desc: "Sitting on the Zambezi Valley floor, this deep wilderness plays host to pristine wildlife and the legendary Rekomitjie Station.",
      bg: "from-slate-900 to-green-950",
      svg: (
        <svg className="w-40 h-40 text-emerald-400" viewBox="0 0 100 100">
          <ellipse cx="50" cy="65" rx="35" ry="13" fill="#14532d" opacity="0.4" stroke="#22c55e" strokeWidth="1" />
          <path d="M 30,50 L 50,20 L 70,50 Z" fill="#065f46" stroke="#22c55e" />
        </svg>
      )
    },
    {
      title: "Chizarira Canyons",
      subtitle: "Spectacular Remote Sandstone Castles",
      desc: "Isolated high gorges where moisture stays trapped, providing dry season retreat refuges for G. pallidipes flies.",
      bg: "from-slate-900 to-amber-950",
      svg: (
        <svg className="w-40 h-40 text-amber-500" viewBox="0 0 100 100">
          <polygon points="0,90 25,45 45,70 75,30 100,85" fill="#2d2d30" stroke="#18181b" strokeWidth="1" />
          <polygon points="10,100 35,65 60,95 85,55 100,100" fill="#3f3f46" stroke="#27272a" strokeWidth="0.5" />
          <path d="M 0,95 Q 50,85 100,95" fill="none" stroke="#2563eb" strokeWidth="5" />
        </svg>
      )
    },
    {
      title: "Zimbabwe Landscapes",
      subtitle: "Dual Miombo-Mopane Eco-zones",
      desc: "Mopane basins harbor biting bands, while cool high plateaux prevent fly survival, protecting key bovine assets.",
      bg: "from-slate-900 to-indigo-900/60",
      svg: (
        <svg className="w-40 h-40" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="30" fill="none" stroke="#f2b705" strokeWidth="0.5" strokeDasharray="3,3" />
          <path d="M 12,80 L 16,50 L 26,60 L 32,80 L 38,105 L 43,160" stroke="#fff" strokeWidth="1.5" fill="none" />
          <path d="M 15,65 L 50,25 L 85,65 Z" fill="#0c4a6e" stroke="#0088cc" strokeWidth="1" />
        </svg>
      )
    }
  ];

  // Auto-rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev < CAROUSEL_SLIDES.length - 1 ? prev + 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev < CAROUSEL_SLIDES.length - 1 ? prev + 1 : 0));
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : CAROUSEL_SLIDES.length - 1));
  };

  // Glossary searches of terms (Nagana, Viviparity, etc.)
  const handleGlossarySearch = () => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    const glossary = [
      { term: "Adenotrophic Viviparity", definition: "Specialized breeding in which female fertilizes and hatches one egg internally, nursing it via uterine milk glands before direct live larval birth.", category: "Biology" },
      { term: "Nagana (AAT)", definition: "Animal African Trypanosomiasis. Fatal animal wasting sickness causing anemia, extreme weakness, emaciation, and drafts animal failure.", category: "Pathology" },
      { term: "Glossina morsitans morsitans", definition: "The Savannah vector ranger. Thrives inside deciduous mopane forests, aggressive visual hunter of warthogs and cattle.", category: "Entomology" },
      { term: "Glossina pallidipes", definition: "The Thicket vector lurker. Sensitive to heat, retreats into deep mountain gorges during dry weather, scent-active.", category: "Entomology" },
      { term: "Deltamethrin targets", definition: "Insecticide-treated fabric panels of blue and black cotton, baited with breath ketones (acetone, octenol) to kill arriving fly bands passively.", category: "Veterinary Technology" },
      { term: "Rekomitjie Station", definition: "Famous field research lab in Mana Pools founded in 1959. Hub for Glyn Vale and Stephen Torr's odor-chemistry breakthroughs.", category: "History" },
      { term: "Lusulu Station", definition: "Frontline operational veterinery site protecting Gokwe and Binga cotton lands since colonial eras.", category: "History" },
      { term: "Sterile Insect Technique (SIT)", definition: "Advanced Area-Wide eradication tool utilizing planes to release low-dose gamma sterilized males to drop birth levels to zero.", category: "Eradication" },
      { term: "Epsilon Trap", definition: "A slanted inverted E design made of dark blue canvas fabric on sticks, optimized to capture G. pallidipes.", category: "Trappings" },
      { term: "NGU Trap", definition: "A lightweight community open tent replicating resting animal shadows. Extremely inexpensive and popular for farming grids.", category: "Trappings" }
    ];

    return glossary.filter(
      (item) => item.term.toLowerCase().includes(query) || item.definition.toLowerCase().includes(query)
    );
  };

  const searchResults = handleGlossarySearch();

  // 16 Categories Grid Mapping to direct Tab Actions
  const QUICK_ACCESS_GRID = [
    { id: "geo_biology", icon: "🪰", title: "About Tsetse Flies", desc: "Anatomy & class", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("biology"); } },
    { id: "geo_species", icon: "🔬", title: "Species Guide", desc: "Savannah Rangers", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("species"); } },
    { id: "geo_pathology", icon: "🦠", title: "Trypanosomiasis", desc: "Nagana & sleeping sickness", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("pathology"); } },
    { id: "geo_history", icon: "📜", title: "Tsetse Control History", desc: "Since early 1900s", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("history"); } },
    { id: "geo_targets", icon: "🎯", title: "Target Systems", desc: "Odour-baited targets", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("targets"); } },
    { id: "geo_traps", icon: "🪤", title: "Trap Systems", desc: "Epsilon, NGU, Biconical", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("traps"); } },
    { id: "geo_baitox", icon: "🐂", title: "Bait Ox System", desc: "Host landing records", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("baitox"); } },
    { id: "geo_manscreen", icon: "🚶", title: "Man Screen Surveys", desc: "Active forest walks", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("manscreen"); } },
    { id: "geo_mapping", icon: "🛰", title: "GPS & GIS Mapping", desc: "Satellite data bands", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("mapping"); } },
    { id: "geo_ecology", icon: "🌿", title: "Wildlife & Ecology", desc: "Buffalo & game hosts", action: () => { setActiveTab("learn"); setLearnSubTab("lessons"); setSelectedLearnChapter("ecology"); } },
    { id: "geo_stations", icon: "🇿🇼", title: "Stations & Regions", desc: "14 control posts", action: () => { setActiveTab("atlas"); setAtlasTabMode("stations"); } },
    { id: "geo_tourism", icon: "🏞", title: "Tourism Explorer", desc: "Mana Pools & Kariba Dam", action: () => { setActiveTab("atlas"); setAtlasTabMode("tourism"); } },
    { id: "geo_quiz", icon: "🎓", title: "Interactive Quiz", desc: "Evaluate your knowledge", action: () => { setActiveTab("learn"); setLearnSubTab("sandbox"); } },
    { id: "geo_flashcards", icon: "🗃", title: "Flashcards Desk", desc: "Review study details", action: () => { setActiveTab("learn"); setLearnSubTab("sandbox"); } },
    { id: "geo_gallery", icon: "🖼", title: "Photo Catalogues", desc: "Interactive media vault", action: () => { setActiveTab("gallery"); } },
    { id: "geo_about", icon: "ℹ", title: "Author & VHS Radio", desc: "Compiler credentials", action: () => { setActiveTab("about"); } }
  ];

  const galleryCategories = ["all", "Vector Entomology", "Field Operations", "Suppression Technologies", "Wildlife Interface", "Landscape Context"];
  const filteredGallery = activeGalleryCat === "all" 
    ? GALLERY_ASSETS 
    : GALLERY_ASSETS.filter(item => item.category === activeGalleryCat);

  // Splash Screen Layout
  if (!splashDismissed) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-950 text-white p-6 overflow-y-auto">
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-slate-900 via-slate-950 to-slate-950 opacity-90"></div>
        
        {/* Top bar flag */}
        <div className="w-full flex justify-center pt-4 z-10">
          <div className="bg-slate-900/80 border border-slate-800 px-4 py-1.5 rounded-full flex items-center gap-2 text-xs text-[#0057B8] font-mono">
            <span>DEPARTMENT OF VETERINARY SERVICES</span>
            <span className="text-[#f2b705]">•</span>
            <span className="text-white">ZIMBABWE</span>
          </div>
        </div>

        {/* Center assembly card */}
        <div className="max-w-xl text-center space-y-6 z-10 my-auto py-8">
          {/* Spectacular Logo representing tsetse fly + GPS Pin + Map layout */}
          <div className="w-32 h-32 mx-auto bg-gradient-to-tr from-[#0057B8] to-[#0088CC] rounded-3xl p-1 shadow-2xl shadow-blue-500/15 flex items-center justify-center relative translate-y-2">
            <svg className="w-20 h-20 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              {/* Outline map polygon inside */}
              <path d="M12 21s-8-6.5-8-11.5a8 8 0 1 1 16 0C20 14.5 12 21 12 21z" fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth="1.5" />
              <circle cx="12" cy="9.5" r="2" fill="#F2B705" />
              {/* Fly representation */}
              <ellipse cx="12" cy="9.5" rx="1.5" ry="4" stroke="#000" fill="#fff" />
              <line x1="12" y1="5.5" x2="12" y2="1.5" stroke="#fff" strokeWidth="1" />
              {/* Wings scissor fold */}
              <path d="M 12,9.5 L 9,14" stroke="#f2b705" strokeWidth="1.2" />
              <path d="M 12,9.5 L 15,14" stroke="#f2b705" strokeWidth="1.2" />
            </svg>
            <span className="absolute -bottom-2 -right-2 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 flex items-center justify-center text-[9px] text-white font-mono font-bold font-bold">OK</span>
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mt-4">
              Zimbabwe Tsetse <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#0088CC] to-[#f2b705]">
                Knowledge Hub
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-mono italic max-w-md mx-auto">
              "Knowledge Against The Fly" • Vector Suppression Archive
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 px-4 max-w-md mx-auto leading-relaxed font-sans">
            A premium educational digital museum protecting livestock, wildlife ecology, and human medical science across Matabeleland North and the Zambezi Valley.
          </p>

          <button
            onClick={() => setSplashDismissed(true)}
            id="btn-enter-museum"
            className="px-8 py-3.5 bg-gradient-to-r from-[#0057B8] to-[#0088CC] hover:from-[#004799] hover:to-[#0077B8] text-white font-display text-sm font-bold rounded-xl transition shadow-xl shadow-blue-500/20 flex items-center gap-2 mx-auto active:scale-95"
          >
            Explore Digital Museum <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer credits compiled by Buza */}
        <div className="w-full flex flex-col items-center gap-2 pb-4 z-10 border-t border-slate-900 pt-4">
          <div className="text-center font-mono text-[10px] text-slate-500">
            Author and Compiler: <strong className="text-slate-300">Dumisani Russel Buza</strong> (Field Assistant, Lusulu Station)
          </div>
          <span className="text-[10px] text-slate-600 font-mono">
            Veterinary Services • Zimbabwe National Heritage Portal
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900">
      
      {/* Decorative Zimbabwean Color Bar Top Strip */}
      <div className="h-1.5 flex sticky top-0 z-50">
        <div className="flex-grow bg-emerald-600"></div>
        <div className="flex-grow bg-[#f2b705]"></div>
        <div className="flex-grow bg-[#0057B8]"></div>
        <div className="flex-grow bg-black"></div>
        <div className="flex-grow bg-white"></div>
        <div className="flex-grow bg-red-600"></div>
        <div className="flex-grow bg-emerald-600"></div>
      </div>

      {/* Main Header Container */}
      <header className="bg-white border-b border-slate-200 sticky top-1.5 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Branding with GPS Location Pin */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("home")}>
              <div className="w-10 h-10 bg-[#0057B8] rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-8-6.5-8-11.5a8 8 0 1 1 16 0C20 14.5 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2" fill="#f2b705" />
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-[#0057B8] uppercase block leading-none">
                  ZTKH • DEPARTMENT OF VETERINARY SERVICES
                </span>
                <span className="text-base font-display font-bold text-slate-900 tracking-tight block mt-1">
                  Zimbabwe Tsetse Knowledge Hub
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link row */}
            <nav className="hidden lg:flex space-x-1.5">
              {[
                { id: "home", label: "Home", icon: Layers },
                { id: "learn", label: "Learn", icon: BookOpen },
                { id: "atlas", label: "Atlas & Tourism", icon: Map },
                { id: "gallery", label: "Gallery", icon: Images },
                { id: "about", label: "About & VHF Chat", icon: Radio }
              ].map((tab) => {
                const TabIcon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`nav-tab-${tab.id}`}
                    onClick={() => {
                      setActiveTab(tab.id as any);
                      // resets any deep mappings upon navigation
                      setSelectedLearnChapter(null);
                    }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition transition-all ${
                      active
                        ? "bg-[#0057B8] text-white shadow-md shadow-blue-500/10"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: PREMIUM HOME HERO MODULE */}
        {activeTab === "home" && (
          <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]">
            
            {/* Top Jumbotron Hero Card */}
            <div className="bg-slate-900 text-white rounded-2xl overflow-hidden p-6 sm:p-10 border border-slate-800 shadow-xl relative">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1px)] bg-[size:10px_10px]"></div>
              
              <div className="max-w-2xl space-y-4 relative z-10">
                <span className="bg-[#f2b705] text-slate-950 text-[10px] font-mono font-extrabold px-3 py-1 rounded-full uppercase tracking-wider block w-max">
                  Knowledge Against The Fly
                </span>
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                  "Knowledge Is Livelihood."
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-sans">
                  The Zimbabwe Tsetse Knowledge Hub represents Zimbabwe's world-respected heritage of veterinary entomology, vector suppressions, climate vector research and tourist ecosystem mapping.
                </p>

                {/* Search Bar matching term lookup indexes */}
                <div className="relative pt-2 max-w-md">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pt-2">
                    <Search className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tsetse glossary (e.g. Viviparity, Nagana, Morsitans)..."
                    className="block w-full pl-9 pr-3 py-2.5 bg-slate-950/80 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0088CC] focus:ring-1 focus:ring-[#0088CC] transition"
                  />
                </div>
              </div>

              {/* Floating SVG Logo in Background corner */}
              <div className="absolute right-8 bottom-0 top-0 w-64 hidden xl:flex items-center justify-center opacity-10 pointer-events-none">
                <svg className="w-52 h-52 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <ellipse cx="12" cy="12" rx="3" ry="7" />
                  <path d="M 12,12 Q 4,8 2,12 Q 4,16 12,12" />
                  <path d="M 12,12 Q 20,8 22,12 Q 20,16 12,12" />
                </svg>
              </div>
            </div>

            {/* Glossary Lookup results block */}
            {searchQuery && (
              <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-md space-y-4">
                <h4 className="text-xs font-mono font-bold text-amber-800 uppercase tracking-widest flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-amber-600" /> Glossary Match Outcomes ({searchResults.length})
                </h4>
                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.map((item, index) => (
                      <div key={index} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="flex items-center justify-between">
                          <strong className="text-sm font-display text-slate-900 font-bold">{item.term}</strong>
                          <span className="text-[9px] font-mono bg-blue-150 text-blue-800 px-2 py-0.5 rounded-full font-bold uppercase">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.definition}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">
                    No matching term found. Query words like "Viviparity", "Nagana", "Morsitans", "Epsilon" or trigger the AI VHF Radio Advisor!
                  </p>
                )}
                <button 
                  onClick={() => setSearchQuery("")}
                  className="text-xs font-mono font-bold text-[#0057B8] hover:underline"
                >
                  Clear searches ✕
                </button>
              </div>
            )}

            {/* Premium Hero Carousel Module */}
            <div className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-sm">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-blue-600" /> Interactive Museum Carousel Exhibits ({currentSlide + 1} / {CAROUSEL_SLIDES.length})
                </h4>
                <div className="flex gap-1.5">
                  <button onClick={handlePrevSlide} className="p-1 px-2 border border-slate-200 bg-white rounded-md hover:bg-slate-50 font-bold text-xs"><ChevronLeft className="w-3.5 h-3.5"/></button>
                  <button onClick={handleNextSlide} className="p-1 px-2 border border-slate-200 bg-white rounded-md hover:bg-slate-50 font-bold text-xs"><ChevronRight className="w-3.5 h-3.5"/></button>
                </div>
              </div>

              {/* Slide Presentation Area */}
              <div className={`p-6 sm:p-10 bg-gradient-to-tr ${CAROUSEL_SLIDES[currentSlide].bg} text-white flex flex-col md:flex-row items-center justify-between gap-8 min-h-[240px] transition-all`}>
                <div className="space-y-3 max-w-lg">
                  <span className="text-[10px] font-mono text-[#f2b705] tracking-widest uppercase font-extrabold">{CAROUSEL_SLIDES[currentSlide].subtitle}</span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold">{CAROUSEL_SLIDES[currentSlide].title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{CAROUSEL_SLIDES[currentSlide].desc}</p>
                </div>
                <div className="flex-shrink-0 animate-[pulse_2.5s_infinite]">
                  {CAROUSEL_SLIDES[currentSlide].svg}
                </div>
              </div>
            </div>

            {/* Premium 16 Quick Access Categories Grid */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">MUSEUM EXCURSION MAP</span>
                <h3 className="text-base sm:text-lg font-display font-extrabold text-slate-900 mt-1">
                  Quick Access Learning Categories (16 Sections)
                </h3>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {QUICK_ACCESS_GRID.map((node) => (
                  <button
                    key={node.id}
                    id={`quick-access-${node.id}`}
                    onClick={node.action}
                    className="p-4 bg-white hover:bg-slate-50/50 border border-slate-150 rounded-xl text-left transition hover:shadow-md hover:border-[#0088CC] group flex flex-col justify-between min-h-[110px]"
                  >
                    <div className="text-2xl mb-1.5">{node.icon}</div>
                    <div>
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#0057B8] transition">
                        {node.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{node.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Middle Section: Compiler Card AND Acknowledgments */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Compiler Profile (5 cols) */}
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-zinc-150">
                  <div className="w-12 h-12 rounded-full border-2 border-[#0057B8] flex items-center justify-center font-display font-bold text-[#0057B8] bg-blue-50">
                    DRB
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#f2b705] bg-amber-50 px-2 py-0.5 rounded font-extrabold uppercase">Field Assistant Post</span>
                    <h4 className="font-display font-extrabold text-[#0057B8] text-base mt-1">Dumisani Russel Buza</h4>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div><strong>Title:</strong> Official Field Assistant, Zimbabwe</div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0057B8] flex-shrink-0 mt-0.5" />
                    <div><strong>Station:</strong> Lusulu Tsetse Control Station, Binga District</div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#0088CC] flex-shrink-0 mt-0.5" />
                    <div className="font-mono text-[#0088CC] text-[11px] truncate">dumisanirusselbuza1@gmail.com</div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#f2b705] flex-shrink-0 mt-0.5" />
                    <div className="font-mono text-slate-700 text-[11px]">+263 789 852 046</div>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-100/60 mt-2">
                  <h5 className="text-[10px] font-mono font-extrabold text-[#0057B8] uppercase">Author's Curation Goal</h5>
                  <p className="text-[11px] text-zinc-600 leading-normal italic mt-1 font-sans">
                    "This virtual platform is compiled as an educational reference dedicated to preserving Zimbabwe's rich scientific achievements in vector suppression, wildlife boundaries protect, and communal livestock farming."
                  </p>
                </div>
              </div>

              {/* Acknowledgements and Acknowledgements (7 cols) */}
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                  <UserCheck className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-display font-bold text-slate-900 text-sm">Official Acknowledgements</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  We express deepest scientific appreciation to generations of veterinarians, regional specialists, and laboratory operators representing the <strong>Department of Veterinary Services (DVS)</strong> of Zimbabwe. 
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  The foundational research conducted on odour-baited targeting in the Zambezi Valley continues to serve as an internationally celebrated milestone of sustainable pest elimination, saving millions of draft cattle of rural farmers.
                </p>

                {/* Direct Signal Shortcut VHF */}
                <div className="bg-slate-950 rounded-xl p-4 text-white flex justify-between items-center mt-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase text-[#f2b705] tracking-widest block">Direct VHF Contact</span>
                    <h5 className="text-xs font-semibold text-white">Have range questions for Dumisani?</h5>
                  </div>
                  <button 
                    onClick={() => setActiveTab("about")}
                    className="px-3 py-1.5 bg-[#0057B8] hover:bg-[#004799] text-white text-[10px] font-mono font-bold rounded-lg transition"
                  >
                    Launch Transceiver Channel 📞
                  </button>
                </div>
              </div>

            </div>

            {/* Disclaimer box at the bottom */}
            <div className="bg-amber-50/50 p-5 rounded-xl border border-amber-200/50 space-y-2">
              <h4 className="text-xs font-mono font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-700" /> Official Veterinary Service Curation Notice
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Disclaimer Notice:</strong> This application is developed as a digital encyclopedia for educational, historical preservation, school tours, and public museum referencing. For formal veterinary diagnostics, regional agricultural policies, or cattle medication regimens, please consult official Ministry guides.
              </p>
            </div>

          </div>
        )}

        {/* TAB 2: GLOSSINA LEARNING HUB */}
        {activeTab === "learn" && (
          <LearnTab 
            preselectedChapterId={selectedLearnChapter} 
            initialSubView={learnSubTab} 
          />
        )}

        {/* TAB 3: GIS INTERACTIVE ATLAS & TOURISM EXPLORER */}
        {activeTab === "atlas" && (
          <AtlasTab 
            initialViewMode={atlasTabMode} 
            preselectedStation={selectedStation} 
            preselectedTourismId={selectedTourismId} 
          />
        )}

        {/* TAB 4: PHOTO ARCHIVE AND BIBLIOGRAPHY */}
        {activeTab === "gallery" && (
          <div className="space-y-10 animate-[fadeIn_0.4s_ease-out]">
            
            {/* Filterable Photographic Media Vault */}
            <div className="space-y-4">
              <div className="pb-4 border-b border-slate-200 flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">Media Vault Archive</span>
                  <h2 className="text-2xl font-display font-extrabold text-slate-900 mt-1">Digital Museum Illustration Matrix</h2>
                </div>
                <div className="flex flex-wrap gap-1 font-mono text-[10px] md:text-xs">
                  {galleryCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveGalleryCat(cat)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition ${
                        activeGalleryCat === cat
                          ? "bg-[#0057B8] text-white shadow-sm"
                          : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {cat === "all" ? "All Media" : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photos grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {filteredGallery.map((asset) => (
                  <div key={asset.id} className="bg-white rounded-2xl overflow-hidden border border-slate-150 flex flex-col shadow-xs hover:shadow-md transition">
                    <div className="h-44 bg-slate-950 flex items-center justify-center relative p-4 border-b border-slate-100">
                      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:16px_16px]"></div>
                      <span className="absolute top-2.5 left-2.5 text-[8px] font-mono bg-slate-900/90 text-[#f2b705] font-extrabold px-2 py-0.5 rounded tracking-wider">
                        {asset.category}
                      </span>
                      <span className="absolute bottom-2 right-2.5 text-[8px] font-mono text-zinc-500">{asset.id}</span>

                      {/* Customized high-quality SVG exhibits */}
                      {asset.id === "IMG-001" && (
                        <svg className="w-24 h-24 text-amber-200" viewBox="0 0 100 100">
                          <ellipse cx="50" cy="50" rx="4" ry="12" fill="#78350f" />
                          <circle cx="50" cy="27" r="5" fill="#451a03" />
                          <path d="M 50,44 Q 53,65 50,85 Q 47,65 50,44" fill="#94a3b8" opacity="0.8" stroke="#475569" strokeWidth="0.8" />
                          <path d="M 50,44 Q 48,65 50,88 Q 52,65 50,44" fill="#cbd5e1" opacity="0.65" stroke="#475569" strokeWidth="0.8" />
                          <line x1="50" y1="22" x2="50" y2="2" stroke="#000" strokeWidth="1.5" />
                        </svg>
                      )}

                      {asset.id === "IMG-002" && (
                        <svg className="w-24 h-24 text-slate-400" viewBox="0 0 100 100">
                          <ellipse cx="50" cy="50" rx="5" ry="13" fill="#1c1917" />
                          <circle cx="50" cy="25" r="6" fill="#090500" />
                          <path d="M 45,55 L 25,65 L 15,85" stroke="#000" strokeWidth="1.5" fill="none" />
                          <path d="M 55,55 L 75,65 L 85,85" stroke="#000" strokeWidth="1.5" fill="none" />
                        </svg>
                      )}

                      {asset.id === "IMG-003" && (
                        <svg className="w-24 h-24 text-blue-300" viewBox="0 0 100 100">
                          <polygon points="20,80 80,80 50,20" fill="none" stroke="#2563eb" strokeWidth="2" />
                          <rect x="35" y="60" width="30" height="20" fill="#111827" />
                        </svg>
                      )}

                      {asset.id === "IMG-004" && (
                        <svg className="w-24 h-24 text-slate-300" viewBox="0 0 100 100">
                          <polygon points="15,20 15,80 85,60 85,30" fill="none" stroke="#0284c7" strokeWidth="2" />
                          <rect x="15" y="40" width="30" height="20" fill="#000" />
                        </svg>
                      )}

                      {asset.id === "IMG-005" && (
                        <svg className="w-24 h-24" viewBox="0 0 100 100">
                          <rect x="15" y="25" width="23" height="50" fill="#111827" />
                          <rect x="38" y="25" width="24" height="50" fill="#0284c7" />
                          <rect x="62" y="25" width="23" height="50" fill="#111827" />
                        </svg>
                      )}

                      {asset.id === "IMG-006" && (
                        <svg className="w-24 h-24" viewBox="0 0 100 100">
                          <circle cx="40" cy="35" r="6" fill="#38bdf8" />
                          <line x1="40" y1="41" x2="40" y2="80" stroke="#38bdf8" strokeWidth="2.5" />
                          <rect x="55" y="45" width="30" height="25" fill="#3b82f6" stroke="#fff" strokeWidth="1" />
                        </svg>
                      )}

                      {asset.id === "IMG-007" && (
                        <svg className="w-24 h-24" viewBox="0 0 100 100">
                          <ellipse cx="50" cy="55" rx="18" ry="12" fill="#27272a" />
                          <path d="M 32,55 C 20,40 35,32 50,48 C 65,32 80,40 68,55" fill="none" stroke="#71717a" strokeWidth="5.5" strokeLinecap="round" />
                        </svg>
                      )}

                      {asset.id === "IMG-008" && (
                        <svg className="w-24 h-24" viewBox="0 0 100 100">
                          <polygon points="0,90 25,45 45,70 75,30 100,85" fill="#2d2d30" stroke="#18181b" />
                          <path d="M 0,95 Q 50,85 100,95" fill="none" stroke="#2563eb" strokeWidth="5" />
                        </svg>
                      )}
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-2">
                      <div>
                        <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 leading-snug">{asset.title}</h4>
                        <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{asset.description}</p>
                      </div>
                      <span className="text-[9px] font-mono text-[#0088CC] pt-2 border-t border-slate-100 flex justify-between">
                        <span>Museum Exhibit Node</span>
                        <span>DVS-REF-X08</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Bibliography Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <span className="text-xs font-mono font-bold tracking-wider text-[#0057B8] uppercase">Primary Citations</span>
                <h3 className="text-lg font-display font-extrabold text-slate-900 mt-1 flex items-center gap-1.5">
                  <BookMarked className="w-4 h-4 text-emerald-600" /> Scientific & Historical Bibliography
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-600 font-mono">
                  <thead className="bg-slate-50 uppercase text-[9px] font-extrabold text-slate-400 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Authors / Scholars</th>
                      <th className="px-2 py-3">Year</th>
                      <th className="px-4 py-3">Paper / Research Title</th>
                      <th className="px-4 py-3">Journal Context & Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {RESEARCH_INDEX.map((paper, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/40">
                        <td className="px-4 py-4 font-bold text-slate-800 whitespace-nowrap">{paper.authors}</td>
                        <td className="px-2 py-4 text-slate-500">{paper.year}</td>
                        <td className="px-4 py-4 text-slate-700 font-sans leading-relaxed max-w-sm">
                          <strong>"{paper.title}"</strong>
                          <span className="block text-[10px] font-mono text-[#0088CC] mt-1">
                            Veterinary Impact: {paper.significance}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-slate-500 italic max-w-xs">{paper.journal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: ABOUT, AUTHOR'S NOTE & LIVE VHF CHAT */}
        {activeTab === "about" && (
          <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]">
            
            {/* Header */}
            <div className="pb-4 border-b border-slate-200">
              <span className="text-xs font-mono font-bold tracking-widest text-[#0057B8] uppercase">Curation & Interactive Contact</span>
              <h2 className="text-2xl font-display font-extrabold text-slate-900 mt-1">Author's Curation Note & VHF Command Center</h2>
            </div>

            {/* Split Grid between about details and VHF chat */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Author's Note and Credentials (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Author Card detail */}
                <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                    <div className="w-12 h-12 rounded-full border-2 border-[#0057B8] flex items-center justify-center font-display font-bold text-[#0057B8] bg-blue-50">
                      DRB
                    </div>
                    <div>
                      <span className="text-[9px] font-mono bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded font-extrabold uppercase">
                        Lead Compiler
                      </span>
                      <h3 className="font-display font-bold text-slate-900 text-base mt-1">Dumisani Russel Buza</h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-600">
                    <p className="leading-relaxed">
                      Dumisani Russel Buza serves as an official Field Assistant with the <strong>Tsetse Control Services Zimbabwe</strong>, based at the frontline Lusulu Station in Binga District, Matabeleland North.
                    </p>
                    <p className="leading-relaxed">
                      With years of practical field experience laying odour targets, managing epsilon trap surveys, and coordinating cattle-dipping programs, Dumisani compiled this hub as a comprehensive reference library and digital museum.
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 text-xs font-mono text-slate-500">
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#0057B8]"/> Lusulu Station, Binga District</div>
                    <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#0088CC]"/> dumisanirusselbuza1@gmail.com</div>
                    <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#f2b705]"/> +263 789 852 046</div>
                  </div>
                </div>

                {/* Author's Note Box */}
                <div className="bg-white rounded-2xl p-6 border border-slate-150 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <BookMarked className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-display font-bold text-slate-900 text-sm">Author's Official Note</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    "The Zimbabwe Tsetse Knowledge Hub was compiled as an educational reference node dedicated to increasing public awareness about Glossina genetics, trypanosomiasis pathology, vector suppression systems, and Zimbabwe's rich history in veterinary science.
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    By making this research accessible, we support students, veterinary officers, local farming communities, and visitors, while celebrating our nation's sustainable vector control achievements."
                  </p>
                </div>
              </div>

              {/* Right Column: Full-Stack VHF Chat (7 cols) */}
              <div className="lg:col-span-7">
                <ChatTab />
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Footer Branding Area */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-slate-800 font-display font-bold block text-sm">
              Zimbabwe Tsetse Knowledge Hub (ZTKH)
            </span>
            <p className="text-[10.5px] font-mono leading-relaxed">
              Designed & Compiled by Dumisani Russel Buza | Field Assistant, Lusulu Station, Binga District.<br/>
              Ministry of Lands, Agriculture, Fisheries, Water, Climate and Rural Development.
            </p>
          </div>
          <div className="text-center md:text-right space-y-1">
            <span className="font-mono text-[9.5px] block">&copy; {new Date().getFullYear()} Veterinary Services Zimbabwe. All Rights Preserved.</span>
            <span className="text-[#0057B8] font-bold text-[9px] uppercase tracking-widest font-mono">Knowledge Against The Fly</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
