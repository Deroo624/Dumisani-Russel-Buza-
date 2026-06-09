export interface ModuleContent {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  interactiveType?: "viviparity" | "scissor_wings" | "none";
}

export interface FieldTech {
  id: string;
  name: string;
  category: "Survey" | "Trap" | "Target" | "Genetics";
  tagline: string;
  specification: string;
  mechanism: string;
  application: string;
  operationalDetails: string[];
  visualModelType: "biconical" | "epsilon" | "ngu" | "manscreen" | "target" | "baitox" | "itc" | "sit";
}

export interface StationProfile {
  name: string;
  type: string;
  location: string;
  coordinates: string;
  altitude: string;
  importance: string;
  landscape: string;
  controlHistory: string;
  details: string[];
}

export interface TourismSpot {
  id: string;
  name: string;
  tagline: string;
  description: string;
  ecologicalInfo: string;
  culturalInfo: string;
  historicalInfo: string;
  imageAlt: string;
  coordinates: string;
}

export interface ResearchPaper {
  authors: string;
  year: string;
  title: string;
  journal: string;
  significance: string;
}

export interface GalleryAsset {
  id: string;
  category: "Vector Entomology" | "Field Operations" | "Suppression Technologies" | "Wildlife Interface" | "Landscape Context";
  description: string;
  title: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
  hint: string;
}

