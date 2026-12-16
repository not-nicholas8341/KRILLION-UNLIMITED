// Original prompts and editorial rarity bands. See docs/science-sources.md.
globalThis.DIVE_BANK.push(
  {
    id: "science-elements", group: "science", topic: "Chemistry", family: "elements",
    prompt: "Name an element on the periodic table.",
    tiers: [
      "Oxygen~O|Hydrogen~H|Carbon~C|Gold~Au|Helium~He|Iron~Fe|Silver~Ag|Nitrogen~N",
      "Neon~Ne|Calcium~Ca|Sodium~Na|Potassium~K|Uranium~U|Chlorine~Cl|Magnesium~Mg|Mercury~Hg~Quicksilver|Lead~Pb|Aluminum~Al~Aluminium|Copper~Cu|Lithium~Li|Zinc~Zn|Sulfur~S~Sulphur|Silicon~Si|Titanium~Ti|Platinum~Pt",
      "Argon~Ar|Nickel~Ni|Arsenic~As|Boron~B|Beryllium~Be|Xenon~Xe|Krypton~Kr|Radon~Rn|Fluorine~F|Bromine~Br|Phosphorus~P|Cobalt~Co|Iodine~I|Tin~Sn|Radium~Ra|Plutonium~Pu|Oganesson~Og|Tungsten~W~Wolfram|Chromium~Cr|Barium~Ba|Francium~Fr|Einsteinium~Es|Manganese~Mn|Gallium~Ga|Selenium~Se|Palladium~Pd|Polonium~Po|Cesium~Cs~Caesium",
      "Scandium~Sc|Vanadium~V|Germanium~Ge|Rubidium~Rb|Strontium~Sr|Zirconium~Zr|Molybdenum~Mo|Technetium~Tc|Cadmium~Cd|Antimony~Sb|Tellurium~Te|Lanthanum~La|Neodymium~Nd|Iridium~Ir|Bismuth~Bi|Osmium~Os|Astatine~At|Thorium~Th|Neptunium~Np|Californium~Cf|Americium~Am|Curium~Cm|Europium~Eu|Berkelium~Bk|Nobelium~No|Fermium~Fm|Rutherfordium~Rf|Tennessine~Ts|Yttrium~Y|Ytterbium~Yb|Rhodium~Rh|Hafnium~Hf|Tantalum~Ta|Indium~In|Cerium~Ce|Copernicium~Cn",
      "Niobium~Nb|Ruthenium~Ru|Praseodymium~Pr|Promethium~Pm|Samarium~Sm|Gadolinium~Gd|Terbium~Tb|Dysprosium~Dy|Holmium~Ho|Erbium~Er|Thulium~Tm|Lutetium~Lu|Rhenium~Re|Thallium~Tl|Actinium~Ac|Protactinium~Pa|Bohrium~Bh|Meitnerium~Mt|Mendelevium~Md|Lawrencium~Lr|Dubnium~Db|Seaborgium~Sg|Hassium~Hs|Darmstadtium~Ds|Roentgenium~Rg|Nihonium~Nh|Flerovium~Fl|Moscovium~Mc|Livermorium~Lv"
    ]
  },
  {
    id: "science-prefix", group: "science", topic: "Measurement", family: "measurement",
    prompt: "Spell out a metric prefix.",
    tiers: [
      "Kilo|Centi|Milli",
      "Mega|Micro|Nano|Giga",
      "Deci|Tera|Pico|Deca~Deka|Hecto",
      "Peta|Exa|Femto|Atto|Zetta|Yotta",
      "Yocto|Zepto|Ronto|Quecto|Ronna|Quetta"
    ]
  },
  {
    id: "science-primes", group: "science", topic: "Math", family: "numbers",
    prompt: "Name a prime number below 100.",
    tiers: [
      "2~two|3~three|5~five|7~seven",
      "11~eleven|13~thirteen|17~seventeen|19~nineteen|23~twenty three",
      "29~twenty nine|31~thirty one|37~thirty seven|41~forty one|47~forty seven|97~ninety seven",
      "43~forty three|53~fifty three|61~sixty one|67~sixty seven|73~seventy three|89~eighty nine",
      "59~fifty nine|71~seventy one|79~seventy nine|83~eighty three"
    ]
  },
  {
    id: "science-greek", group: "science", topic: "Symbols", family: "symbols",
    prompt: "Name a letter in the modern Greek alphabet.",
    tiers: [
      "Alpha~α|Beta~β|Pi~π|Omega~ω",
      "Gamma~γ|Delta~δ|Sigma~σ~ς|Theta~θ|Zeta~ζ",
      "Epsilon~ε|Lambda~λ~Lamda|Mu~μ|Phi~φ|Kappa~κ|Omicron~ο",
      "Rho~ρ|Tau~τ|Psi~ψ|Chi~χ|Iota~ι",
      "Eta~η|Nu~ν|Xi~ξ|Upsilon~υ~Ypsilon"
    ]
  },
  {
    id: "science-planets", group: "science", topic: "Astronomy", family: "solar-system",
    prompt: "Name a planet or official dwarf planet in our solar system.",
    tiers: [
      "Earth~the Earth~Terra~Planet Earth|Mars|Jupiter",
      "Saturn|Venus|Mercury|Pluto",
      "Neptune|Uranus",
      "Ceres|Eris",
      "Haumea|Makemake"
    ]
  },
  {
    id: "science-satellites", group: "science", topic: "Astronomy", family: "solar-system",
    prompt: "Name a moon in our solar system over 1,000 km across.",
    tiers: [
      "The Moon~Moon~Luna~Earth’s moon~Earth moon",
      "Titan|Europa|Ganymede",
      "Io|Triton|Callisto|Charon",
      "Titania|Oberon|Rhea|Ariel|Iapetus",
      "Dione|Tethys|Umbriel"
    ]
  },
  {
    id: "science-moonwalk", group: "science", topic: "Spaceflight", family: "lunar",
    prompt: "Name an Apollo astronaut who walked on the Moon.",
    tiers: [
      "Neil Armstrong~Armstrong~Neil A Armstrong~Neil Alden Armstrong|Buzz Aldrin~Aldrin~Edwin Aldrin~Edwin Buzz Aldrin~Edwin Eugene Aldrin~Edwin Aldrin Jr~Buzz",
      "Alan Shepard~Shepard~Alan B Shepard~Alan Shepard Jr~Alan B Shepard Jr~Alan Bartlett Shepard~Alan Bartlett Shepard Jr|Gene Cernan~Cernan~Eugene Cernan~Eugene A Cernan~Eugene Andrew Cernan~Gene A Cernan",
      "Pete Conrad~Conrad~Charles Conrad~Charles Conrad Jr~Charles Pete Conrad~Pete Conrad Jr|John Young~Young~John W Young~John Watts Young|Harrison Schmitt~Schmitt~Harrison H Schmitt~Jack Schmitt~Harrison Jack Schmitt~Harrison Hagan Schmitt",
      "Alan Bean~Bean~Al Bean~Alan L Bean~Alan LaVern Bean|David Scott~Scott~Dave Scott~David R Scott~David Randolph Scott|Charles Duke~Charlie Duke~Duke~Charles M Duke~Charles M Duke Jr~Charles Moss Duke~Charles Moss Duke Jr~Charles Duke Jr",
      "James Irwin~Irwin~Jim Irwin~James B Irwin~James Benson Irwin|Edgar Mitchell~Mitchell~Ed Mitchell~Edgar D Mitchell~Edgar Dean Mitchell"
    ]
  },
  {
    id: "science-phases", group: "science", topic: "Astronomy", family: "lunar",
    prompt: "Name one of the eight phases of the Moon.",
    tiers: [
      "Full moon~full",
      "New moon~new",
      "First quarter~first quarter moon~1st quarter~1st quarter moon|Last quarter~last quarter moon~third quarter~third quarter moon~3rd quarter~3rd quarter moon",
      "Waxing crescent~waxing crescent moon|Waning crescent~waning crescent moon",
      "Waxing gibbous~waxing gibbous moon|Waning gibbous~waning gibbous moon"
    ]
  },
  {
    id: "science-constellations", group: "science", topic: "Astronomy", family: "zodiac",
    prompt: "Name one of the 88 official constellations.",
    tiers: [
      "Orion~Hunter~The hunter|Ursa Major~Great Bear~Big Bear~The Great Bear|Ursa Minor~Little Bear~Small Bear~The Little Bear|Leo~Lion",
      "Cassiopeia~Queen of Ethiopia|Andromeda~Princess of Ethiopia|Gemini~Twins|Taurus~Bull|Cancer~Crab|Aries~Ram|Virgo~Virgin~Maiden|Scorpius~Scorpio~Scorpion|Aquarius~Water bearer|Libra~Scales~Balance|Sagittarius~Archer|Pisces~Fishes|Capricornus~Capricorn~Sea goat|Draco~Dragon",
      "Canis Major~Big dog~Great dog~Greater dog|Canis Minor~Little dog~Lesser dog|Hercules|Pegasus~Winged horse|Perseus|Cygnus~Swan|Phoenix|Lyra~Lyre~Harp|Hydra~Sea serpent|Centaurus~Centaur|Ophiuchus~Serpent bearer|Cetus~Whale~Sea monster|Crux~Southern Cross~The Southern Cross|Aquila~Eagle|Boötes~Herdsman",
      "Lynx|Lupus~Wolf|Lepus~Hare|Serpens~Serpent|Delphinus~Dolphin~Porpoise|Cepheus~King of Ethiopia|Eridanus~River|Corvus~Crow|Corona Borealis~Northern Crown|Carina~Keel|Auriga~Charioteer|Vela~Sails|Monoceros~Unicorn|Chamaeleon~Chameleon|Leo Minor~Little lion~Lesser lion|Dorado~Swordfish~Dolphinfish|Pavo~Peacock|Triangulum~Triangle|Hydrus~Water snake~Lesser water snake|Grus~Crane|Sculptor|Sagitta~Arrow|Ara~Altar|Puppis~Stern~Poop deck|Canes Venatici~Hunting dogs|Crater~Cup|Coma Berenices~Berenice’s hair|Camelopardalis~Giraffe|Corona Australis~Southern Crown~Corona Austrina",
      "Apus~Bird of paradise|Antlia~Air pump|Caelum~Graving tool~Chisel|Circinus~Compasses~Drawing compass|Columba~Dove|Equuleus~Little horse~Foal|Fornax~Furnace|Horologium~Clock|Indus~Indian|Lacerta~Lizard|Mensa~Table mountain|Microscopium~Microscope|Musca~Fly|Norma~Carpenter’s level~Carpenter’s square|Octans~Octant|Pictor~Easel~Painter|Piscis Austrinus~Southern fish|Pyxis~Compass~Mariner’s compass|Reticulum~Net~Reticle|Scutum~Shield|Sextans~Sextant|Telescopium~Telescope|Triangulum Australe~Southern triangle|Tucana~Toucan|Volans~Flying fish|Vulpecula~Fox~Little fox"
    ]
  },
  {
    id: "science-zodiac", group: "science", topic: "Astrology", family: "zodiac",
    prompt: "Name one of the 12 Western zodiac signs.",
    tiers: [
      "Leo~Lion|Aries~Ram|Gemini~Twins",
      "Scorpio~Scorpius~Scorpion|Taurus~Bull|Cancer~Crab",
      "Pisces~Fish~Fishes|Libra~Scales|Virgo~Maiden~Virgin",
      "Sagittarius~Archer|Aquarius~Water bearer",
      "Capricorn~Capricornus~Sea goat~Goat"
    ]
  },
  {
    id: "science-gems", group: "nature", topic: "Gemstones", family: "gems",
    prompt: "Name a birthstone on the American Gem Society list.",
    tiers: [
      "Diamond|Ruby|Emerald|Sapphire",
      "Amethyst|Opal|Pearl|Topaz|Aquamarine",
      "Turquoise|Garnet|Peridot|Moonstone",
      "Citrine|Tourmaline|Alexandrite|Bloodstone~Heliotrope|Zircon",
      "Sardonyx|Tanzanite|Spinel"
    ]
  },
  {
    id: "science-mohs", group: "nature", topic: "Geology", family: "gems",
    prompt: "Name one of the 10 minerals on the Mohs hardness scale.",
    tiers: [
      "Diamond",
      "Quartz|Talc",
      "Topaz|Gypsum|Calcite",
      "Corundum|Fluorite~Fluorspar",
      "Apatite|Orthoclase~Orthoclase feldspar"
    ]
  },
  {
    id: "science-clouds", group: "nature", topic: "Weather", family: "clouds",
    prompt: "Name one of the ten main cloud types.",
    tiers: [
      "Cumulus~Cu~Cumulus cloud~Cumulus clouds|Cirrus~Ci~Cirrus cloud~Cirrus clouds",
      "Stratus~St~Stratus cloud~Stratus clouds|Cumulonimbus~Cb~Cumulonimbus cloud~Cumulonimbus clouds",
      "Altocumulus~Ac~Altocumulus cloud~Altocumulus clouds|Stratocumulus~Sc~Stratocumulus cloud~Stratocumulus clouds",
      "Altostratus~As~Altostratus cloud~Altostratus clouds|Nimbostratus~Ns~Nimbostratus cloud~Nimbostratus clouds",
      "Cirrostratus~Cs~Cirrostratus cloud~Cirrostratus clouds|Cirrocumulus~Cc~Cirrocumulus cloud~Cirrocumulus clouds"
    ]
  },
  {
    id: "science-machines", group: "science", topic: "Physics", family: "machines",
    prompt: "Name one of the six classic simple machines.",
    tiers: [
      "Lever",
      "Pulley",
      "Inclined plane~Ramp~Incline|Wheel and axle",
      "Wedge",
      "Screw"
    ]
  },
  {
    id: "science-mac", group: "science", topic: "Technology", family: "computers",
    prompt: "Give the name of a Mac OS X or macOS release from 2001–2025.",
    tiers: [
      "Sonoma~macOS Sonoma~Mac OS X Sonoma~OS X Sonoma|Sequoia~macOS Sequoia~Mac OS X Sequoia~OS X Sequoia|Tahoe~macOS Tahoe~Mac OS X Tahoe~OS X Tahoe|Big Sur~macOS Big Sur~Mac OS X Big Sur~OS X Big Sur",
      "Ventura~macOS Ventura~Mac OS X Ventura~OS X Ventura|Monterey~macOS Monterey~Mac OS X Monterey~OS X Monterey|Catalina~macOS Catalina~Mac OS X Catalina~OS X Catalina|Mojave~macOS Mojave~Mac OS X Mojave~OS X Mojave|Sierra~macOS Sierra~Mac OS X Sierra~OS X Sierra",
      "High Sierra~macOS High Sierra~Mac OS X High Sierra~OS X High Sierra|Yosemite~macOS Yosemite~Mac OS X Yosemite~OS X Yosemite|El Capitan~macOS El Capitan~Mac OS X El Capitan~OS X El Capitan|Snow Leopard~macOS Snow Leopard~Mac OS X Snow Leopard~OS X Snow Leopard|Lion~macOS Lion~Mac OS X Lion~OS X Lion",
      "Leopard~macOS Leopard~Mac OS X Leopard~OS X Leopard|Tiger~macOS Tiger~Mac OS X Tiger~OS X Tiger|Cheetah~macOS Cheetah~Mac OS X Cheetah~OS X Cheetah|Mavericks~macOS Mavericks~Mac OS X Mavericks~OS X Mavericks|Mountain Lion~macOS Mountain Lion~Mac OS X Mountain Lion~OS X Mountain Lion",
      "Puma~macOS Puma~Mac OS X Puma~OS X Puma|Jaguar~macOS Jaguar~Mac OS X Jaguar~OS X Jaguar|Panther~macOS Panther~Mac OS X Panther~OS X Panther"
    ]
  },
  {
    id: "science-html", group: "science", topic: "Web design", family: "web",
    prompt: "Name a tag in the current HTML standard.",
    tiers: [
      "html|body|head|div|p|h1|img|a|button|title|br",
      "h2|h3|h4|h5|h6|script|span|link|ul|li|style|input|table|b|i|strong|header|footer|form|video|audio|section|main|ol|meta",
      "article|aside|nav|iframe|canvas|pre|code|label|textarea|select|option|em|td|tr|th|hr|u|s|address|sub|sup|small|time|data|picture|source|blockquote|q|mark|figure|summary|template|progress|dialog",
      "abbr|base|area|caption|object|embed|cite|dl|dt|dd|del|details|fieldset|legend|figcaption|map|menu|meter|noscript|search|thead|tbody|tfoot|col|ins|kbd|output|slot|track|var|ruby|datalist",
      "bdi|bdo|colgroup|dfn|hgroup|optgroup|rp|rt|samp|selectedcontent|wbr"
    ]
  },
  {
    id: "science-colors", group: "science", topic: "Web design", family: "web",
    prompt: "Name one of the 148 standard CSS color names.",
    tiers: [
      "red|blue|green|yellow|orange|purple|black|white|pink|brown|gray|grey",
      "aqua|cyan|lime|magenta|gold|teal|turquoise|navy|indigo|violet|maroon|silver|beige|tan|coral|olive|crimson|lavender|salmon|lightblue|darkblue|darkgreen|lightgreen|darkred|hotpink|skyblue|lightpink",
      "aquamarine|azure|chocolate|fuchsia|ivory|khaki|plum|mintcream|royalblue|snow|darkgray|darkgrey|darkorange|darkviolet|deeppink|deepskyblue|forestgreen|goldenrod|greenyellow|lightgray|lightgrey|lightyellow|limegreen|midnightblue|orchid|orangered|powderblue|rebeccapurple|seagreen|seashell|sienna|slateblue|steelblue|tomato|wheat|yellowgreen|blueviolet|chartreuse|aliceblue|firebrick|springgreen|peachpuff",
      "antiquewhite|bisque|blanchedalmond|cadetblue|cornflowerblue|cornsilk|darkcyan|darkgoldenrod|darkkhaki|darkmagenta|darkolivegreen|darkorchid|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|dimgray|dimgrey|dodgerblue|floralwhite|ghostwhite|honeydew|indianred|lavenderblush|lawngreen|lightcoral|lightcyan|lightsalmon|lightseagreen|lightskyblue|linen|mediumblue|mediumorchid|mediumpurple|palegreen|papayawhip|peru|rosybrown|saddlebrown|sandybrown|slategray|slategrey|thistle|whitesmoke",
      "burlywood|gainsboro|lemonchiffon|lightgoldenrodyellow|lightslategray|lightslategrey|lightsteelblue|mediumaquamarine|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|mistyrose|moccasin|navajowhite|oldlace|olivedrab|palegoldenrod|paleturquoise|palevioletred"
    ]
  },
  {
    id: "science-chinese-zodiac", group: "nature", topic: "Traditions", family: "zodiac",
    prompt: "Name an animal in the Chinese zodiac.",
    tiers: [
      "Dragon|Tiger",
      "Rat~Mouse|Snake|Horse",
      "Rabbit~Hare|Dog|Monkey",
      "Pig~Boar|Ox~Bull~Cow",
      "Goat~Sheep~Ram|Rooster~Chicken~Cock"
    ]
  },
  {
    id: "science-bears", group: "nature", topic: "Mammals", family: "wild-mammals",
    prompt: "Name one of the eight living bear species.",
    tiers: [
      "Polar bear~Polar~White bear~Ursus maritimus|Brown bear~Brown~Grizzly~Grizzly bear~Kodiak~Kodiak bear~Ursus arctos",
      "American black bear~Black bear~American black~North American black bear~Ursus americanus|Giant panda~Panda~Panda bear~Giant panda bear~Ailuropoda melanoleuca",
      "Sun bear~Sun~Malayan sun bear~Honey bear~Helarctos malayanus|Sloth bear~Sloth~Melursus ursinus",
      "Asiatic black bear~Asian black bear~Asian black~Asiatic black~Moon bear~Himalayan black bear~Ursus thibetanus",
      "Spectacled bear~Spectacled~Andean bear~Andean~Tremarctos ornatus"
    ]
  },
  {
    id: "science-turtles", group: "nature", topic: "Marine life", family: "marine",
    prompt: "Name one of the seven sea turtle species.",
    tiers: [
      "Green sea turtle~Green~Green turtle~Chelonia mydas",
      "Loggerhead sea turtle~Loggerhead~Loggerhead turtle~Caretta caretta|Leatherback sea turtle~Leatherback~Leatherback turtle~Dermochelys coriacea",
      "Hawksbill sea turtle~Hawksbill~Hawksbill turtle~Eretmochelys imbricata",
      "Olive ridley sea turtle~Olive ridley~Olive ridley turtle~Lepidochelys olivacea|Flatback sea turtle~Flatback~Flatback turtle~Australian flatback~Australian flatback turtle~Natator depressus",
      "Kemp’s ridley sea turtle~Kemp’s ridley~Kemp’s ridley turtle~Kemp ridley~Atlantic ridley~Lepidochelys kempii"
    ]
  },
  {
    id: "science-penguins", group: "nature", topic: "Birds", family: "birds",
    prompt: "Name a living species of penguin.",
    tiers: [
      "Emperor penguin~Emperor~Aptenodytes forsteri|King penguin~King~Aptenodytes patagonicus",
      "Adélie penguin~Adélie~Pygoscelis adeliae|Macaroni penguin~Macaroni~Eudyptes chrysolophus|Gentoo penguin~Gentoo~Pygoscelis papua",
      "African penguin~African~Jackass~Black footed~Cape~Spheniscus demersus~Jackass penguin~Black footed penguin~Cape penguin|Chinstrap penguin~Chinstrap~Pygoscelis antarcticus|Little penguin~Little~Little blue~Blue~Fairy~Kororā~Eudyptula minor~Australian little~Eudyptula novaehollandiae~Little blue penguin~Blue penguin~Fairy penguin~Kororā penguin~Australian little penguin|Galápagos penguin~Galápagos~Spheniscus mendiculus|Southern rockhopper penguin~Southern rockhopper~Rockhopper~Eudyptes chrysocome~Rockhopper penguin",
      "Humboldt penguin~Humboldt~Spheniscus humboldti|Magellanic penguin~Magellanic~Spheniscus magellanicus|Northern rockhopper penguin~Northern rockhopper~Moseley’s~Eudyptes moseleyi~Moseley’s penguin|Royal penguin~Royal~Eudyptes schlegeli|Yellow-eyed penguin~Yellow-eyed~Hoiho~Megadyptes antipodes~Hoiho penguin",
      "Snares penguin~Snares~Snares crested~Eudyptes robustus~Snares crested penguin|Fiordland penguin~Fiordland~Fiordland crested~Tawaki~Eudyptes pachyrhynchus~Fiordland crested penguin~Tawaki penguin|Erect-crested penguin~Erect-crested~Eudyptes sclateri"
    ]
  },
  {
    id: "science-wild-cats", group: "nature", topic: "Mammals", family: "wild-mammals",
    prompt: "Name a living species of wild cat.",
    tiers: [
      "Lion~Panthera leo~African lion~Asiatic lion|Tiger~Panthera tigris~Bengal tiger~Siberian tiger~Amur tiger~Sumatran tiger~White tiger~Malayan tiger|Leopard~Panthera pardus~Amur leopard~African leopard|Cheetah~Acinonyx jubatus|Jaguar~Panthera onca",
      "Puma~Puma concolor~Cougar~Mountain lion~Catamount~Florida panther|Snow leopard~Panthera uncia~Ounce|Bobcat~Lynx rufus|Ocelot~Leopardus pardalis|Canada lynx~Canadian lynx~Lynx canadensis",
      "Serval~Leptailurus serval|Caracal~Caracal caracal~Desert lynx|Clouded leopard~Neofelis nebulosa~Mainland clouded leopard|Eurasian lynx~Lynx lynx|Iberian lynx~Lynx pardinus~Spanish lynx|Pallas’s cat~Pallas cat~Manul~Otocolobus manul|Sand cat~Felis margarita~Sand dune cat|Fishing cat~Prionailurus viverrinus|Jaguarundi~Herpailurus yagouaroundi~Puma yagouaroundi",
      "Leopard cat~Prionailurus bengalensis~Asian leopard cat|Margay~Leopardus wiedii|Jungle cat~Felis chaus~Reed cat|Rusty-spotted cat~Prionailurus rubiginosus|Black-footed cat~Felis nigripes|European wildcat~Felis silvestris~Scottish wildcat|African wildcat~Afro Asiatic wildcat~Asiatic wildcat~Felis lybica|Sunda clouded leopard~Neofelis diardi~Bornean clouded leopard|African golden cat~Caracal aurata|Asian golden cat~Catopuma temminckii~Asiatic golden cat~Temminck’s cat|Marbled cat~Pardofelis marmorata",
      "Andean mountain cat~Andean cat~Leopardus jacobita|Pampas cat~Leopardus colocola~Colocolo|Northern tiger cat~Oncilla~Leopardus tigrinus~Northern oncilla|Southern tiger cat~Southern oncilla~Leopardus guttulus|Geoffroy’s cat~Leopardus geoffroyi|Kodkod~Güiña~Leopardus guigna|Bornean bay cat~Bay cat~Catopuma badia|Flat-headed cat~Prionailurus planiceps|Sunda leopard cat~Prionailurus javanensis|Chinese mountain cat~Chinese desert cat~Felis bieti"
    ]
  },
  {
    id: "science-emoji", group: "nature", topic: "Emoji", family: "emoji",
    prompt: "Name an animal in the Unicode 17 Animals & Nature emoji set.",
    tiers: [
      "Dog~Dog face~Puppy|Cat~Cat face~Kitten|Monkey~Monkey face|Lion|Tiger~Tiger face|Cow~Cow face|Pig~Pig face~Pig nose|Horse~Horse face|Fish|Bear~Brown bear|Panda~Panda bear~Giant panda|Rabbit~Rabbit face~Bunny|Frog|Chicken~Hen",
      "Gorilla|Fox|Wolf|Unicorn|Zebra|Elephant|Giraffe|Goat|Sheep~Ewe|Mouse~Mouse face|Penguin|Duck|Snake|Turtle|Dragon~Dragon face|Whale~Spouting whale|Dolphin|Shark|Octopus|Butterfly|Honeybee~Bee|Bird|Koala~Koala bear|Deer|Rat|Hamster|Eagle|Owl|Sloth|Bat|Spider|Crab",
      "Orangutan|Poodle|Raccoon|Black cat|Leopard|Donkey|Moose|Bison~Buffalo|Ox|Boar~Wild boar|Ram|Camel~One hump camel~Dromedary|Llama|Rhinoceros~Rhino|Hippopotamus~Hippo|Chipmunk~Squirrel|Hedgehog|Polar bear|Otter|Kangaroo|Rooster|Turkey|Chick~Baby chick~Hatching chick~Front facing baby chick|Dove|Swan|Flamingo|Peacock|Parrot|Goose|Crocodile~Croc|Lizard|T-Rex~Tyrannosaurus rex~Tyrannosaurus|Sauropod~Dinosaur~Long neck dinosaur~Brontosaurus|Seal|Jellyfish|Lobster|Shrimp~Prawn|Snail|Bug~Caterpillar|Ant|Ladybug~Lady beetle~Ladybird|Scorpion|Squid|Beaver",
      "Guide dog~Seeing eye dog|Mammoth~Woolly mammoth|Skunk|Badger|Dodo~Dodo bird|Black bird~Crow~Raven|Phoenix|Orca~Killer whale|Tropical fish|Blowfish~Pufferfish|Beetle|Cricket|Cockroach~Roach|Mosquito|Fly~Housefly|Worm~Earthworm",
      "Service dog~Assistance dog|Water buffalo|Two-hump camel~Bactrian camel~Two humped camel~2 hump camel|Coral|Oyster"
    ]
  },
  {
    id: "science-dog-breeds", group: "nature", topic: "Dogs", family: "dogs",
    prompt: "Name a dog breed fully recognized by the American Kennel Club.",
    tiers: [
      "Golden Retriever~Golden~Goldie|Labrador Retriever~Lab~Labrador~Yellow lab~Black lab~Chocolate lab~Yellow Labrador~Chocolate Labrador~Black Labrador|German Shepherd Dog~German Shepherd~GSD~Alsatian|Bulldog~English Bulldog~British Bulldog|French Bulldog~Frenchie|Siberian Husky~Husky|Chihuahua|Poodle~Toy Poodle~Miniature Poodle~Standard Poodle|Beagle|Pug|Dachshund~Doxie~Wiener Dog~Weiner Dog~Sausage dog~Miniature Dachshund|Great Dane|Dalmatian|Pembroke Welsh Corgi~Corgi~Welsh Corgi~Pembroke Corgi",
      "Rottweiler~Rottie~Rott|Doberman Pinscher~Doberman~Dobermann|Boxer|Border Collie|Australian Shepherd~Aussie|Yorkshire Terrier~Yorkie|Shih Tzu|Pomeranian~Pom~Pom Pom|Bernese Mountain Dog~Bernese~Berner|St. Bernard~Saint Bernard|Shiba Inu~Shiba|German Shorthaired Pointer~German Shorthair~GSP|Mastiff~English Mastiff|Cocker Spaniel~American Cocker Spaniel|Cavalier King Charles Spaniel~Cavalier~Cavalier King Charles~Cavalier Spaniel~Cav|Boston Terrier|Collie~Rough Collie~Smooth Collie|Greyhound|Chow Chow~Chow|Basset Hound~Basset|Bloodhound|Newfoundland~Newfie|Great Pyrenees~Pyrenean Mountain Dog~Pyr|Cane Corso~Italian Mastiff|Samoyed~Sammy|Maltese|Akita~American Akita|Alaskan Malamute~Malamute|Bull Terrier|Bichon Frisé~Bichon|Russell Terrier~Jack Russell Terrier~Jack Russell~JRT",
      "Afghan Hound~Afghan|American Staffordshire Terrier~Amstaff~Am Staff Terrier|American Eskimo Dog~American Eskimo~Eskie|Australian Cattle Dog~Blue Heeler~Red Heeler~Queensland Heeler~Cattle Dog|Belgian Malinois~Malinois|Brittany~Brittany Spaniel|Bullmastiff|Cardigan Welsh Corgi~Cardigan Corgi|Chesapeake Bay Retriever~Chesapeake Bay~Chessie|Chinese Crested~Chinese Crested Dog|Chinese Shar-Pei~Shar Pei|Dogo Argentino~Argentinian Mastiff~Argentine Dogo|English Cocker Spaniel|English Springer Spaniel~Springer Spaniel|Giant Schnauzer|Havanese|Irish Setter~Red Setter|Irish Wolfhound|Italian Greyhound~Iggy|Lhasa Apso|Miniature Pinscher~Min Pin|Miniature Schnauzer~Mini Schnauzer|Old English Sheepdog~English Sheepdog|Papillon|Pekingese|Pointer~English Pointer|Portuguese Water Dog~Portie|Rhodesian Ridgeback~Ridgeback|Scottish Terrier~Scottie~Scotch Terrier|Shetland Sheepdog~Sheltie|Staffordshire Bull Terrier~Staffy|Standard Schnauzer~Schnauzer|Tibetan Mastiff|Vizsla~Hungarian Vizsla|Weimaraner|West Highland White Terrier~Westie~West Highland Terrier|Whippet|Basenji|Borzoi~Russian Wolfhound|Airedale Terrier~Airedale|Rat Terrier|Xoloitzcuintli~Xolo~Mexican hairless~Mexican hairless dog",
      "Affenpinscher~Monkey Terrier|American Foxhound|American Hairless Terrier|Anatolian Shepherd Dog~Anatolian Shepherd|Australian Terrier|Bearded Collie~Beardie|Beauceron|Bedlington Terrier|Belgian Sheepdog~Groenendael|Belgian Tervuren~Tervuren|Black and Tan Coonhound|Black Russian Terrier|Bluetick Coonhound~Bluetick|Boerboel~South African Mastiff|Border Terrier|Boykin Spaniel|Briard|Brussels Griffon~Griffon Bruxellois|Cairn Terrier|Chinook|Clumber Spaniel|Coton de Tuléar~Coton|Curly-Coated Retriever~Curly Coat Retriever|English Foxhound|English Setter|English Toy Spaniel~King Charles Spaniel|Finnish Spitz|Flat-Coated Retriever~Flat Coat Retriever|German Pinscher|German Wirehaired Pointer~GWP|Gordon Setter|Greater Swiss Mountain Dog~Swissy|Ibizan Hound|Icelandic Sheepdog|Irish Terrier|Irish Water Spaniel|Japanese Chin~Japanese Spaniel|Keeshond|Kerry Blue Terrier~Kerry Blue|Komondor|Kuvasz|Lagotto Romagnolo~Lagotto|Leonberger|Manchester Terrier~Standard Manchester Terrier~Toy Manchester Terrier|Miniature American Shepherd~Mini American Shepherd~Mini Australian Shepherd~Mini Aussie|Miniature Bull Terrier~Mini Bull Terrier|Neapolitan Mastiff|Norfolk Terrier|Norwegian Elkhound|Norwich Terrier|Nova Scotia Duck Tolling Retriever~Toller~Duck Tolling Retriever~Nova Scotia Toller|Otterhound|Parson Russell Terrier~Parson Russell|Pharaoh Hound|Plott Hound~Plott|Puli|Redbone Coonhound~Redbone|Saluki|Schipperke|Scottish Deerhound|Silky Terrier~Australian Silky Terrier|Smooth Fox Terrier|Soft Coated Wheaten Terrier~Wheaten Terrier~Wheaten~Soft Coated Wheaton Terrier|Spanish Water Dog|Swedish Vallhund|Tibetan Spaniel|Tibetan Terrier|Toy Fox Terrier|Treeing Walker Coonhound~Treeing Walker|Welsh Terrier|Wire Fox Terrier~Wirehaired Fox Terrier|Wirehaired Vizsla",
      "American Water Spaniel|American English Coonhound~English Coonhound~Redtick Coonhound|Azawakh|Barbet|Basset Fauve de Bretagne~Brittany Fawn Basset|Belgian Laekenois~Laekenois|Bergamasco Sheepdog~Bergamasco|Berger Picard~Picardy Shepherd|Biewer Terrier~Biewer|Bouvier des Flandres~Bouvier des Flanders~Bouvier|Bracco Italiano~Italian Pointer|Canaan Dog|Cesky Terrier~Czech Terrier|Cirneco dell’Etna~Cirneco|Dandie Dinmont Terrier~Dandie Dinmont|Danish-Swedish Farmdog|Dogue de Bordeaux~French Mastiff~Bordeaux Mastiff|Entlebucher Mountain Dog~Entlebucher|Field Spaniel|Finnish Lapphund|Glen of Imaal Terrier~Glen of Imaal|Grand Basset Griffon Vendéen~GBGV|Harrier|Irish Red and White Setter|Lakeland Terrier|Lancashire Heeler|Löwchen~Little Lion Dog|Mudi|Nederlandse Kooikerhondje~Kooikerhondje|Norwegian Buhund|Norwegian Lundehund~Lundehund~Norwegian Puffin Dog|Petit Basset Griffon Vendéen~PBGV|Polish Lowland Sheepdog~Polski Owczarek Nizinny|Portuguese Podengo Pequeno~Podengo Pequeno|Pumi|Pyrenean Shepherd~Pyr Shep|Russian Toy~Russian Toy Terrier|Russian Tsvetnaya Bolonka~Bolonka~Tsvetnaya Bolonka|Sealyham Terrier|Skye Terrier|Sloughi~Arabian Greyhound|Spinone Italiano~Spinone|Sussex Spaniel|Teddy Roosevelt Terrier|Welsh Springer Spaniel|Wirehaired Pointing Griffon~Korthals Griffon"
    ]
  },
  {
    id: "science-units", group: "science", topic: "Physics", family: "measurement",
    prompt: "Spell out an SI base unit or a specially named derived unit.",
    tiers: [
      "Meter~Metre~Meters~Metres|Kilogram~Kilograms|Second~Seconds",
      "Kelvin~Kelvins|Mole~Moles|Joule~Joules|Newton~Newtons|Watt~Watts|Volt~Volts|Degree Celsius~Celsius~Degrees Celsius",
      "Ampere~Amperes~Amp~Amps|Candela~Candelas|Hertz|Pascal~Pascals|Ohm~Ohms|Radian~Radians|Tesla~Teslas",
      "Lumen~Lumens|Farad~Farads|Coulomb~Coulombs|Lux|Henry~Henries~Henrys|Weber~Webers|Gray~Grays",
      "Steradian~Steradians|Katal~Katals|Siemens|Becquerel~Becquerels|Sievert~Sieverts"
    ]
  }
);