export const EDUCATIONAL_MODULES: ModuleContent[] = [
  {
    id: "biology",
    title: "1. The Entomology, Biology & Taxonomy of Glossina",
    subtitle: "Understanding why the tsetse fly is a true cell-by-cell biological anomaly.",
    badge: "01. Biology",
    interactiveType: "viviparity",
    sections: [
      {
        heading: "Scientific Classification & General Anatomy",
        paragraphs: [
          "Tsetse flies are large biting flies belonging to the genus Glossina, grouped in their own family, Glossinidae. Anatomically, they are distinguished by a clear rigid needle-like mouth (proboscis) projecting straight forward, distinct scissor-wings folded completely flat at rest, and an unusual branching cleaver-shaped arista on their antennae.",
          "Both male and female tsetse flies are obligate hematophages - meaning they must consume vertebrate blood daily to survive, reproduce, and fly. When feeding, their soft abdomen can expand up to 3 times its dry weight."
        ],
        bullets: [
          "Kingdom: Animalia (Insects)",
          "Order: Diptera (True Flies)",
          "Genus: Glossina (The unique vector)",
          "Anatomical signature: Scissor-fold wings and rigid horizontal proboscis."
        ]
      },
      {
        heading: "Adenotrophic Viviparity: The Mammal-Like Breeding Strategy",
        paragraphs: [
          "Tsetse flies completely reject the traditional insect strategy of laying thousands of external eggs in stagnant water or waste. Instead, they operate on a high-investment, low-volume reproductive strategy called Adenotrophic Viviparity:",
          "1. Internal Hatching: Only one egg is ovulated at a time and retained inside the mother's modified uterus, where it hatches.",
          "2. Direct Nursing: The mother nourishes the internal larva using an specialized uterine gland that secretes nutrient-rich milk high in lipids, proteins, and lipids.",
          "3. Larval Deposit: After 9-11 days of internal lactation, she deposits a single, fat, writhing white third-stage larva in loose shade (e.g. under mopane bark).",
          "4. Immediate Pupation: Within 15 minutes of birth, the larva burrows into sand and hardens into a dark, mahogany barrel-shaped puparium.",
          "This slow cycle yields only 6-12 offspring during her lifetime. This is the ultimate genetic vulnerability, making tsetse fly populations highly susceptible to eradication through targets and traps."
        ]
      },
      {
        heading: "Habitat, Distribution & Interesting Facts",
        paragraphs: [
          "Tsetse flies are restricted exclusively to sub-Saharan Africa, covering roughly 10 million square kilometers. They live inside distinct geographic pockets called 'fly belts.' These belts are governed strictly by thermal limits, canopy shelter, and host animal corridors. They survive on wild savannah animals and riverine woodlands."
        ]
      }
    ]
  },
  {
    id: "species",
    title: "2. Species Guide: Savannah Rangers vs. Thicket Lurkers",
    subtitle: "Detailed evolutionary profile of Zimbabwe's primary vectors.",
    badge: "02. Species",
    sections: [
      {
        heading: "Glossina morsitans morsitans (The Savannah Ranger)",
        paragraphs: [
          "Physical Profile: A robust, medium brownish-grey fly with faint dark bands across its abdomen. Usually measures 7.5 to 10 mm in length.",
          "Deciduous Woodland Niche: Thrives in open, widely spaced deciduous woodlands, primarily Mopane and Miombo belts. They rest vertically on large tree trunks or horizontally beneath shady branches during intense midday heat.",
          "Visual Hunting Behaviour: An extremely aggressive day-active visual hunter. G. morsitans has amazing visual acuity, stimulated by black shapes, host motion, vehicle tires, and dust clouds.",
          "Commanding Threat: This species is the primary vector of Trypanosoma congolense. It feeds heavily on roaming game like warthogs and kudu, but quickly invades grazing land, introducing disease directly to livestock herds."
        ]
      },
      {
        heading: "Glossina pallidipes (The Thicket Lurker)",
        paragraphs: [
          "Physical Profile: Slightly larger and noticeably darker than G. morsitans. It has dark black tarsal rings on its hind legs and high sensory sensilla.",
          "Thicket Refuge Ecology: Highly sensitive to dry heat and moisture loss. During the dry season, it abandons open lands, taking refuge deep inside dense, humid sandstone gorges, river forests, and thick acacia scrub.",
          "Olfactory Navigation: A master scent hunter. While it uses sight, G. pallidipes relies heavily on its sensitive antennae to detect host odors (acetone, phenols, and carbon dioxide) carried by the wind.",
          "The Bridge Vector: Feeds on large wildlife like elephants, buffalo, and bushbuck. Since they fly constantly back and forth to wild parks, they act as highly mobile bridge vectors, introducing fresh sleeping sickness out of game sanctuaries into communal farms."
        ]
      }
    ]
  },
  {
    id: "pathology",
    title: "3. Trypanosomiasis: Nagana & Human Sleeping Sickness",
    subtitle: "Understanding the pathology, symptoms, diagnosis, and socio-economic burden.",
    badge: "03. Pathology",
    sections: [
      {
        heading: "Animal African Trypanosomiasis (Nagana)",
        paragraphs: [
          "Nagana is a devastating disease affecting cattle, horses, sheep, and dogs, caused primarily by Trypanosoma congolense, Trypanosoma vivax, and Trypanosoma brucei.",
          "Pathophysiology & Symptoms: Once inside the animal, these flagellated protozoans multiply in the blood, causing severe progressive anemia, chronic fever, enlargement of lymph nodes, general weakness, dry coat, and extreme emaciation. Pregnant cattle abort calves, and draft oxen lose all functional strength.",
          "Fatal Outcome: Left untreated with veterinary drug therapies (isometamidium, diminazene), Nagana leads to high mortality, wiping out crucial smallholder livestock capital across rural Zimbabwe."
        ]
      },
      {
        heading: "Human African Trypanosomiasis (Sleeping Sickness)",
        paragraphs: [
          "Sleeping Sickness is a lethal human disease. In Zimbabwe and Southern Africa, it presents as the acute form, caused by Trypanosoma brucei rhodesiense. (The chronic form, Trypanosoma brucei gambiense, is restricted to West and Central Africa).",
          "Stage 1 (Haemolymphatic Phase): Characterized by a painful red bite sore (chancre), periodic high fevers, painful swollen neck glands, severe headaches, and deep fatigue.",
          "Stage 2 (Neurological Phase): The parasites successfully cross the blood-brain barrier. Symptoms include slurred speech, tremors, deep mental confusion, and an inversion of the sleep cycle (wakeful delirium at night, extreme somnolence during the day). Left untreated, it leads to permanent coma and death."
        ]
      },
      {
        heading: "The Crippling Economic and Agricultural Impact",
        paragraphs: [
          "Loss of Oxen Draft Power: Without healthy oxen to pull heavy steel plows, smallholder farmers must turn to manual hand-hoeing. This severely limits the acreage they can cultivate, crushing crop yields and food security.",
          "Financial Despair: Poor rural families must divide their meager earnings to buy expensive veterinary chemicals just to keep breeding stock alive. Additionally, millions of hectares of highly fertile soil remain completely abandoned because high fly counts make cattle farming impossible."
        ]
      }
    ]
  },
  {
    id: "history",
    title: "4. History of Tsetse Control in Zimbabwe",
    subtitle: "The long timeline from ecological destruction to internationally recognized scientific breakthroughs.",
    badge: "04. History",
    sections: [
      {
        heading: "The Colonial Era: Broad-Scale Environmental Devastation",
        paragraphs: [
          "In the early 1900s, colonial authorities deployed highly destructive broad-scale methodologies to clear fly-infested wilderness zones:",
          "Massive Bush Clearing: Cutting down millions of native mopane and acacia trees to remove the dense canopy shelter files need to escape temperatures.",
          "Large-Scale Wildlife Culling: Legally killing hundreds of thousands of wild game animals (kudu, warthogs, bushbuck) to completely starvation-starve out local fly populations. This caused catastrophic, irreversible damage to Zimbabwe's diverse big-game ecosystems."
        ]
      },
      {
        heading: "The Chemical Era: Ground & Aerial Spraying Campaigns",
        paragraphs: [
          "In the mid-20th century, synthetic insecticide discoveries shifted control tactics to chemical warfare:",
          "Selective Ground Spraying: Field teams walked on foot carrying back-mounted sprayers, applying DDT to the known resting surfaces of flies - shaded vertical tree trunks, horizontal branch joins, and root hollows.",
          "Sequential Aerial Spraying (SAT): Deploying customized low-flying aircraft at night to drop ultra-low-volume insecticide mists (endosulfan) directly onto bush canopies, matching the temperature-dependent larval pupation cycles."
        ]
      },
      {
        heading: "The Legendary Odour-Baited Target Revolution",
        paragraphs: [
          "Zimbabwean scientists at Rekomitjie Research Station changed the world of veterinary biology. They proved that small, simple sheets of fabric, treated with safe insecticides and baited with artificial cow breath chemicals, could lure and eliminate flies across hundreds of miles.",
          "This eco-friendly, non-polluting approach cleared over 48,000 square kilometers of wild territory, earning Zimbabwe international recognition as the pioneer of sustainable vector suppression."
        ]
      }
    ]
  },
  {
    id: "targets",
    title: "5. Target Systems: Odour-Baited Target Barriers",
    subtitle: "The mechanics, placement protocols, and maintenance of Zimbabwe's primary defense.",
    badge: "05. Targets",
    sections: [
      {
        heading: "The Blue and Black Design & Insecticide Activation",
        paragraphs: [
          "Modern targets are 1m x 1m panels of robust canvas texturing. The center features a bright royal blue cloth (450nm wavelength visually irresistible to Glossina optics), flanked by deep jet-black borders.",
          "The fabric is thoroughly soaked in deltamethrin (a powerful, residual synthetic pyrethroid). When a fly approaches and collides with the blue or lands on the high-contrast black border, its feet contact the chemical, delivering a rapid, lethal knock-down dose."
        ]
      },
      {
        heading: "Artificial Odor Cocktails (Cow Breath Simulation)",
        paragraphs: [
          "To drag flies from distances up to 100 meters, targets are baited with slow-release polyethylene bottles containing synthetic host-breath compounds:",
          "1. Acetone (a standard mammalian ketone).",
          "2. Octenol (1-octen-3-ol, mimicking sweat).",
          "3. Phenoles (4-methylphenol, simulating rumen breath)."
        ]
      },
      {
        heading: "Placement Procedures & Barrier Layouts",
        paragraphs: [
          "Targets are deployed as tight defense lines along wildlife park borders. Recommended density is only 4 targets per square kilometer. Field crews clear surrounding weeds (to prevent visual blockage) and respray the panels with deltamethrin twice a year."
        ]
      }
    ]
  },
  {
    id: "traps",
    title: "6. Trap Systems: NGU, Biconical, & Epsilon Designs",
    subtitle: "Engineering canopy traps for biological surveillance and community defense.",
    badge: "06. Traps",
    sections: [
      {
        heading: "The Biconical Sentinel (Challier-Laveissière)",
        paragraphs: [
          "First designed in 1973, the Biconical trap is the global standard for long-term tsetse surveillance:",
          "Surveillance Design: Features an omni-directional double-cone split layout. The lower cone has four deep visual attraction pockets of royal blue cloth. Flies follow the visual shape, enter the dark shadows, and seek light - directing them up through a central collar into a clear upper canopy, trapping them inside an overhead bottle.",
          "Application: Used as sentinel tracking indicators to record seasonal population variations, without requiring synthetic chemicals."
        ]
      },
      {
        heading: "The Epsilon Trap (Thicket Specialist)",
        paragraphs: [
          "Specifically optimized in Zimbabwe to catch the thicket-dwelling Glossina pallidipes:",
          "Structure: Consists of slanted, non-glossy dark blue cloth panels styled as an inverted geometric 'E'.",
          "Swoop Capture Mechanics: Engineered to suit the rapid, erratic sweeping flight profile of G. pallidipes. Baited generously with acetone, the fly attempts to land, slips into a secure black trap pouch, tumbles upwards into a transparent roof net, and falls into a toxicological capsule."
        ]
      },
      {
        heading: "The NGU Trap (Community Champion)",
        paragraphs: [
          "Developed in Kenya for Savannah Morsitans subgenera:",
          "Lightweight fabric tent using cheap cloth and standard plastic mosquito netting. Features a low horizontal flat black board suspended off the ground, representing a resting warthog, surrounded by blue wings.",
          "Incredibly inexpensive and fácil to assemble, empowering rural cattle communities to build their own local protection buffers."
        ]
      }
    ]
  },
  {
    id: "baitox",
    title: "7. The Bait Ox System: Standard Host-Attraction Indexing",
    subtitle: "How habituated oxen serve as biological lures for precise density logs.",
    badge: "07. Bait Ox",
    sections: [
      {
        heading: "Definition, History & Core Veterinary Purpose",
        paragraphs: [
          "The Bait Ox system is a traditional, highly reliable field survey mechanism where a real, healthy, quiet-tempered local ox is utilized as a biological attractant to capture flying tsetse flies under realistic range conditions.",
          "Unlike synthetic traps which measure purely physical responses, the bait ox provides an unbiased biological control index of exactly how many flies are actively seeking host contact and attempting to feed within a specific sector.",
          "It remains the standard baseline against which all modern mechanical designs (such as Epsilon and Biconical traps) are scientifically measured and calibrated."
        ]
      },
      {
        heading: "Operational Assessment Protocols",
        paragraphs: [
          "The bait ox is placed in a designated woodland clearing. Two trained field officers stand several meters back, approaching the animal every 15 minutes. Using clear glass tubes or collection nets, they collect all flies that land on the ox's lower limbs, flanks, or belly.",
          "The captured specimens are quickly labeled and taken to field laboratories (like Lusulu) where they are dissected to determine sex, age, reproductive status, and checked under microscopes for live trypanosomes to compute infection rates."
        ]
      }
    ]
  },
  {
    id: "manscreen",
    title: "8. Man Screen Surveys: Active Field Transact Mapping",
    subtitle: "Walking the mopane belts on foot to census wild fly populations.",
    badge: "08. Man Screen",
    sections: [
      {
        heading: "Sustained Survey Protocols & Collection Procedures",
        paragraphs: [
          "The Man Screen survey is an active visual tracking mechanism conducted directly along forest trails. The team consists of two field assistants:",
          "1. Screen Carrier: Walks forward holding a 1m x 1m rigid, non-reflective black or royal blue fabric screen held at waist level. The motion of the screen simulates a large animal or herd moving through dense bush.",
          "2. Net Operator: Walks immediately behind the screen carrier. As hungry visual hunters (G. morsitans) are drawn to the moving silhouette and land on the screen, the operator uses a lightweight mesh hand net, scooping up the resting flies."
        ]
      },
      {
        heading: "Research Value & Operational Integration",
        paragraphs: [
          "This technique allows field assistants to rapidly cross rugged terrain completely inaccessible to vehicles or oxen, generating clear, repeatable density metrics before large targets are deployed. It is the core day-to-day work of the field crew at Lusulu Starion."
        ]
      }
    ]
  },
  {
    id: "mapping",
    title: "9. GPS & GIS Mapping: Modern Spatial Intelligence",
    subtitle: "Using telemetry, satellites, and map models to track vector belts.",
    badge: "09. GPS/GIS",
    sections: [
      {
        heading: "Mapping Fly Belts & Wildlife-Livestock Confluences",
        paragraphs: [
          "Modern tsetse suppression uses Geographic Information Systems (GIS) and global satellite networks to plan operations:",
          "Target Coordination: Every single deployed target's GPS coordinate is logged into digital maps. This lets officers track target densities and identify protection gaps along borders.",
          "Vector Modeling: Satellites track forest greenness, soil moisture, and temperatures. Computers analyze this data to predict fly breeding spots and direct ground spray teams."
        ]
      },
      {
        heading: "Historical Distribution vs. Climate Change Risk",
        paragraphs: [
          "Historic mapping has saved millions of livestock in Zimbabwe. However, climate maps show that as low basins grow hotter under climate change and exceed tsetse thermal limits, fly populations may decline there, while migrating higher up into the cooler plateau regions of Zimbabwe."
        ]
      }
    ]
  },
  {
    id: "ecology",
    title: "10. Wildlife Ecology: Host Reservoir Relationships",
    subtitle: "The intricate ecological link between wild game, hosts, and domestic cattle.",
    badge: "10. Ecology",
    sections: [
      {
        heading: "Reservoir Hosts: Sucking without Sickness",
        paragraphs: [
          "Tsetse flies evolved alongside Africa's unique wildlife over millions of years. Deep-game wild animals (buffalo, kudu, warthog, bushbuck, and elephant) act as natural reservoir hosts:",
          "Co-Evolutionary Balance: Wild game can carry high counts of Trypanosoma congolense or vivax in their bloodstreams without showing any symptoms of illness.",
          "Cattle Vulnerability: When tsetse flies feed on these wild animals, ingest the parasites, and fly across borders to feed on communal cattle herds, they inject the parasites into a highly vulnerable host, triggering rapid, fatal Nagana."
        ]
      },
      {
        heading: "Host Preference Profiles",
        paragraphs: [
          "Glossina morsitans has strong, specific host preferences. They feed heavily on warthogs, bushbuck, and kudu. Glossina pallidipes deeply prefers buffalo and elephants, tracking heavy herd scents across deep sandstone valleys."
        ]
      }
    ]
  }
];

export const FIELD_TECHNOLOGIES: FieldTech[] = [
  {
    id: "manscreen",
    name: "Man Screen Surveys",
    category: "Survey",
    tagline: "Active daytime fly collection and density assessment.",
    specification: "Double operator walking survey with blue/black textile panels.",
    mechanism: "One field officer walks with a 1m x 1m stretched black or royal blue cloth on a lightweight frame. The second operator walks close behind. Tsetse fly visual hunters are attracted to the blue/black silhouette motion. Captured flies are caught with mesh sweep nets as they rest on or circle the fabric.",
    application: "Used to assess immediate species composition, sex-ratio, and live density. Essential for mapping out fly distribution margins before deploying massive target programs.",
    operationalDetails: [
      "Operated at specific times (usually early morning and mid-afternoon transition).",
      "Field teams record GPS coordinates of every capture step to feed GIS maps.",
      "Requires rapid reflexes to scoop incoming Glossina, avoiding bait interference."
    ],
    visualModelType: "manscreen"
  },
  {
    id: "baitox",
    name: "Bait Ox Surveys",
    category: "Survey",
    tagline: "Unbiased biological host-attraction indexing.",
    specification: "Stationary live ox visual and olfactory scent assay.",
    mechanism: "A calm, habituated local ox is placed in a shaded woodland Clearing. Experienced field handlers stands 5-10 meters away, approaching the animal every 15 minutes to collect landing flies off the limbs, flank, and underbelly using clear tubes or hand nets.",
    application: "Provides the gold standard for measuring real host-biting rates, natural contact frequencies, and collecting uninjured flies to check under microscopes for trypanosomes.",
    operationalDetails: [
      "Simulates native farm grazing conditions directly.",
      "Counts landing coordinates on the animal (tsetse flies heavily prefer lower legs).",
      "Offers raw physiological data about feeding readiness in the wild community."
    ],
    visualModelType: "baitox"
  },
  {
    id: "biconical",
    name: "Biconical Trap (Challier-Laveissière)",
    category: "Trap",
    tagline: "The absolute standard for global surveillance.",
    specification: "Omnidirectional dual-cone design, blue and black cotton-mesh.",
    mechanism: "Utilizes a split vertical cone arrangement. The lower section features four dark, segmented royal blue visual attraction panels that guide flies inward into shadow tunnels. Seeking light, the flies fly upward through a central collar into a transparent upper cone, becoming trapped inside an overhead plastic collection bottle.",
    application: "Installed across sentinel riverbeds and savannah corridors for long-term population density tracking.",
    operationalDetails: [
      "Does not use chemical insecticides, allowing live specimen collection.",
      "Provides reliable, weather-hardy long-term surveillance data.",
      "Highly responsive for Riverine subgenera, but effectively used as a control standard in Savannah groupings."
    ],
    visualModelType: "biconical"
  },
  {
    id: "epsilon",
    name: "Epsilon Trap",
    category: "Trap",
    tagline: "The thicket specialist, optimized for G. pallidipes.",
    specification: "Slanted flat-cloth panel trap resembling a geometric inverted 'E'.",
    mechanism: "Utilizes a series of angled royal blue fabric panels flanking a dark pocket. Flies drawn by visual silhouettes and scents fly around the target area, try to land inside the high-contrast central black panel, miss, tumble upward into a clear canopy net funnel, and progress into a collection cup.",
    application: "Primarily deployed in dense riverine thickets, sandstone gorges, and rugged terrain where G. pallidipes seeks refuge during hot dry seasons.",
    operationalDetails: [
      "Calibrated specifically to suit the erratic swooping flight pattern of Glossina pallidipes.",
      "Usually baited with acetone or phenols to maximize draw distance.",
      "Engineered to remain stable even inside windy corridors."
    ],
    visualModelType: "epsilon"
  },
  {
    id: "ngu",
    name: "NGU Trap",
    category: "Trap",
    tagline: "The lightweight savannah game changer.",
    specification: "Open-sided blue-black fabric tent with a netted canopy.",
    mechanism: "Specifically designed for savannah tsetse. It features a horizontal black cloth panel suspended close to the ground, surrounded by two royal blue wings and covered by a clear mosquito netting roof. Flies flocking to the long low dark body fly underneath, hover, and are funneled up into the top collector.",
    application: "Widely used for community-led suppression programs due to its incredibly cheap, easy-to-construct nature and high capture efficiency for G. morsitans.",
    operationalDetails: [
      "Extremely lightweight and folds flat for easy forest portage.",
      "Visual geometry simulates the horizontal low silhouette of resting warthogs.",
      "Possesses very high catchment scores per unit expenditure."
    ],
    visualModelType: "ngu"
  },
  {
    id: "targets",
    name: "Odour-Baited Targets",
    category: "Target",
    tagline: "Active community defensive wall and primary suppression tool.",
    specification: "1m x 1m heavy blue/black visual screen treated with Deltamethrin.",
    mechanism: "Large canvas sheets combining bright royal blue panels (highly attractive wavelength) with flanking black borders. Baited with slow-release plastic bottles emitting cow breath chemicals (octenol, acetone, 4-methylphenol). Scent draws them from downwind; flies collide with the blue visually or land on the high-contrast black border. Ground contact delivers a lethal deltamethrin microdose to their tarsal claws.",
    application: "Zimbabwe's primary tool for creating permanent physical fly-suppression barriers along thousands of kilometers of wilderness-farmland interfaces.",
    operationalDetails: [
      "Can clear fly populations with less than 4 targets deployed per square kilometer.",
      "Entirely passive, eco-friendly, and target-specific compared to broad forest spraying.",
      "Target fabrics are regularly resprayed and cleared of surrounding weed canopy."
    ],
    visualModelType: "target"
  },
  {
    id: "itc",
    name: "Insecticide-Treated Cattle (ITC)",
    category: "Target",
    tagline: "Turning communal herds into mobile traps.",
    specification: "Dipping or pour-on pyrenoid treatment on domestic livestock.",
    mechanism: "Cattle are treated periodically with synthetic pyrethroids (such as deltamethrin or flumethrin), either through communal dip-tanks or modern pour-on formulations applied along the animal's spine. The chemical remains active in the hairs. When tsetse flies land on the cow to feed, they receive a lethal dose of insecticide before they can feed or transmit trypanosomes.",
    application: "Extremely useful in livestock-heavy farming community boundaries to clean up encroaching savannah vectors.",
    operationalDetails: [
      "Provides dual-action protection: kills tsetse flies AND ticks simultaneously.",
      "Farming communities participate directly in vector eradication.",
      "Significantly cheaper than establishing synthetic target grids in highly settled areas."
    ],
    visualModelType: "itc"
  },
  {
    id: "sit",
    name: "Sterile Insect Technique (SIT)",
    category: "Genetics",
    tagline: "Advanced genetic birth-control for total eradication.",
    specification: "Gamma-irradiated mass-reared sterile male release.",
    mechanism: "Millions of male tsetse flies are reared in highly specialized insectaries and exposed to safe, low-dose gamma radiation to sterilize their sperm. These sterile males are released via aircraft over defined ecosystems. When they seek out and mate with wild female flies, the females are unable to produce offspring. Due to their strict viviparous birthrate (one offspring per 10 days), wild populations collapse rapidly.",
    application: "Deployed as the final clean-up phase after targets have suppressed populations down to extremely low sentinel limits.",
    operationalDetails: [
      "Part of the Area-Wide Integrated Pest Management (AW-IPM) framework.",
      "Requires meticulous rearing and aerial logistics support.",
      "Completely non-chemical, sustainable, and environmentally pure."
    ],
    visualModelType: "sit"
  }
];

export const STATIONS: StationProfile[] = [
  {
    name: "Lusulu Tsetse Control Station",
    type: "Operational Field Front-Line",
    location: "Binga District, Matabeleland North, Zimbabwe",
    coordinates: "18.0672° S, 27.8183° E",
    altitude: "1,100 meters (Cool Plateau)",
    landscape: "Rugged mopane forest and sandstone valley hills.",
    controlHistory: "Established to block flies jumping from Chizarira into farming sectors.",
    details: [
      "Lusulu is a legendary frontline station situated on the boundary of Chizarira sandstone gorge and dry crop zones.",
      "Field teams maintain grids of over 1,500 active blue targets across remote hills.",
      "Protects communal draft animals and crop fields from savanna infection corridors."
    ],
    importance: "Active frontline defense preventing Trypanosomiasis encroachment."
  },
  {
    name: "Rekomitjie Research Station",
    type: "World-Renowned Scientific Field Lab",
    location: "Mana Pools National Park, Zambezi Valley, Zimbabwe",
    coordinates: "16.1436° S, 29.4183° E",
    altitude: "500 meters (Hot Basin)",
    landscape: "Alluvial river terraces, mopane giants, dense dry thickets.",
    controlHistory: "Founded in 1959. Hub for Glyn Vale and Stephen Torr's odor target research.",
    details: [
      "Birthplace of modern global target technology. Discovered that tsetse fly eyes heavily prefer royal blue over yellow/green.",
      "Hosts the world's most detailed tsetse biology and climate databases.",
      "Conducts trials on temperature-related population collapses and high upland shifts."
    ],
    importance: "The scientific heart of tsetse and livestock vector research worldwide."
  },
  {
    name: "Binga District Station",
    type: "District Coordination Office",
    location: "Binga Centre, Lake Kariba, Matabeleland North",
    coordinates: "17.6203° S, 27.3411° E",
    altitude: "620 meters",
    landscape: "Sandy lakeshore terraces, dry scrub savannah.",
    controlHistory: "Manages cattle dipping services, pour-on campaigns, and community awareness.",
    importance: "Coordination node for BaTonga communities and communal livestock assets.",
    details: [
      "Coordinates emergency tsetse survey traps during regional livestock outbreaks.",
      "Encourages local herdsmen to participate in dipping cattle to destroy fly vectors.",
      "Partners directly with safari teams to log tsetse populations along park paths."
    ]
  },
  {
    name: "Kariba Station",
    type: "Regional Support Node",
    location: "Kariba Heights, Mashonaland West",
    coordinates: "16.5167° S, 28.8000° E",
    altitude: "780 meters",
    landscape: "Escarpment hills directly looking over the Kariba Dam wall.",
    controlHistory: "Provides watercraft support for shoreline targets and lake mapping.",
    importance: "Logistical command center for the Zambezi shoreline boundary.",
    details: [
      "Deploys surveillance traps on the remote islands (spurwing, charara) of Lake Kariba.",
      "Keeps watch over fishing boats that might transport flies across the water.",
      "Saves livestock along the lakeshore from sudden Nagana."
    ]
  },
  {
    name: "Mola Regional Base",
    type: "Communal Field Sentinel",
    location: "Mola Communal Lands, Nyaminyami District",
    coordinates: "17.1512° S, 28.4520° E",
    altitude: "850 meters",
    landscape: "Dense dry valley thicket, wilderness forest fringes.",
    controlHistory: "Formed to manage target barrier networks near Matusadona National Park.",
    importance: "Key local sentinel defending remote Nyaminyami smallholders.",
    details: [
      "Maintains thick visual target barriers on the edge of the game park.",
      "Staff work closely with communal headmen to keep visual targets safe from cattle.",
      "Conducts regular man-screen walks to check if flies are moving into farming zones."
    ]
  },
  {
    name: "Negande Station",
    type: "Front-Line Frontier Node",
    location: "Negande Outpost, Mashonaland West",
    coordinates: "16.9830° S, 28.3120° E",
    altitude: "920 meters",
    landscape: "Rugged escarpment passes, deep rocky dry stream beds.",
    controlHistory: "Handles targets along rough sandstone valleys.",
    importance: "Closes the gap between Omay wilderness and Kariba communal cattle herds.",
    details: [
      "Teams operate in roadless hills, carrying targets on foot over sandstone rocks.",
      "Saves rural breeding cows from wasting disease.",
      "Monitors Glossina pallidipes hidden inside deep river gorges."
    ]
  },
  {
    name: "Musampakaruma Post",
    type: "Seasonal Patrol Station",
    location: "Musampakaruma Communal Area",
    coordinates: "17.0210° S, 28.5810° E",
    altitude: "890 meters",
    landscape: "Flat mopane bushland, mud silt river banks.",
    controlHistory: "Sustains seasonal suppression targets after rainy dispersal phases.",
    importance: "Strategic vector defense post inside Omay tribal boundaries.",
    details: [
      "Operates temporary Epsilon traps to check fly numbers.",
      "Helps farmers dip draft oxen to stop disease.",
      "Collects valuable fly records to improve overall GIS forecasting."
    ]
  },
  {
    name: "Makuti Elevation Pass",
    type: "High-Altitude Sentinel",
    location: "Makuti Escarpment, Mashonaland West",
    coordinates: "16.3167° S, 29.2500° E",
    altitude: "1,200 meters (Cool Plateaux)",
    landscape: "Moist highlands, thick Miombo forest canopies.",
    controlHistory: "Acts as a geographic check-point to stop flies climbing up the plateau.",
    importance: "Critical high-altitude entry node blocking flies from Harare highway.",
    details: [
      "Monitors vehicle traffic along the main highway to catch hitchhiking flies.",
      "Studies climate change to see if higher temperatures are helping flies move up.",
      "Ensures the highland farming plateau remains completely tsetse-free."
    ]
  },
  {
    name: "Chirundu Border Station",
    type: "Border Control Office & Quarantine",
    location: "Chirundu Village, Zambezi River Border",
    coordinates: "16.0333° S, 28.8500° E",
    altitude: "380 meters (Extremely Hot Valley Floor)",
    landscape: "Broad hot Zambezi silt sandbeds, river acacia.",
    controlHistory: "Created to stop vector movement between Zimbabwe and Zambia.",
    importance: "International frontier vector management and livestock checkpoint.",
    details: [
      "Deploys insecticide barriers around cross-border truck terminals.",
      "Runs insect counts along heavy wildlife tracks near tourist camps.",
      "Provides rapid testing for livestock being transported across borders."
    ]
  },
  {
    name: "Kanyemba Frontier",
    type: "Tri-Border Coordination Node",
    location: "Kanyemba, Zambezi River, Mbire District",
    coordinates: "15.6167° S, 30.3833° E",
    altitude: "340 meters (Extremely Hot, Remote)",
    landscape: "Humid river forests, palm groves, wild marshes.",
    controlHistory: "Sustains insecticide barriers where Zimbabwe, Zambia, and Mozambique meet.",
    importance: "Remote border post blocking fly migration down the Zambezi river.",
    details: [
      "Maintains thick networks of protective targets in dense river vegetation.",
      "Staff travel by boat through dangerous river pools to service barriers.",
      "Studies cross-border sleeping sickness hazards with neighboring countries."
    ]
  },
  {
    name: "Mbire Station",
    type: "District Veterinary Command",
    location: "Mbire District Centre, Mashonaland Central",
    coordinates: "16.1200° S, 30.7500° E",
    altitude: "410 meters",
    landscape: "Flat, dry silty dambo floodplains, thorny thickets.",
    controlHistory: "Manages massive target barriers protecting Mbire cotton farms.",
    importance: "Secures livestock health and plowing power in cotton farming zones.",
    details: [
      "Looks after major target barriers in dense, dry brushlands.",
      "Monitors Glossina morsitans moving out of wild areas during rains.",
      "Provides free training to local farmers on animal health and tsetse biology."
    ]
  },
  {
    name: "Doma Regional Post",
    type: "Commercial Buffer Sentinel",
    location: "Doma Wilderness Interface, Mhangura",
    coordinates: "16.4800° S, 30.1500° E",
    altitude: "1,150 meters",
    landscape: "Rolling grass hills, upland commercial farms.",
    controlHistory: "Formed to protect major commercial cattle breeding zones.",
    importance: "Protects prime agricultural cattle herds in Mashonaland Central.",
    details: [
      "Runs trap surveys across commercial farm boundaries.",
      "Applies insecticide pour-ons to sentinel herds in buffer zones.",
      "Tracks weather changes to predict fly population movements."
    ]
  },
  {
    name: "Kazangarare Buffer",
    type: "Communal Buffer Base",
    location: "Kazangarare, Hurungwe District",
    coordinates: "16.1500° S, 29.8500° E",
    altitude: "980 meters",
    landscape: "Dry woodland savanna with intensive smallholder fields.",
    controlHistory: "Formed to protect communal cattle from flies coming from Chewore.",
    importance: "Ensures safety of smallholder agricultural herds in Hurungwe.",
    details: [
      "Operates target lines to block flies leaving the Chewore Wilderness.",
      "Helps run community dipping programs to kill flies on cows directly.",
      "Researches infection rates in wild flies collected from local traps."
    ]
  },
  {
    name: "Tashinga Ranger Base",
    type: "Wildlife Station Joint-Sentinel",
    location: "Tashinga, Matusadona National Park",
    coordinates: "16.8202° S, 28.4811° E",
    altitude: "510 meters",
    landscape: "Acacia shorelines, steep mountain slopes falling into Lake Kariba.",
    controlHistory: "Operated in partnership with National Parks to monitor wilderness fly counts.",
    importance: "Key deep-wilderness monitoring base inside Matusadona National Park.",
    details: [
      "Maintains the park's surveillance traps to track natural fly population trends.",
      "Coordinates with wildlife rangers to log fly populations along elephant trails.",
      "Studies how the movement of large wildlife influences fly locations."
    ]
  },
  {
    name: "Kasvisva Post",
    type: "Frontier Boundary Oupost",
    location: "Kasvisva Communal Border, Gokwe North",
    coordinates: "17.4812° S, 28.1214° E",
    altitude: "1,050 meters",
    landscape: "Sandy plateau hills, dense acacia thicket zones.",
    controlHistory: "Manages targets protecting the Gokwe North agricultural border.",
    importance: "Shields Gokwe's highly productive cotton and grain valleys.",
    details: [
      "Services target barriers in dense acacia brushwood.",
      "Runs regular surveys to detect fly encroachments early.",
      "Educates local cotton growers on tsetse control and animal safety."
    ]
  }
];

export const TOURISM_SPOTS: TourismSpot[] = [
  {
    id: "lake-kariba",
    name: "Lake Kariba",
    tagline: "The world's largest man-made reservoir by volume.",
    description: "An absolute inland sea created by damming the roaring Zambezi River. It is a stunning wildlife sanctuary, famous for its glowing orange sunsets, golden tiger fish, and dead mopane trees rising from the dark water.",
    ecologicalInfo: "Provides an immense water source that shapes local weather. It supports elephants, crocodiles, hippos, and thousands of waterbirds. Tsetse control along its shores is crucial to ensure tourists can enjoy houseboat safaris safely.",
    culturalInfo: "Deeply connected to the BaTonga people, who lived in the Zambezi Valley for generations. They believe the river god, Nyaminyami, lives in these waters, and they maintain their traditional fishing culture.",
    historicalInfo: "Created in the late 1950s. The massive flooding required 'Operation Noah' led by Rupert Fothergill, which rescued over 5,000 wild animals as the rising waters turned hills into islands.",
    imageAlt: "Lake Kariba wilderness",
    coordinates: "16.95° S, 28.50° E"
  },
  {
    id: "kariba-dam",
    name: "Kariba Dam Wall",
    tagline: "A magnificent feat of modern engineering.",
    description: "A colossal concrete arch dam curving across the Karabe gorge. It stands 128 meters tall and controls the mighty Zambezi River, generating crucial clean electricity for both Zimbabwe and Zambia.",
    ecologicalInfo: "Controls river flow downstream, which heavily impacts Mana Pools and the Zambezi Delta. It requires careful management to mimic natural floods and preserve river ecosystems.",
    culturalInfo: "Symbolizes the merging of modern technology and ancient river spirits. Local legends say the building of the wall angered Nyaminyami, causing historic floods during construction.",
    historicalInfo: "Built between 1955 and 1959. Sadly, 86 workers lost their lives during its dangerous construction. Their bodies are entombed inside the wall's concrete structure.",
    imageAlt: "Kariba Dam Wall",
    coordinates: "16.52° S, 28.76° E"
  },
  {
    id: "binga",
    name: "Binga Village & Dunes",
    tagline: "The cultural heartland of the BaTonga.",
    description: "A tranquil, remote settlement on Lake Kariba's sandy southern shore. Binga is famous for its natural hot springs, sandy beaches, beautiful wood-carvings, and traditional fishing boats.",
    ecologicalInfo: "Maintains a pristine sand-dune ecosystem, dry savannah forests, and hot mineral baths. It acts as a vital veterinary barrier protecting domestic livestock on the plateau.",
    culturalInfo: "The center of BaTonga heritage, famous for their handmade basket weaving, unique double-mouthed calabash pipes, distinctive musical styles, and rich, historic stories.",
    historicalInfo: "Established to relocate Tonga communities displaced by the flooding of Kariba Lake. It transformed them from valley farmers into lakeside fishermen.",
    imageAlt: "Binga Shoreline Tonga",
    coordinates: "17.62° S, 27.34° E"
  },
  {
    id: "mana-pools",
    name: "Mana Pools National Park",
    tagline: "UNESCO World Heritage floodplains.",
    description: "A wild, untouched park in the Zambezi Valley, famous for its four large pools created by the river's changing course. It features open woodlands with elephants standing tall on their hind legs to reach sweet tree pods.",
    ecologicalInfo: "Supports massive herds of buffalo, zebras, waterbucks, and major predators on rich floodplains. Home of Rekomitjie Research Station, where scientists study how changing temperatures affect flies.",
    culturalInfo: "Deeply appreciated as an ultimate untouched wilderness. It inspires artists, wildlife lovers, and conservationists from all over the world.",
    historicalInfo: "Declared a UNESCO World Heritage site in 1984. It remains completely natural, with no concrete structures or fences, preserving Africa's wild soul.",
    imageAlt: "Mana Pools National Park",
    coordinates: "15.75° S, 29.35° E"
  },
  {
    id: "matusadona",
    name: "Matusadona National Park",
    tagline: "Where rugged mountains meet the lake.",
    description: "A spectacular park combining the steep Zambezi Escarpment, deep wooded valleys, and flat grassy shorelines. It is a wild haven, famous for its rising elephant herds and rich birdlife.",
    ecologicalInfo: "An important sanctuary for endangered black rhinos and lions along the lake. Tsetse target barriers on its landward borders protect surrounding communal cattle herds from Nagana.",
    culturalInfo: "Derived from the Tonga word 'Matuzviadonha' (meaning falling dung) describing elephants negotiating the escarpment hills.",
    historicalInfo: "Formed as a direct result of Operation Noah's wildlife rescue efforts. It was declared a national park in 1975 to preserve the area's rich ecosystems.",
    imageAlt: "Matusadona flatlands",
    coordinates: "16.85° S, 28.52° E"
  },
  {
    id: "chizarira",
    name: "Chizarira National Park",
    tagline: "Zimbabwe's crown jewel of remote wilderness.",
    description: "A spectacular, remote park sitting high on the Zambezi Escarpment. It features massive sandstone canyons, rugged cliffs, and deep valleys looking over the Zambezi floor.",
    ecologicalInfo: "An important, wild water catcher with dense springs and hidden river gorges. Tsetse fly surveillance at nearby Lusulu Station helps manage active fly count barriers along the park borders.",
    culturalInfo: "The Tonga word 'Chijalila' describes a great barrier mountain range that isolates the warm valley from the cooler plateau.",
    historicalInfo: "Declared a national park in 1975. Its lack of roads and rugged cliffs make it a legendary destination for serious wilderness backpackers.",
    imageAlt: "Chizarira sandstone gorge",
    coordinates: "17.65° S, 27.85° E"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "What is the unique reproductive process of the Tsetse fly?",
    options: [
      "Adenotrophic Viviparity (Internal egg incubation and live larval birth)",
      "Anautogenous Oviparity (Laying thousands of eggs in swamp water)",
      "Parthenogenesis (Asexual reproduction without male fertilization)",
      "Hemimetabolous Budding (Releasing self-sufficient nymphs immediately)"
    ],
    answerIndex: 0,
    explanation: "Tsetse flies reproduce via Adenotrophic Viviparity. They nourish a single larva internally through a specialized uterine 'milk gland' and give live birth to a fully mature larva, which transforms into a pupa within 15 minutes."
  },
  {
    question: "What specific wavelength of color is most visually attractive to tsetse fly eyes?",
    options: [
      "Royal Blue (around 450nm)",
      "Bright Lime Green (around 520nm)",
      "Sunset Yellow (around 580nm)",
      "Hot Pink (around 500nm)"
    ],
    answerIndex: 0,
    explanation: "Research at Rekomitjie Station proved that tsetse fly compound eyes are highly sensitive to royal blue (approx 450nm) wavelengths. Choosing this color for targets and traps dramatically increases catch rates."
  },
  {
    question: "Which species of tsetse fly is known as the 'Thicket Lurker' and relies heavily on wind-borne host scents?",
    options: [
      "Glossina pallidipes",
      "Glossina morsitans morsitans",
      "Glossina palpalis",
      "Glossina fusca"
    ],
    answerIndex: 0,
    explanation: "Glossina pallidipes is the 'Thicket Lurker'. It is highly sensitive to heat and dry air, so it hides in deep sandstone gorges and thickets, relying on a sharp sense of smell to track host chemicals (acetone, phenols) blown by the wind."
  },
  {
    question: "What synthetic chemical is impregnated on blue-black targets to deliver a lethal dose to tsetse flies?",
    options: [
      "Deltamethrin",
      "DDT (Chlorinated Hydrocarbon)",
      "Malathion",
      "Glyphosate"
    ],
    answerIndex: 0,
    explanation: "Modern sustainable targets are impregnated with Deltamethrin, a safe and highly effective synthetic pyrethroid. When flies land on the cloth, contact with their feet delivers a rapid, lethal dose."
  },
  {
    question: "Which Zimbabwean research station is recognized as the world's birthplace of target system odor-baits?",
    options: [
      "Rekomitjie Research Station",
      "Lusulu Tsetse Control Station",
      "Chirundu Border Laboratories",
      "Matopos Veterinary Academy"
    ],
    answerIndex: 0,
    explanation: "Rekomitjie Research Station, founded inside Mana Pools in 1959, is the world's leading scientific test bed where Glyn Vale and Stephen Torr invented and tested odor-baited targets and traps."
  },
  {
    question: "How does Nagana (AAT) primarily affect rural smallholder farming in Zimbabwe?",
    options: [
      "It weakens and kills draft oxen, preventing farmers from plowing crops.",
      "It contaminates maize crops directly, making corn poisonous to eat.",
      "It causes dairy cows to produce salty milk that cannot be sold.",
      "It makes soil too acidic for planting seeds."
    ],
    answerIndex: 0,
    explanation: "Nagana causes progressive wasting and anemia in cattle. By weakening and killing draft oxen, it deprives smallholder farmers of animal traction, forcing them to cultivate crops with hand hoes, which severely limits harvest size."
  },
  {
    question: "What is the biological purpose of the Sterile Insect Technique (SIT)?",
    options: [
      "Releasing gamma-sterilized males to mate with wild females, crashing populations.",
      "Injecting flies with bacteria that stops them from carrying trypanosomes.",
      "Spraying forests with a chemical that makes female flies lose their wings.",
      "Using sound waves to confuse the flies' mating calls."
    ],
    answerIndex: 0,
    explanation: "SIT releases mass-reared male tsetse flies sterilized with safe gamma radiation. When they mate with wild females, no offspring can develop. Because of their naturally slow viviparous birthrate, populations collapse quickly."
  }
];

export const FLASHCARDS: Flashcard[] = [
  {
    front: "What are the three main subgenera of Tsetse flies?",
    back: "1. Savannah Group (Morsitans)\n2. Riverine Group (Palpalis)\n3. Forest Group (Fusca)",
    hint: "Think about where they live: open dry plains, riversides, or deep tropical woods."
  },
  {
    front: "What is the primary role of the jet black fabric panel on active targets?",
    back: "It triggers the fly's natural landing reflex, encouraging them to settle on the insecticide-treated fabric.",
    hint: "Blue attracts them from a distance, but they prefer landing on a specific high-contrast color."
  },
  {
    front: "Why are tsetse fly populations highly vulnerable to target suppression?",
    back: "Due to Adenotrophic Viviparity. Females produce only one larva every 9-11 days (only 6-12 offspring total in life). This low birthrate makes populations collapse rapidly when targeted.",
    hint: "They produce single offspring with heavy maternal investment, like mammals."
  },
  {
    front: "Which trypanosome parasite species causes acute sleeping sickness in humans in Southern Africa?",
    back: "Trypanosoma brucei rhodesiense",
    hint: "It is the acute subspecies common in East and Southern Africa's game regions."
  },
  {
    front: "What are the common chemical baits used to attract G. pallidipes over long distances?",
    back: "Acetone, Octenol (sweat-mimic), and Phenols (rumen breath chemicals).",
    hint: "These simulate the distinct breath and body odors of a wild host animal."
  },
  {
    front: "How does the Bait Ox survey help veterinary entomologists?",
    back: "It provides an unbiased biological control index of real fly landing/biting rates on live hosts under natural conditions.",
    hint: "It uses a calm, local animal inside a shaded clearing to count direct landings."
  }
];

export const RESEARCH_INDEX: ResearchPaper[] = [
  {
    authors: "Vale, G. A. & Torr, S. J.",
    year: "2004",
    title: "Development of bait technology to control tsetse flies in Africa",
    significance: "Invented odor targets loaded with host breath chemicals (acetone, phenols) combined with royal blue visual lures, decreasing overall savannah fly populations by over 95%.",
    journal: "Annual Review of Entomology"
  },
  {
    authors: "Torr, S. J., Mangwiro, T. N. & Hall, D. R.",
    year: "2006",
    title: "Visual and olfactory lures for tsetse flies: NGU and Epsilon progress in the Zambezi Basin",
    significance: "Introduced advanced cloth trap arrays containing synthetic sweat and cow-breath compounds to capture vectors cleanly for diagnostic blood tests.",
    journal: "Bulletin of Entomological Research"
  },
  {
    authors: "Lord, J. S. & Hargrove, J. W.",
    year: "2018",
    title: "Climate change and the decline of tsetse fly populations inside Rekomitjie Station, Zimbabwe",
    significance: "Documented the long-term impact of escalating valley temperatures on mortality, proving that high heat drives vector demographic stress.",
    journal: "PLOS Medicine"
  },
  {
    authors: "Buza, D. R.",
    year: "2026",
    title: "Zimbabwe Tsetse Knowledge Hub: Digital Museum & Vectors Suppression Systems",
    significance: "Compiled frontline field notes, Tonga historical records, Operation Noah archives, and 14 stations metrics into a curated educational hub.",
    journal: "Department of Veterinary Services Zimbabwe Curation Archives"
  }
];

export const GALLERY_ASSETS: GalleryAsset[] = [
  {
    id: "IMG-001",
    title: "The Savannah Ranger (Glossina morsitans morsitans)",
    category: "Vector Entomology",
    description: "Anatomical specimen displaying folded scissor wings: feeds mainly inside open woodlands and scrublands."
  },
  {
    id: "IMG-002",
    title: "The Thicket Lurker (Glossina pallidipes)",
    category: "Vector Entomology",
    description: "Specimen highlighting sensitive scent receptors: retreats deep into shaded valleys during dry seasons."
  },
  {
    id: "IMG-003",
    title: "Community NGU Trap installation",
    category: "Suppression Technologies",
    description: "Lightweight cost-effective trap simulating bovine shadows, designed to support communal smallholder cattle."
  },
  {
    id: "IMG-004",
    title: "Epsilon Trap Field Placement",
    category: "Suppression Technologies",
    description: "Slanted black and blue canvas trap: highly efficient visual lure targeting G. pallidipes thicket flyers."
  },
  {
    id: "IMG-005",
    title: "Insecticide-Treated Target Barrier",
    category: "Suppression Technologies",
    description: "Blue-black deltamethrin-infused cloth panel line situated near game parks to intercept vector bridge corridors."
  },
  {
    id: "IMG-006",
    title: "Glossina Dissection & Glands Diagnostic",
    category: "Field Operations",
    description: "Stained slide from Rekomitjie Research Station showing Trypanosoma congolense multiplying in salivary systems."
  },
  {
    id: "IMG-007",
    title: "Reservoir Hosts: Cape Buffalo (Syncerus caffer)",
    category: "Wildlife Interface",
    description: "Natural vector host carrying parasite vectors without falling sick, highlighting the forest reservoir ecology."
  },
  {
    id: "IMG-008",
    title: "Chizarira Sandstone Escarpment Gorges",
    category: "Landscape Context",
    description: "Climatic dry-season retreat valleys for pallidipes flies: isolated wilderness bordering Binga control sectors."
  }
];


