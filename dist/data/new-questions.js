'use strict'

// Closed-set prompts from NEW_QUESTIONS.md.
globalThis.DIVE_BANK.push(
  {
    id:"everyday-senses",
    group:"everyday",
    topic:"Body",
    family:"senses",
    prompt:"Name one of the five traditional human senses.",
    tiers:[
      "Sight~Vision",
      "Hearing~Sound",
      "Touch~Feel~Tactile",
      "Taste~Gustation",
      "Smell~Olfaction"
    ]
  },
  {
    id:"everyday-days",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a day of the week.",
    tiers:[
      "Monday~Mon|Friday~Fri|Saturday~Sat",
      "Sunday~Sun",
      "Tuesday~Tue~Tues",
      "Wednesday~Wed",
      "Thursday~Thu~Thur~Thurs"
    ]
  },
  {
    id:"everyday-months",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the Gregorian calendar.",
    tiers:[
      "January~Jan|December~Dec|July~Jul",
      "February~Feb|June~Jun|August~Aug|October~Oct",
      "March~Mar|May|November~Nov",
      "April~Apr",
      "September~Sept~Sep"
    ]
  },
  {
    id:"everyday-months-31",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year that has 31 days.",
    tiers:[
      "January~Jan|July~Jul|December~Dec",
      "March~Mar",
      "May",
      "August~Aug",
      "October~Oct"
    ]
  },
  {
    id:"everyday-months-long",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year whose English name has seven or more letters.",
    tiers:[
      "January|December",
      "October",
      "November",
      "February",
      "September"
    ]
  },
  {
    id:"everyday-months-short",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year whose English name has five or fewer letters.",
    tiers:[
      "May",
      "June",
      "July",
      "March",
      "April"
    ]
  },
  {
    id:"everyday-months-under-31",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year that has fewer than 31 days.",
    tiers:[
      "February~Feb",
      "April~Apr",
      "June~Jun",
      "November~Nov",
      "September~Sept~Sep"
    ]
  },
  {
    id:"everyday-months-with-a",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year whose English name contains the letter A.",
    tiers:[
      "January|May",
      "March",
      "April",
      "August",
      "February"
    ]
  },
  {
    id:"everyday-months-with-r",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year whose English name contains the letter R.",
    tiers:[
      "January|February|December",
      "March|October",
      "April",
      "November",
      "September~Sept~Sep"
    ]
  },
  {
    id:"everyday-months-with-u",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name a month of the year whose English name contains the letter U.",
    tiers:[
      "June",
      "July",
      "January",
      "August",
      "February"
    ]
  },
  {
    id:"everyday-months-without-e",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name one of the six months of the year whose English name does not contain the letter E.",
    tiers:[
      "May|July",
      "March",
      "April",
      "January",
      "August"
    ]
  },
  {
    id:"everyday-us-holiday-months",
    group:"everyday",
    topic:"Calendar",
    family:"holidays",
    prompt:"Name a month of the year that has a nationwide U.S. federal holiday (excluding Inauguration Day).",
    tiers:[
      "December|July|November",
      "January|May",
      "February|October",
      "September",
      "June"
    ]
  },
  {
    id:"everyday-weekdays",
    group:"everyday",
    topic:"Calendar",
    family:"calendar",
    prompt:"Name one of the five traditional weekdays (Monday through Friday).",
    tiers:[
      "Monday~Mon",
      "Friday~Fri",
      "Tuesday~Tue~Tues",
      "Wednesday~Wed",
      "Thursday~Thu~Thur~Thurs"
    ]
  },
  {
    id:"everyday-first-amendment-freedoms",
    group:"everyday",
    topic:"Civics",
    family:"civics",
    prompt:"Name one of the five freedoms explicitly protected in the First Amendment of the U.S. Constitution.",
    tiers:[
      "Speech~Freedom of speech",
      "Religion~Freedom of religion",
      "Press~Freedom of the press",
      "Assembly~Freedom of assembly",
      "Petition~Right to petition"
    ]
  },
  {
    id:"everyday-us-cabinet-departments",
    group:"everyday",
    topic:"Civics",
    family:"civics",
    prompt:"Name one of the 15 U.S. federal executive cabinet departments.",
    tiers:[
      "Defense~Department of Defense~DOD|State~Department of State|Treasury~Department of the Treasury",
      "Justice~Department of Justice~DOJ|Education~Department of Education|Homeland Security~Department of Homeland Security~DHS",
      "Agriculture~USDA|Energy~Department of Energy|Transportation~Department of Transportation|Health and Human Services~HHS",
      "Interior~Department of the Interior|Labor~Department of Labor|Commerce~Department of Commerce|Veterans Affairs~VA",
      "Housing and Urban Development~HUD"
    ]
  },
  {
    id:"everyday-crayola-16",
    group:"everyday",
    topic:"Colors",
    family:"crayola",
    prompt:"Name one of the 16 colors in a classic 16-count box of Crayola crayons.",
    tiers:[
      "Red|Blue|Yellow|Green",
      "Orange|Black|White|Brown",
      "Violet~Purple|Carnation pink~Pink|Yellow green|Blue green",
      "Red orange|Yellow orange|Blue violet",
      "Red violet"
    ]
  },
  {
    id:"everyday-crayola-8",
    group:"everyday",
    topic:"Colors",
    family:"crayola",
    prompt:"Name one of the eight colors in a classic 8-count box of Crayola crayons.",
    tiers:[
      "Red|Blue|Yellow",
      "Green|Orange",
      "Black",
      "Brown",
      "Violet~Purple"
    ]
  },
  {
    id:"everyday-rainbow",
    group:"everyday",
    topic:"Colors",
    family:"rainbow",
    prompt:"Name one of the seven traditional colors of the rainbow (ROYGBIV).",
    tiers:[
      "Red|Blue",
      "Yellow|Green",
      "Orange",
      "Violet~Purple",
      "Indigo"
    ]
  },
  {
    id:"everyday-ryb-colors",
    group:"everyday",
    topic:"Colors",
    family:"rainbow",
    prompt:"Name a primary or secondary color on the traditional RYB (artist’s) color wheel.",
    tiers:[
      "Red|Blue",
      "Yellow",
      "Green",
      "Orange",
      "Purple~Violet"
    ]
  },
  {
    id:"everyday-catholic-sacraments",
    group:"everyday",
    topic:"Culture",
    family:"religion",
    prompt:"Name one of the seven sacraments of the Catholic Church.",
    tiers:[
      "Baptism|Matrimony~Marriage",
      "Eucharist~Communion~First Communion|Confirmation",
      "Reconciliation~Confession~Penance",
      "Anointing of the Sick~Last Rites",
      "Holy Orders~Ordination"
    ]
  },
  {
    id:"everyday-chinese-elements",
    group:"everyday",
    topic:"Culture",
    family:"elements-trad",
    prompt:"Name one of the five elements (Wu Xing) in traditional Chinese philosophy.",
    tiers:[
      "Fire",
      "Water",
      "Earth",
      "Wood",
      "Metal"
    ]
  },
  {
    id:"everyday-eightfold-path",
    group:"everyday",
    topic:"Culture",
    family:"religion",
    prompt:"Name one of the eight elements of the Noble Eightfold Path in Buddhism.",
    tiers:[
      "Right Speech|Right Action~Right Conduct",
      "Right Mindfulness|Right View~Right Understanding",
      "Right Effort|Right Intention~Right Resolve~Right Thought",
      "Right Concentration~Right Samadhi",
      "Right Livelihood"
    ]
  },
  {
    id:"everyday-five-pillars-islam",
    group:"everyday",
    topic:"Culture",
    family:"religion",
    prompt:"Name one of the Five Pillars of Islam.",
    tiers:[
      "Hajj~Pilgrimage",
      "Salah~Salat~Prayer",
      "Zakat~Charity",
      "Sawm~Fasting",
      "Shahada~Profession of faith"
    ]
  },
  {
    id:"everyday-heavenly-virtues",
    group:"everyday",
    topic:"Culture",
    family:"virtues-sins",
    prompt:"Name one of the seven heavenly virtues (capital virtues).",
    tiers:[
      "Charity|Kindness",
      "Patience|Humility",
      "Temperance",
      "Chastity",
      "Diligence"
    ]
  },
  {
    id:"everyday-seven-sins",
    group:"everyday",
    topic:"Culture",
    family:"virtues-sins",
    prompt:"Name one of the seven deadly sins.",
    tiers:[
      "Pride~Vanity~Hubris|Greed~Avarice~Covetousness",
      "Lust|Wrath~Anger",
      "Envy~Jealousy",
      "Gluttony",
      "Sloth~Laziness"
    ]
  },
  {
    id:"everyday-tarot-major-arcana",
    group:"everyday",
    topic:"Culture",
    family:"tarot",
    prompt:"Name one of the 22 Major Arcana cards in a standard tarot deck.",
    tiers:[
      "The Fool~Fool|Death|The Sun~Sun|The Moon~Moon",
      "The Lovers~Lovers|The Magician~Magician|The Star~Star|The Tower~Tower|The Devil~Devil",
      "The Empress~Empress|The Emperor~Emperor|Wheel of Fortune|Justice|Strength",
      "The High Priestess~High Priestess|The Hermit~Hermit|The Chariot~Chariot|The Hanged Man~Hanged Man|Temperance|Judgement~Judgment|The World~World",
      "The Hierophant~Hierophant"
    ]
  },
  {
    id:"everyday-ten-plagues",
    group:"everyday",
    topic:"Culture",
    family:"religion",
    prompt:"Name one of the Ten Plagues of Egypt in the Book of Exodus.",
    tiers:[
      "Frogs|Locusts|Darkness",
      "Water to blood~Blood|Death of the firstborn~Firstborn",
      "Hail|Flies",
      "Boils|Lice~Gnats",
      "Livestock pestilence~Pestilence~Death of livestock"
    ]
  },
  {
    id:"everyday-twelve-apostles",
    group:"everyday",
    topic:"Culture",
    family:"religion",
    prompt:"Name one of the original Twelve Apostles of Jesus.",
    tiers:[
      "Peter~Simon Peter|John|Judas~Judas Iscariot",
      "Matthew~Levi|Thomas|Andrew",
      "James the Greater~James|Philip|Simon the Zealot",
      "Bartholomew~Nathanael|James the Less",
      "Thaddaeus~Jude"
    ]
  },
  {
    id:"everyday-letter-grades",
    group:"everyday",
    topic:"Education",
    family:"school",
    prompt:"Name one of the five standard letter grades on a classic U.S. A–F report card.",
    tiers:[
      "A",
      "B",
      "C",
      "F",
      "D"
    ]
  },
  {
    id:"everyday-liberal-arts",
    group:"everyday",
    topic:"Education",
    family:"academics",
    prompt:"Name one of the seven classical liberal arts (Trivium and Quadrivium).",
    tiers:[
      "Music|Geometry",
      "Grammar|Astronomy",
      "Arithmetic",
      "Rhetoric",
      "Logic~Dialectic"
    ]
  },
  {
    id:"everyday-us-k12-grades",
    group:"everyday",
    topic:"Education",
    family:"school",
    prompt:"Name a grade level in U.S. K–12 education (Kindergarten through 12th grade).",
    tiers:[
      "Kindergarten~K|1st grade~1st~First grade~1|12th grade~12th~Twelfth grade~12",
      "2nd grade~2nd~Second grade~2|3rd grade~3rd~Third grade~3|5th grade~5th~Fifth grade~5",
      "4th grade~4th~Fourth grade~4|6th grade~6th~Sixth grade~6|8th grade~8th~Eighth grade~8|9th grade~9th~Ninth grade~9",
      "7th grade~7th~Seventh grade~7|10th grade~10th~Tenth grade~10",
      "11th grade~11th~Eleventh grade~11"
    ]
  },
  {
    id:"everyday-cereal-monsters",
    group:"everyday",
    topic:"Food",
    family:"cereal",
    prompt:"Name one of the five General Mills Monster Cereals.",
    tiers:[
      "Count Chocula",
      "Franken Berry",
      "Boo Berry",
      "Fruit Brute~Frute Brute",
      "Yummy Mummy"
    ]
  },
  {
    id:"everyday-five-tastes",
    group:"everyday",
    topic:"Food",
    family:"taste",
    prompt:"Name one of the five basic human taste sensations.",
    tiers:[
      "Sweet",
      "Salty",
      "Sour",
      "Bitter",
      "Umami~Savory"
    ]
  },
  {
    id:"everyday-french-mother-sauces",
    group:"everyday",
    topic:"Food",
    family:"food",
    prompt:"Name one of the five French \"mother sauces\" codified by Auguste Escoffier.",
    tiers:[
      "Béchamel~Bechamel",
      "Hollandaise",
      "Tomato~Tomate~Sauce tomate",
      "Velouté~Veloute",
      "Espagnole"
    ]
  },
  {
    id:"everyday-froot-loops-colors",
    group:"everyday",
    topic:"Food",
    family:"candy",
    prompt:"Name one of the six colors of Froot Loops cereal.",
    tiers:[
      "Red|Blue",
      "Yellow",
      "Green",
      "Orange",
      "Purple"
    ]
  },
  {
    id:"everyday-jolly-rancher-original",
    group:"everyday",
    topic:"Food",
    family:"candy",
    prompt:"Name one of the five flavors in a standard bag of Original Jolly Ranchers.",
    tiers:[
      "Watermelon",
      "Blue Raspberry",
      "Cherry",
      "Green Apple~Apple",
      "Grape"
    ]
  },
  {
    id:"everyday-life-savers-five-flavors",
    group:"everyday",
    topic:"Food",
    family:"candy",
    prompt:"Name one of the five flavors in a classic Five Flavor Life Savers roll.",
    tiers:[
      "Cherry",
      "Watermelon",
      "Orange",
      "Raspberry",
      "Pineapple"
    ]
  },
  {
    id:"everyday-mm-plain-colors",
    group:"everyday",
    topic:"Food",
    family:"candy",
    prompt:"Name one of the six colors in a standard bag of plain Milk Chocolate M&M’s.",
    tiers:[
      "Red|Blue",
      "Green",
      "Yellow",
      "Orange",
      "Brown"
    ]
  },
  {
    id:"everyday-skittles-original",
    group:"everyday",
    topic:"Food",
    family:"candy",
    prompt:"Name one of the five flavors in a classic red bag of Original Skittles.",
    tiers:[
      "Strawberry",
      "Orange",
      "Lemon",
      "Grape",
      "Lime~Green apple"
    ]
  },
  {
    id:"everyday-starbucks-sizes",
    group:"everyday",
    topic:"Food",
    family:"coffee",
    prompt:"Name one of the six Starbucks cup sizes (from Demi to Trenta).",
    tiers:[
      "Tall|Grande",
      "Venti",
      "Short",
      "Trenta",
      "Demi"
    ]
  },
  {
    id:"everyday-steak-doneness",
    group:"everyday",
    topic:"Food",
    family:"food",
    prompt:"Name one of the six standard levels of steak doneness (from blue rare to well done).",
    tiers:[
      "Medium rare|Well done",
      "Medium",
      "Rare",
      "Medium well",
      "Blue rare~Blue~Extra rare~Black and blue"
    ]
  },
  {
    id:"everyday-us-major-allergens",
    group:"everyday",
    topic:"Food",
    family:"nutrition",
    prompt:"Name one of the nine major food allergens recognized by U.S. federal labeling law.",
    tiers:[
      "Peanuts~Peanut|Milk~Dairy|Eggs~Egg",
      "Wheat|Soybeans~Soy",
      "Tree nuts|Shellfish~Crustacean shellfish",
      "Fish",
      "Sesame"
    ]
  },
  {
    id:"everyday-usda-egg-sizes",
    group:"everyday",
    topic:"Food",
    family:"food",
    prompt:"Name one of the six official USDA chicken egg size categories.",
    tiers:[
      "Large|Extra large~XL",
      "Medium",
      "Jumbo",
      "Small",
      "Peewee"
    ]
  },
  {
    id:"everyday-usda-myplate",
    group:"everyday",
    topic:"Food",
    family:"nutrition",
    prompt:"Name one of the five food groups in the USDA MyPlate nutrition guide.",
    tiers:[
      "Fruits~Fruit",
      "Vegetables~Vegetable~Veggies",
      "Grains~Grain",
      "Protein~Protein foods",
      "Dairy"
    ]
  },
  {
    id:"everyday-battleship-ships",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the five ships in the classic board game Battleship.",
    tiers:[
      "Battleship",
      "Submarine",
      "Carrier~Aircraft carrier",
      "Destroyer",
      "Cruiser"
    ]
  },
  {
    id:"everyday-bingo-letters",
    group:"everyday",
    topic:"Games",
    family:"bingo",
    prompt:"Name one of the five letters across the top of a standard American Bingo card.",
    tiers:[
      "B",
      "I",
      "O",
      "N",
      "G"
    ]
  },
  {
    id:"everyday-blackjack-actions",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name one of the five standard player actions on a hand in casino blackjack.",
    tiers:[
      "Hit",
      "Stand~Stay",
      "Double down~Double",
      "Split",
      "Surrender"
    ]
  },
  {
    id:"everyday-candy-land-colors",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six colored square spaces in the board game Candy Land.",
    tiers:[
      "Red|Blue",
      "Yellow",
      "Green",
      "Orange",
      "Purple"
    ]
  },
  {
    id:"everyday-card-ranks",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name a rank in a standard 52-card playing deck.",
    tiers:[
      "Ace~A~1~One|King~K|Queen~Q",
      "Jack~J|10~Ten|2~Two|7~Seven",
      "3~Three|4~Four|5~Five|8~Eight",
      "6~Six",
      "9~Nine"
    ]
  },
  {
    id:"everyday-catan-dev-cards",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the five types of Development Cards in base Catan.",
    tiers:[
      "Knight",
      "Victory Point",
      "Road Building",
      "Monopoly",
      "Year of Plenty"
    ]
  },
  {
    id:"everyday-catan-resources",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the five resource types in Catan.",
    tiers:[
      "Wheat~Grain",
      "Wood~Lumber",
      "Sheep~Wool",
      "Brick",
      "Ore~Stone~Rock"
    ]
  },
  {
    id:"everyday-chess-files",
    group:"everyday",
    topic:"Games",
    family:"chess",
    prompt:"Name one of the eight column letters (files) on a chessboard.",
    tiers:[
      "A|E",
      "D|C",
      "B|F",
      "G",
      "H"
    ]
  },
  {
    id:"everyday-chess-pieces",
    group:"everyday",
    topic:"Games",
    family:"chess",
    prompt:"Name one of the six types of chess pieces.",
    tiers:[
      "Pawn|Queen",
      "King",
      "Knight~Horse",
      "Rook~Castle",
      "Bishop"
    ]
  },
  {
    id:"everyday-chess-ranks",
    group:"everyday",
    topic:"Games",
    family:"chess",
    prompt:"Name one of the eight row numbers (ranks) on a chessboard.",
    tiers:[
      "1~One|8~Eight",
      "2~Two|7~Seven",
      "4~Four|5~Five",
      "3~Three",
      "6~Six"
    ]
  },
  {
    id:"everyday-clue-rooms",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the nine rooms on a classic Clue (Cluedo) board.",
    tiers:[
      "Kitchen|Library|Dining Room",
      "Ballroom|Study",
      "Hall|Lounge",
      "Billiard Room",
      "Conservatory"
    ]
  },
  {
    id:"everyday-clue-suspects",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six classic suspects in the board game Clue (Cluedo).",
    tiers:[
      "Miss Scarlet~Scarlet~Miss Scarlett",
      "Colonel Mustard~Mustard|Professor Plum~Plum",
      "Mrs. Peacock~Peacock",
      "Mr. Green~Green~Reverend Green",
      "Mrs. White~White"
    ]
  },
  {
    id:"everyday-clue-weapons",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six classic weapons in the board game Clue (Cluedo).",
    tiers:[
      "Candlestick|Knife~Dagger",
      "Revolver~Gun~Pistol",
      "Rope",
      "Lead Pipe~Pipe",
      "Wrench~Spanner"
    ]
  },
  {
    id:"everyday-deck-suits-and-joker",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name one of the four suits or the special extra card found in a standard 54-card playing deck.",
    tiers:[
      "Hearts~Heart",
      "Spades~Spade",
      "Diamonds~Diamond",
      "Clubs~Club",
      "Joker"
    ]
  },
  {
    id:"everyday-dnd-abilities",
    group:"everyday",
    topic:"Games",
    family:"rpg",
    prompt:"Name one of the six core ability scores in Dungeons & Dragons.",
    tiers:[
      "Strength~STR|Intelligence~INT",
      "Charisma~CHA",
      "Dexterity~DEX",
      "Wisdom~WIS",
      "Constitution~CON"
    ]
  },
  {
    id:"everyday-dnd-alignments",
    group:"everyday",
    topic:"Games",
    family:"rpg",
    prompt:"Name one of the nine character alignments in Dungeons & Dragons.",
    tiers:[
      "Chaotic Good|Lawful Good|Chaotic Evil",
      "True Neutral~Neutral|Lawful Evil",
      "Neutral Good|Chaotic Neutral",
      "Neutral Evil",
      "Lawful Neutral"
    ]
  },
  {
    id:"everyday-dnd-dice",
    group:"everyday",
    topic:"Games",
    family:"rpg",
    prompt:"Name one of the seven standard polyhedral dice used in Dungeons & Dragons (d4 through d100).",
    tiers:[
      "d20~20-sided die|d6~6-sided die",
      "d4~4-sided die|d8~8-sided die",
      "d10~10-sided die",
      "d12~12-sided die",
      "d100~Percentile die~Percentile"
    ]
  },
  {
    id:"everyday-monopoly-colors",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the eight property color groups on a standard U.S. Monopoly board.",
    tiers:[
      "Red|Blue~Dark blue",
      "Green|Yellow|Orange",
      "Light blue~Sky blue",
      "Pink~Magenta",
      "Brown~Purple"
    ]
  },
  {
    id:"everyday-monopoly-utilities-railroads",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the four railroads or two utilities on a standard U.S. Monopoly board.",
    tiers:[
      "Reading Railroad|Electric Company",
      "Water Works",
      "Pennsylvania Railroad",
      "B. & O. Railroad~B&O Railroad~Baltimore and Ohio Railroad",
      "Short Line~Short Line Railroad"
    ]
  },
  {
    id:"everyday-pictionary-categories",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the five card categories in classic Pictionary.",
    tiers:[
      "Action",
      "Object",
      "Person, Place, or Animal~Person Place Animal~Person Place or Animal",
      "All Play",
      "Difficult"
    ]
  },
  {
    id:"everyday-poker-hands",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name one of the ten standard five-card poker hand rankings.",
    tiers:[
      "Royal flush|Full house~Boat|Flush",
      "Straight|Two pair|One pair~Pair",
      "Four of a kind~Quads|Three of a kind~Trips~Set",
      "Straight flush",
      "High card~No pair"
    ]
  },
  {
    id:"everyday-pool-solids",
    group:"everyday",
    topic:"Games",
    family:"billiards",
    prompt:"Name a numbered solid-colored ball in standard 8-ball pool (1 through 7).",
    tiers:[
      "1~One~1 ball|2~Two~2 ball",
      "3~Three~3 ball|7~Seven~7 ball",
      "4~Four~4 ball",
      "5~Five~5 ball",
      "6~Six~6 ball"
    ]
  },
  {
    id:"everyday-pool-stripes",
    group:"everyday",
    topic:"Games",
    family:"billiards",
    prompt:"Name a numbered striped ball in standard 8-ball pool (9 through 15).",
    tiers:[
      "9~Nine~9 ball|15~Fifteen~15 ball",
      "10~Ten~10 ball|11~Eleven~11 ball",
      "12~Twelve~12 ball",
      "13~Thirteen~13 ball",
      "14~Fourteen~14 ball"
    ]
  },
  {
    id:"everyday-risk-continents",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six continents on a standard Risk game board.",
    tiers:[
      "North America|Europe",
      "Asia",
      "South America",
      "Africa",
      "Australia"
    ]
  },
  {
    id:"everyday-rpsls",
    group:"everyday",
    topic:"Games",
    family:"games-casual",
    prompt:"Name one of the five throws in Rock–Paper–Scissors–Lizard–Spock.",
    tiers:[
      "Rock",
      "Paper",
      "Scissors",
      "Lizard",
      "Spock"
    ]
  },
  {
    id:"everyday-rubiks-colors",
    group:"everyday",
    topic:"Games",
    family:"puzzles",
    prompt:"Name one of the six standard colors on a classic Rubik’s Cube.",
    tiers:[
      "Red|Blue",
      "Green",
      "Yellow",
      "White",
      "Orange"
    ]
  },
  {
    id:"everyday-rubiks-wca-cubes",
    group:"everyday",
    topic:"Games",
    family:"puzzles",
    prompt:"Name one of the six standard NxNxN cube events in official WCA Rubik’s Cube competitions (2x2 through 7x7).",
    tiers:[
      "3x3~3x3x3",
      "2x2~2x2x2",
      "4x4~4x4x4",
      "5x5~5x5x5|7x7~7x7x7",
      "6x6~6x6x6"
    ]
  },
  {
    id:"everyday-scrabble-1pt",
    group:"everyday",
    topic:"Games",
    family:"scrabble",
    prompt:"Name a letter worth 1 point in standard English Scrabble.",
    tiers:[
      "E|A|T",
      "S|R|O",
      "I|N",
      "L",
      "U"
    ]
  },
  {
    id:"everyday-scrabble-2-3pt",
    group:"everyday",
    topic:"Games",
    family:"scrabble",
    prompt:"Name a letter worth 2 or 3 points in standard English Scrabble.",
    tiers:[
      "B|C",
      "D",
      "M",
      "P",
      "G"
    ]
  },
  {
    id:"everyday-scrabble-4pt",
    group:"everyday",
    topic:"Games",
    family:"scrabble",
    prompt:"Name one of the five letters worth 4 points in standard English Scrabble.",
    tiers:[
      "F",
      "H",
      "W",
      "Y",
      "V"
    ]
  },
  {
    id:"everyday-scrabble-high-tiles",
    group:"everyday",
    topic:"Games",
    family:"scrabble",
    prompt:"Name a letter worth 4 or more points in standard English Scrabble.",
    tiers:[
      "Q|Z|X",
      "J|K",
      "F|H|W",
      "V",
      "Y"
    ]
  },
  {
    id:"everyday-snooker-colors",
    group:"everyday",
    topic:"Games",
    family:"billiards",
    prompt:"Name one of the seven object ball colors used in standard snooker.",
    tiers:[
      "Red|Black",
      "Blue|Yellow",
      "Green",
      "Pink",
      "Brown"
    ]
  },
  {
    id:"everyday-trivial-pursuit-categories",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six question categories in the classic edition of Trivial Pursuit.",
    tiers:[
      "Geography|History",
      "Entertainment",
      "Science & Nature~Science and Nature~Science",
      "Sports & Leisure~Sports and Leisure~Sports",
      "Arts & Literature~Arts and Literature~Arts"
    ]
  },
  {
    id:"everyday-uno-card-colors",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name one of the five card color categories in classic Uno (the four suit colors plus Wild).",
    tiers:[
      "Red",
      "Blue",
      "Green",
      "Yellow",
      "Wild~Black"
    ]
  },
  {
    id:"everyday-uno-digits",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name a digit printed on standard Uno number cards (0 through 9).",
    tiers:[
      "1~One|2~Two|7~Seven",
      "3~Three|4~Four|5~Five",
      "6~Six|8~Eight",
      "9~Nine",
      "0~Zero"
    ]
  },
  {
    id:"everyday-uno-special-cards",
    group:"everyday",
    topic:"Games",
    family:"cards",
    prompt:"Name a non-number action or wild card type in classic Uno.",
    tiers:[
      "Skip",
      "Reverse",
      "Wild",
      "Draw Two~Plus Two~+2",
      "Wild Draw Four~Draw Four~Plus Four~+4"
    ]
  },
  {
    id:"everyday-yahtzee-lower",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the seven categories in the lower section of a standard Yahtzee scorecard.",
    tiers:[
      "Yahtzee|Full house",
      "Three of a kind|Four of a kind",
      "Small straight",
      "Chance",
      "Large straight"
    ]
  },
  {
    id:"everyday-yahtzee-upper",
    group:"everyday",
    topic:"Games",
    family:"board-games",
    prompt:"Name one of the six categories in the upper section of a standard Yahtzee scorecard.",
    tiers:[
      "Ones~Aces|Sixes",
      "Twos",
      "Threes",
      "Fives",
      "Fours"
    ]
  },
  {
    id:"everyday-water-soluble-vitamins",
    group:"everyday",
    topic:"Health",
    family:"biochem",
    prompt:"Name one of the nine water-soluble human vitamins.",
    tiers:[
      "Vitamin C~C~Ascorbic acid|Vitamin B12~B12~Cobalamin",
      "Vitamin B6~B6~Pyridoxine|Vitamin B1~B1~Thiamine~Thiamin",
      "Vitamin B2~B2~Riboflavin|Vitamin B3~B3~Niacin",
      "Vitamin B9~B9~Folate~Folic acid|Vitamin B7~B7~Biotin",
      "Vitamin B5~B5~Pantothenic acid"
    ]
  },
  {
    id:"everyday-alphabet-after-n",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the 12 letters in the English alphabet after N (O through Z).",
    tiers:[
      "O|P|Z",
      "Q|R|S|T",
      "U|V|W",
      "X",
      "Y"
    ]
  },
  {
    id:"everyday-alphabet-before-m",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the 12 letters in the English alphabet before M (A through L).",
    tiers:[
      "A|B|C|D",
      "E|F|G",
      "H|I|J",
      "K",
      "L"
    ]
  },
  {
    id:"everyday-alphabet-first-10",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the first 10 letters of the English alphabet (A through J).",
    tiers:[
      "A|B|C",
      "D|E",
      "F|G",
      "H|I",
      "J"
    ]
  },
  {
    id:"everyday-alphabet-first-7-consonants",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the first seven consonant letters in the English alphabet (B through J).",
    tiers:[
      "B|C",
      "D|F",
      "G",
      "H",
      "J"
    ]
  },
  {
    id:"everyday-alphabet-last-10",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the last 10 letters of the English alphabet (Q through Z).",
    tiers:[
      "Z|X|Y",
      "S|T|R",
      "Q|W",
      "U",
      "V"
    ]
  },
  {
    id:"everyday-english-teens",
    group:"everyday",
    topic:"Language",
    family:"numbers-lang",
    prompt:"Name one of the seven English numbers from 13 to 19.",
    tiers:[
      "13~Thirteen|16~Sixteen",
      "15~Fifteen|18~Eighteen",
      "14~Fourteen",
      "19~Nineteen",
      "17~Seventeen"
    ]
  },
  {
    id:"everyday-english-tens",
    group:"everyday",
    topic:"Language",
    family:"numbers-lang",
    prompt:"Name a multiple of 10 from 10 to 90.",
    tiers:[
      "10~Ten|20~Twenty|50~Fifty",
      "30~Thirty|40~Forty",
      "60~Sixty|80~Eighty",
      "90~Ninety",
      "70~Seventy"
    ]
  },
  {
    id:"everyday-english-vowels",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name one of the five standard English vowel letters (excluding Y).",
    tiers:[
      "A",
      "E",
      "I",
      "O",
      "U"
    ]
  },
  {
    id:"everyday-fanboys",
    group:"everyday",
    topic:"Language",
    family:"grammar",
    prompt:"Name one of the seven coordinating conjunctions in English (FANBOYS).",
    tiers:[
      "And|But",
      "Or|So",
      "For",
      "Yet",
      "Nor"
    ]
  },
  {
    id:"everyday-five-ws-how",
    group:"everyday",
    topic:"Language",
    family:"journalism",
    prompt:"Name one of the \"Five Ws and How\" interrogative words in journalism.",
    tiers:[
      "Who|What",
      "Where",
      "When",
      "Why",
      "How"
    ]
  },
  {
    id:"everyday-morse-short",
    group:"everyday",
    topic:"Language",
    family:"morse",
    prompt:"Name a letter represented by one or two dots/dashes in International Morse code.",
    tiers:[
      "E|T",
      "A",
      "I",
      "M",
      "N"
    ]
  },
  {
    id:"everyday-nato-phonetic",
    group:"everyday",
    topic:"Language",
    family:"alphabet",
    prompt:"Name a code word in the NATO phonetic alphabet.",
    tiers:[
      "Alfa~Alpha|Bravo|Charlie|Delta|Echo",
      "Foxtrot|Golf|Hotel|Tango|Whiskey|Zulu",
      "India|Kilo|Mike|November|Oscar|Romeo|Sierra|Victor",
      "Juliett~Juliet|Lima|Papa|Quebec|Uniform|X-ray~Xray",
      "Yankee"
    ]
  },
  {
    id:"everyday-parts-of-speech",
    group:"everyday",
    topic:"Language",
    family:"grammar",
    prompt:"Name one of the eight traditional parts of speech in English grammar.",
    tiers:[
      "Noun|Verb|Adjective",
      "Adverb|Pronoun",
      "Preposition",
      "Conjunction",
      "Interjection"
    ]
  },
  {
    id:"everyday-qwerty-bottom-row",
    group:"everyday",
    topic:"Language",
    family:"keyboard",
    prompt:"Name a letter on the bottom letter row of a standard QWERTY keyboard.",
    tiers:[
      "Z|X|C",
      "V",
      "B",
      "M",
      "N"
    ]
  },
  {
    id:"everyday-qwerty-home-row",
    group:"everyday",
    topic:"Language",
    family:"keyboard",
    prompt:"Name a letter on the middle (\"home\") letter row of a standard QWERTY keyboard.",
    tiers:[
      "A|S|D",
      "F|L",
      "G|H",
      "J",
      "K"
    ]
  },
  {
    id:"everyday-qwerty-top-row",
    group:"everyday",
    topic:"Language",
    family:"keyboard",
    prompt:"Name a letter on the top letter row of a standard QWERTY keyboard.",
    tiers:[
      "Q|W|E",
      "R|T|P",
      "Y|O",
      "U",
      "I"
    ]
  },
  {
    id:"everyday-fed-reserve-cities",
    group:"everyday",
    topic:"Money",
    family:"finance",
    prompt:"Name one of the 12 U.S. cities that host a Federal Reserve Bank.",
    tiers:[
      "New York~New York City~NYC|Chicago|San Francisco",
      "Boston|Atlanta|Dallas",
      "Philadelphia|Cleveland|Minneapolis",
      "Richmond|St. Louis~Saint Louis",
      "Kansas City"
    ]
  },
  {
    id:"everyday-irs-filing-statuses",
    group:"everyday",
    topic:"Money",
    family:"finance",
    prompt:"Name one of the five U.S. federal income tax filing statuses.",
    tiers:[
      "Single",
      "Married filing jointly",
      "Head of household",
      "Married filing separately",
      "Qualifying surviving spouse~Qualifying widow~Qualifying widower"
    ]
  },
  {
    id:"everyday-us-bills",
    group:"everyday",
    topic:"Money",
    family:"currency",
    prompt:"Name a U.S. paper currency denomination currently in regular circulation ($1 to $100).",
    tiers:[
      "$1~1~One dollar|$20~20~Twenty dollars|$100~100~One hundred dollars",
      "$5~5~Five dollars",
      "$10~10~Ten dollars",
      "$50~50~Fifty dollars",
      "$2~2~Two dollars~$2 bill~Two dollar bill"
    ]
  },
  {
    id:"everyday-us-coins",
    group:"everyday",
    topic:"Money",
    family:"currency",
    prompt:"Name a circulating U.S. coin denomination (1 cent to $1).",
    tiers:[
      "Penny~1 cent~One cent|Quarter~25 cents~Twenty five cents",
      "Nickel~5 cents~Five cents",
      "Dime~10 cents~Ten cents",
      "Dollar coin~Dollar~$1~One dollar~Sacagawea dollar~Presidential dollar",
      "Half dollar~50 cents~Fifty cents~Kennedy half dollar"
    ]
  },
  {
    id:"everyday-guitar-tuning-notes",
    group:"everyday",
    topic:"Music",
    family:"music-theory",
    prompt:"Name a unique note letter in standard six-string guitar tuning (E–A–D–G–B–E).",
    tiers:[
      "E",
      "A",
      "G",
      "D",
      "B"
    ]
  },
  {
    id:"everyday-music-note-values",
    group:"everyday",
    topic:"Music",
    family:"music-theory",
    prompt:"Name one of the five standard musical note durations from whole note to sixteenth note.",
    tiers:[
      "Quarter note~Quarter",
      "Whole note~Whole",
      "Half note~Half",
      "Eighth note~Eighth",
      "Sixteenth note~Sixteenth"
    ]
  },
  {
    id:"everyday-musical-dynamics",
    group:"everyday",
    topic:"Music",
    family:"music-theory",
    prompt:"Name one of the six classic Italian musical dynamic markings from pp to ff.",
    tiers:[
      "Forte~f|Piano~p",
      "Fortissimo~ff",
      "Pianissimo~pp",
      "Mezzo forte~mf",
      "Mezzo piano~mp"
    ]
  },
  {
    id:"everyday-orchestra-strings",
    group:"everyday",
    topic:"Music",
    family:"instruments",
    prompt:"Name one of the five standard orchestral string instruments.",
    tiers:[
      "Violin",
      "Cello",
      "Double bass~Bass~Upright bass",
      "Viola",
      "Harp"
    ]
  },
  {
    id:"everyday-piano-white-keys",
    group:"everyday",
    topic:"Music",
    family:"music-theory",
    prompt:"Name one of the seven natural musical note letters (white keys on a piano).",
    tiers:[
      "C|G",
      "A|F",
      "D",
      "E",
      "B"
    ]
  },
  {
    id:"everyday-solfege",
    group:"everyday",
    topic:"Music",
    family:"music-theory",
    prompt:"Name one of the seven basic solfège syllables (Do–Ti).",
    tiers:[
      "Do~Doh|Re",
      "Mi|Fa",
      "La",
      "Sol~So",
      "Ti~Si"
    ]
  },
  {
    id:"everyday-twelve-days-christmas",
    group:"everyday",
    topic:"Music",
    family:"holidays",
    prompt:"Name one of the 12 gifts in the song “The Twelve Days of Christmas”.",
    tiers:[
      "Partridge in a pear tree~Partridge|Five golden rings~Golden rings~Gold rings",
      "Two turtle doves~Turtle doves|Three French hens~French hens|Twelve drummers drumming~Drummers drumming",
      "Four calling birds~Calling birds|Seven swans a-swimming~Swans a swimming|Six geese a-laying~Geese a laying",
      "Eight maids a-milking~Maids a milking|Nine ladies dancing~Ladies dancing|Ten lords a-leaping~Lords a leaping",
      "Eleven pipers piping~Pipers piping"
    ]
  },
  {
    id:"everyday-olympic-rings",
    group:"everyday",
    topic:"Olympics",
    family:"olympics",
    prompt:"Name one of the five colors of the Olympic rings.",
    tiers:[
      "Blue",
      "Red",
      "Yellow",
      "Green",
      "Black"
    ]
  },
  {
    id:"everyday-winter-olympics-disciplines",
    group:"everyday",
    topic:"Olympics",
    family:"olympics",
    prompt:"Name one of the 16 disciplines on the 2026 Winter Olympics program.",
    tiers:[
      "Figure skating|Ice hockey~Hockey|Snowboarding|Alpine skiing~Downhill skiing",
      "Curling|Bobsleigh~Bobsled|Speed skating|Ski jumping",
      "Cross-country skiing|Biathlon|Luge|Freestyle skiing",
      "Short track speed skating~Short track|Skeleton|Nordic combined",
      "Ski mountaineering"
    ]
  },
  {
    id:"everyday-clock-hours",
    group:"everyday",
    topic:"Reference",
    family:"clock",
    prompt:"Name an hour number on a standard 12-hour analog clock face.",
    tiers:[
      "12~Twelve|1~One|6~Six|3~Three",
      "9~Nine|2~Two|5~Five",
      "4~Four|7~Seven|10~Ten",
      "8~Eight",
      "11~Eleven"
    ]
  },
  {
    id:"everyday-compass-8",
    group:"everyday",
    topic:"Reference",
    family:"navigation",
    prompt:"Name one of the eight principal points on a compass rose (cardinal and intercardinal).",
    tiers:[
      "North~N|South~S|East~E|West~W",
      "Northeast~NE",
      "Northwest~NW",
      "Southeast~SE",
      "Southwest~SW"
    ]
  },
  {
    id:"everyday-girl-scouts-levels",
    group:"everyday",
    topic:"Reference",
    family:"scouting",
    prompt:"Name one of the six Girl Scouts of the USA grade-level programs (Daisy through Ambassador).",
    tiers:[
      "Brownie|Daisy",
      "Junior",
      "Cadette",
      "Senior",
      "Ambassador"
    ]
  },
  {
    id:"everyday-iso-a-paper",
    group:"everyday",
    topic:"Reference",
    family:"paper",
    prompt:"Name an ISO “A-series” paper size from A0 to A10.",
    tiers:[
      "A4|A3|A5",
      "A0|A1|A2",
      "A6|A7",
      "A8|A10",
      "A9"
    ]
  },
  {
    id:"everyday-roman-numerals-1-to-10",
    group:"everyday",
    topic:"Reference",
    family:"symbols",
    prompt:"Write a Roman numeral from I to X (1 through 10).",
    tiers:[
      "I|V|X",
      "II|III",
      "IV|VI",
      "VII|IX",
      "VIII"
    ]
  },
  {
    id:"everyday-scouts-bsa-ranks",
    group:"everyday",
    topic:"Reference",
    family:"scouting",
    prompt:"Name one of the seven ranks in Scouts BSA (Scout through Eagle).",
    tiers:[
      "Eagle~Eagle Scout|Scout",
      "First Class|Second Class",
      "Life",
      "Star",
      "Tenderfoot"
    ]
  },
  {
    id:"everyday-us-military-branches",
    group:"everyday",
    topic:"Reference",
    family:"military",
    prompt:"Name one of the six branches of the U.S. Armed Forces.",
    tiers:[
      "Army~U.S. Army|Navy~U.S. Navy",
      "Air Force~U.S. Air Force",
      "Marine Corps~Marines~U.S. Marine Corps",
      "Coast Guard~U.S. Coast Guard",
      "Space Force~U.S. Space Force"
    ]
  },
  {
    id:"everyday-baseball-positions",
    group:"everyday",
    topic:"Sports",
    family:"baseball",
    prompt:"Name one of the nine defensive fielding positions in baseball.",
    tiers:[
      "Pitcher|Catcher|Shortstop",
      "First baseman~First base|Third baseman~Third base",
      "Second baseman~Second base|Center fielder~Center field",
      "Left fielder~Left field",
      "Right fielder~Right field"
    ]
  },
  {
    id:"everyday-basketball-positions",
    group:"everyday",
    topic:"Sports",
    family:"basketball",
    prompt:"Name one of the five traditional positions in basketball.",
    tiers:[
      "Point guard~PG",
      "Center~C",
      "Shooting guard~SG",
      "Small forward~SF",
      "Power forward~PF"
    ]
  },
  {
    id:"everyday-boxing-original-weights",
    group:"everyday",
    topic:"Sports",
    family:"boxing",
    prompt:"Name one of the eight original (“glamour”) weight classes in boxing (Flyweight through Heavyweight).",
    tiers:[
      "Heavyweight|Lightweight|Middleweight",
      "Welterweight|Featherweight",
      "Bantamweight",
      "Flyweight",
      "Light heavyweight"
    ]
  },
  {
    id:"everyday-decathlon-events",
    group:"everyday",
    topic:"Sports",
    family:"track",
    prompt:"Name one of the 10 track and field events in the men’s Olympic decathlon.",
    tiers:[
      "100 meters~100m|Long jump|Shot put",
      "High jump|Pole vault|Javelin throw~Javelin",
      "400 meters~400m|Discus throw~Discus",
      "1500 meters~1500m",
      "110 meters hurdles~110m hurdles~110 meter hurdles"
    ]
  },
  {
    id:"everyday-football-oline",
    group:"everyday",
    topic:"Sports",
    family:"football",
    prompt:"Name one of the five offensive line positions in American football.",
    tiers:[
      "Center",
      "Left tackle",
      "Right tackle",
      "Left guard",
      "Right guard"
    ]
  },
  {
    id:"everyday-football-scoring",
    group:"everyday",
    topic:"Sports",
    family:"football",
    prompt:"Name one of the five ways to score points in American football.",
    tiers:[
      "Touchdown~TD",
      "Field goal~FG",
      "Safety",
      "Extra point~PAT~Point after touchdown",
      "Two-point conversion~2-point conversion~Two point conversion"
    ]
  },
  {
    id:"everyday-heptathlon-events",
    group:"everyday",
    topic:"Sports",
    family:"track",
    prompt:"Name one of the seven events in the women’s Olympic heptathlon.",
    tiers:[
      "200 meters~200m|Long jump",
      "High jump|Shot put",
      "Javelin throw~Javelin",
      "800 meters~800m",
      "100 meters hurdles~100m hurdles~100 meter hurdles"
    ]
  },
  {
    id:"everyday-hockey-positions",
    group:"everyday",
    topic:"Sports",
    family:"hockey",
    prompt:"Name one of the six player positions on the ice in ice hockey.",
    tiers:[
      "Goalie~Goaltender|Center",
      "Left wing",
      "Right wing",
      "Left defenseman~Left defense",
      "Right defenseman~Right defense"
    ]
  },
  {
    id:"everyday-major-us-pro-leagues",
    group:"everyday",
    topic:"Sports",
    family:"pro-leagues",
    prompt:"Name one of the five major North American men’s professional team sports leagues.",
    tiers:[
      "NFL~National Football League",
      "NBA~National Basketball Association",
      "MLB~Major League Baseball",
      "NHL~National Hockey League",
      "MLS~Major League Soccer"
    ]
  },
  {
    id:"everyday-mens-gymnastics",
    group:"everyday",
    topic:"Sports",
    family:"olympics",
    prompt:"Name one of the six men’s artistic gymnastics apparatuses at the Summer Olympics.",
    tiers:[
      "Floor exercise~Floor|Vault",
      "Pommel horse",
      "Still rings~Rings",
      "Parallel bars",
      "Horizontal bar~High bar"
    ]
  },
  {
    id:"everyday-modern-pentathlon",
    group:"everyday",
    topic:"Sports",
    family:"olympics",
    prompt:"Name one of the five sports in the Olympic modern pentathlon (1912–2024).",
    tiers:[
      "Swimming",
      "Fencing",
      "Running~Cross-country running",
      "Shooting~Pistol shooting",
      "Equestrian~Show jumping~Riding"
    ]
  },
  {
    id:"everyday-olympic-field-events",
    group:"everyday",
    topic:"Sports",
    family:"track",
    prompt:"Name one of the eight Olympic track-and-field jumping and throwing (“field”) events.",
    tiers:[
      "Long jump|High jump|Pole vault",
      "Shot put|Javelin throw~Javelin",
      "Triple jump",
      "Discus throw~Discus",
      "Hammer throw~Hammer"
    ]
  },
  {
    id:"everyday-olympic-freestyle-swim",
    group:"everyday",
    topic:"Sports",
    family:"swimming",
    prompt:"Name one of the six individual freestyle swimming distances at the Summer Olympics.",
    tiers:[
      "100 meters~100m|50 meters~50m",
      "200 meters~200m",
      "400 meters~400m",
      "1500 meters~1500m",
      "800 meters~800m"
    ]
  },
  {
    id:"everyday-olympic-track-flat",
    group:"everyday",
    topic:"Sports",
    family:"track",
    prompt:"Name one of the eight individual flat running distances (100m through the marathon) at the Summer Olympics.",
    tiers:[
      "100 meters~100m|Marathon",
      "200 meters~200m|400 meters~400m",
      "800 meters~800m|1500 meters~1500m",
      "5000 meters~5000m~5K",
      "10000 meters~10~000 meters~10000m~10K"
    ]
  },
  {
    id:"everyday-tennis-scores",
    group:"everyday",
    topic:"Sports",
    family:"tennis",
    prompt:"Name a standard score call in a tennis game (from Love through Advantage).",
    tiers:[
      "Love~0|15~Fifteen",
      "30~Thirty",
      "40~Forty",
      "Deuce",
      "Advantage~Ad"
    ]
  },
  {
    id:"everyday-keyboard-function-keys",
    group:"everyday",
    topic:"Technology",
    family:"keyboard",
    prompt:"Name a standard PC function key from F1 to F12.",
    tiers:[
      "F1|F5|F12",
      "F2|F4|F11",
      "F3|F8|F10",
      "F6|F7",
      "F9"
    ]
  },
  {
    id:"everyday-us-interstates-0s",
    group:"everyday",
    topic:"Transport",
    family:"highways",
    prompt:"Name one of the seven major east–west U.S. Interstate highways ending in 0 (I-10 through I-90).",
    tiers:[
      "I-10~10~Interstate 10|I-90~90~Interstate 90",
      "I-80~80~Interstate 80|I-40~40~Interstate 40",
      "I-70~70~Interstate 70",
      "I-20~20~Interstate 20",
      "I-30~30~Interstate 30"
    ]
  },
  {
    id:"everyday-us-interstates-5s",
    group:"everyday",
    topic:"Transport",
    family:"highways",
    prompt:"Name one of the 10 major north–south U.S. Interstate highways ending in 5 (I-5 through I-95).",
    tiers:[
      "I-95~95~Interstate 95|I-5~5~Interstate 5",
      "I-75~75~Interstate 75|I-35~35~Interstate 35|I-15~15~Interstate 15",
      "I-25~25~Interstate 25|I-65~65~Interstate 65",
      "I-55~55~Interstate 55|I-85~85~Interstate 85",
      "I-45~45~Interstate 45"
    ]
  },
  {
    id:"world-ivy-league",
    group:"world",
    topic:"Education",
    family:"universities",
    prompt:"Name one of the eight Ivy League universities.",
    tiers:[
      "Harvard~Harvard University|Yale~Yale University|Princeton~Princeton University",
      "Columbia~Columbia University|Cornell~Cornell University",
      "Brown~Brown University",
      "University of Pennsylvania~Penn~UPenn",
      "Dartmouth~Dartmouth College"
    ]
  },
  {
    id:"world-us-service-academies",
    group:"world",
    topic:"Education",
    family:"military",
    prompt:"Name one of the five U.S. federal military service academies.",
    tiers:[
      "West Point~U.S. Military Academy~USMA",
      "Naval Academy~Annapolis~U.S. Naval Academy~USNA",
      "Air Force Academy~U.S. Air Force Academy~USAFA",
      "Coast Guard Academy~U.S. Coast Guard Academy~USCGA",
      "Merchant Marine Academy~Kings Point~U.S. Merchant Marine Academy~USMMA"
    ]
  },
  {
    id:"world-arabian-peninsula",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven sovereign countries of the Arabian Peninsula.",
    tiers:[
      "Saudi Arabia|United Arab Emirates~UAE",
      "Qatar|Kuwait",
      "Oman",
      "Yemen",
      "Bahrain"
    ]
  },
  {
    id:"world-australian-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name the capital city of an Australian state or mainland territory (including Canberra).",
    tiers:[
      "Sydney|Melbourne|Canberra",
      "Brisbane|Perth",
      "Adelaide",
      "Hobart",
      "Darwin"
    ]
  },
  {
    id:"world-australian-states",
    group:"world",
    topic:"Geography",
    family:"regions",
    prompt:"Name one of Australia’s six states (excluding territories).",
    tiers:[
      "New South Wales~NSW|Victoria",
      "Queensland",
      "Western Australia",
      "Tasmania",
      "South Australia"
    ]
  },
  {
    id:"world-baltic-sea-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the nine sovereign countries that border the Baltic Sea.",
    tiers:[
      "Sweden|Finland|Germany",
      "Poland|Denmark|Russia",
      "Estonia",
      "Latvia",
      "Lithuania"
    ]
  },
  {
    id:"world-black-sea",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the six sovereign countries that border the Black Sea.",
    tiers:[
      "Ukraine|Russia",
      "Türkiye~Turkey",
      "Romania",
      "Bulgaria",
      "Georgia"
    ]
  },
  {
    id:"world-brics-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name a national capital city of one of the five original BRICS countries (2010–2023).",
    tiers:[
      "Beijing~Peking",
      "Moscow",
      "New Delhi~Delhi",
      "Brasília~Brasilia",
      "Pretoria~Cape Town~Bloemfontein"
    ]
  },
  {
    id:"world-brics-original",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the five BRICS member countries (2010–2023).",
    tiers:[
      "China",
      "India",
      "Russia",
      "Brazil",
      "South Africa"
    ]
  },
  {
    id:"world-canada-border-us",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the 13 U.S. states that share a land or water border with Canada.",
    tiers:[
      "New York~NY|Washington~WA|Michigan~MI|Alaska~AK",
      "Maine~ME|Minnesota~MN|Montana~MT|Vermont~VT",
      "New Hampshire~NH|North Dakota~ND|Idaho~ID",
      "Ohio~OH",
      "Pennsylvania~PA"
    ]
  },
  {
    id:"world-canadian-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name the capital city of a Canadian province or territory.",
    tiers:[
      "Toronto|Quebec City|Edmonton",
      "Winnipeg|Victoria|Halifax",
      "Regina|St. John’s~Saint Johns|Fredericton",
      "Charlottetown|Whitehorse|Yellowknife",
      "Iqaluit"
    ]
  },
  {
    id:"world-canadian-provinces",
    group:"world",
    topic:"Geography",
    family:"regions",
    prompt:"Name one of Canada’s 10 provinces (excluding the three territories).",
    tiers:[
      "Ontario|Quebec|British Columbia~BC",
      "Alberta|Nova Scotia",
      "Manitoba|Saskatchewan",
      "New Brunswick|Newfoundland and Labrador~Newfoundland",
      "Prince Edward Island~PEI"
    ]
  },
  {
    id:"world-caribbean-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 13 sovereign island countries in the Caribbean.",
    tiers:[
      "Jamaica|Cuba|Bahamas",
      "Dominican Republic|Haiti|Barbados",
      "Trinidad and Tobago|Saint Lucia|Grenada",
      "Antigua and Barbuda|Dominica|Saint Kitts and Nevis",
      "Saint Vincent and the Grenadines"
    ]
  },
  {
    id:"world-caspian-sea",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the five countries that border the Caspian Sea.",
    tiers:[
      "Russia",
      "Iran",
      "Kazakhstan",
      "Azerbaijan",
      "Turkmenistan"
    ]
  },
  {
    id:"world-central-america",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven sovereign countries of Central America.",
    tiers:[
      "Costa Rica|Panama",
      "Guatemala|Honduras",
      "Nicaragua",
      "El Salvador",
      "Belize~British Honduras"
    ]
  },
  {
    id:"world-continents",
    group:"world",
    topic:"Geography",
    family:"continents",
    prompt:"Name one of the seven continents (seven-continent model).",
    tiers:[
      "North America|Asia",
      "Europe|Africa",
      "South America",
      "Australia~Oceania",
      "Antarctica"
    ]
  },
  {
    id:"world-countries-border-china",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 14 countries that share a land border with China.",
    tiers:[
      "India|Russia|North Korea|Vietnam",
      "Mongolia|Nepal|Pakistan",
      "Kazakhstan|Laos|Myanmar~Burma|Afghanistan",
      "Bhutan|Kyrgyzstan",
      "Tajikistan"
    ]
  },
  {
    id:"world-countries-border-france",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the eight sovereign countries that share a land border with metropolitan France.",
    tiers:[
      "Spain~España|Italy~Italia|Germany~Deutschland",
      "Switzerland|Belgium",
      "Luxembourg",
      "Monaco",
      "Andorra"
    ]
  },
  {
    id:"world-countries-border-germany",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the nine countries that share a land border with Germany.",
    tiers:[
      "France|Poland|Austria|Switzerland",
      "Netherlands~Holland|Belgium",
      "Denmark",
      "Czechia~Czech Republic",
      "Luxembourg"
    ]
  },
  {
    id:"world-countries-border-russia",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 14 countries that share a land border with Russia.",
    tiers:[
      "Ukraine|China|Finland|Poland",
      "Belarus|Norway|North Korea|Georgia",
      "Kazakhstan|Mongolia|Estonia|Latvia",
      "Lithuania",
      "Azerbaijan"
    ]
  },
  {
    id:"world-countries-ending-land",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven sovereign UN member countries whose English name ends in “-land”.",
    tiers:[
      "Ireland|Switzerland",
      "Finland|Poland",
      "Iceland",
      "New Zealand",
      "Thailand"
    ]
  },
  {
    id:"world-countries-stan",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven sovereign UN member countries whose English name ends in “-stan”.",
    tiers:[
      "Pakistan|Afghanistan",
      "Kazakhstan|Uzbekistan",
      "Kyrgyzstan",
      "Turkmenistan",
      "Tajikistan"
    ]
  },
  {
    id:"world-countries-starting-a",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 11 UN member countries starting with the letter A.",
    tiers:[
      "Australia|Argentina|Austria",
      "Afghanistan|Algeria|Albania",
      "Armenia|Angola|Azerbaijan",
      "Andorra",
      "Antigua and Barbuda~Antigua Barbuda"
    ]
  },
  {
    id:"world-countries-starting-b",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 17 UN member countries starting with the letter B.",
    tiers:[
      "Brazil~Brasil|Belgium|Bahamas",
      "Bangladesh|Bolivia|Bulgaria|Belarus",
      "Barbados|Belize|Botswana|Bosnia and Herzegovina~Bosnia",
      "Bahrain|Benin|Bhutan|Brunei|Burkina Faso",
      "Burundi"
    ]
  },
  {
    id:"world-countries-starting-d-f",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven UN member countries starting with the letter D or F.",
    tiers:[
      "France|Denmark",
      "Finland|Dominican Republic",
      "Fiji",
      "Dominica",
      "Djibouti"
    ]
  },
  {
    id:"world-countries-starting-e",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the eight UN member countries starting with the letter E.",
    tiers:[
      "Egypt|Ethiopia",
      "Ecuador|El Salvador",
      "Estonia|Eritrea",
      "Equatorial Guinea",
      "Eswatini~Swaziland"
    ]
  },
  {
    id:"world-countries-starting-g",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 11 UN member countries starting with the letter G.",
    tiers:[
      "Germany~Deutschland|Greece",
      "Ghana|Guatemala|Georgia",
      "Guinea|Guyana|Grenada",
      "Gabon|Gambia",
      "Guinea-Bissau"
    ]
  },
  {
    id:"world-countries-starting-i",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the eight UN member countries starting with the letter I.",
    tiers:[
      "Italy~Italia|India|Ireland",
      "Iceland|Israel",
      "Indonesia",
      "Iran",
      "Iraq"
    ]
  },
  {
    id:"world-countries-starting-j-h",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the six UN member countries starting with the letter H or J.",
    tiers:[
      "Japan|Jamaica",
      "Haiti",
      "Hungary",
      "Jordan",
      "Honduras"
    ]
  },
  {
    id:"world-countries-starting-k",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the five UN member countries starting with the letter K.",
    tiers:[
      "Kenya",
      "Kuwait",
      "Kazakhstan",
      "Kyrgyzstan",
      "Kiribati"
    ]
  },
  {
    id:"world-countries-starting-l",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the nine UN member countries starting with the letter L.",
    tiers:[
      "Lebanon|Luxembourg",
      "Libya|Laos",
      "Lithuania|Latvia",
      "Liberia|Liechtenstein",
      "Lesotho"
    ]
  },
  {
    id:"world-countries-starting-m",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 18 UN member countries starting with the letter M.",
    tiers:[
      "Mexico|Morocco|Malaysia",
      "Madagascar|Monaco|Mongolia|Malta",
      "Mali|Maldives|Moldova|Montenegro|Myanmar~Burma",
      "Malawi|Mauritius|Mauritania|Mozambique|Marshall Islands",
      "Micronesia~Federated States of Micronesia~FSM"
    ]
  },
  {
    id:"world-countries-starting-n",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 11 UN member countries starting with the letter N.",
    tiers:[
      "Norway|Netherlands~Holland|New Zealand",
      "Nigeria|Nepal|North Korea",
      "Nicaragua|Niger|Namibia",
      "North Macedonia~Macedonia",
      "Nauru"
    ]
  },
  {
    id:"world-countries-starting-p",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the nine UN member countries starting with the letter P.",
    tiers:[
      "Poland|Portugal|Peru",
      "Philippines|Pakistan|Panama",
      "Paraguay",
      "Papua New Guinea~PNG",
      "Palau"
    ]
  },
  {
    id:"world-countries-starting-s",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 26 UN member countries starting with the letter S.",
    tiers:[
      "Spain~España|Sweden|Switzerland|South Korea|South Africa",
      "Singapore|Saudi Arabia|Serbia|Slovakia",
      "Slovenia|Somalia|Sri Lanka|Sudan|Syria|Senegal|Samoa",
      "Sierra Leone|South Sudan|Suriname|Seychelles|San Marino|Saint Lucia",
      "São Tomé and Príncipe~Sao Tome and Principe"
    ]
  },
  {
    id:"world-countries-starting-t",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 11 UN member countries starting with the letter T.",
    tiers:[
      "Thailand|Türkiye~Turkey",
      "Tanzania|Tunisia",
      "Trinidad and Tobago|Togo|Tonga",
      "Turkmenistan|Tajikistan|Timor-Leste~East Timor",
      "Tuvalu"
    ]
  },
  {
    id:"world-countries-starting-u",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven UN member countries starting with the letter U.",
    tiers:[
      "United States~US~USA~United States of America~America|United Kingdom~UK~Britain~Great Britain",
      "Ukraine",
      "United Arab Emirates~UAE|Uruguay",
      "Uganda",
      "Uzbekistan"
    ]
  },
  {
    id:"world-countries-top-10-area",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 10 largest sovereign countries in the world by total area.",
    tiers:[
      "Russia|Canada|China|United States~US~USA~America",
      "Brazil|Australia|India",
      "Argentina",
      "Kazakhstan",
      "Algeria"
    ]
  },
  {
    id:"world-danube-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 10 countries the Danube River flows through or borders.",
    tiers:[
      "Germany|Austria",
      "Hungary|Romania|Serbia",
      "Croatia|Bulgaria|Slovakia",
      "Ukraine",
      "Moldova"
    ]
  },
  {
    id:"world-eight-thousanders",
    group:"world",
    topic:"Geography",
    family:"mountains",
    prompt:"Name one of the 14 mountains on Earth over 8,000 meters high (“eight-thousanders”).",
    tiers:[
      "Mount Everest~Everest|K2",
      "Annapurna|Kangchenjunga|Lhotse",
      "Makalu|Cho Oyu|Nanga Parbat|Manaslu",
      "Dhaulagiri|Broad Peak|Gasherbrum I|Gasherbrum II",
      "Shishapangma"
    ]
  },
  {
    id:"world-eu-members",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 27 member countries of the European Union.",
    tiers:[
      "France|Germany~Deutschland|Italy~Italia|Spain~España",
      "Poland|Netherlands~Holland~Nederland|Belgium|Greece|Portugal|Sweden|Ireland~Republic of Ireland~Éire|Austria",
      "Denmark|Finland|Czechia~Czech Republic|Hungary|Romania|Croatia|Bulgaria|Slovakia~Slovak Republic",
      "Estonia|Latvia|Lithuania|Luxembourg|Cyprus|Malta",
      "Slovenia"
    ]
  },
  {
    id:"world-europe-landlocked",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 14 landlocked sovereign countries located wholly in Europe.",
    tiers:[
      "Switzerland|Austria|Vatican City~Vatican",
      "Hungary|Czechia~Czech Republic|Luxembourg",
      "Slovakia|Serbia|Belarus",
      "Andorra|Liechtenstein|San Marino|Moldova",
      "North Macedonia~Macedonia"
    ]
  },
  {
    id:"world-european-microstates",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the six widely recognized European microstates.",
    tiers:[
      "Vatican City~Vatican|Monaco",
      "Malta",
      "Andorra",
      "San Marino",
      "Liechtenstein"
    ]
  },
  {
    id:"world-european-monarchies",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 12 sovereign monarchies in Europe today.",
    tiers:[
      "United Kingdom~UK~Britain|Spain~España|Sweden",
      "Norway|Denmark|Netherlands~Holland",
      "Belgium|Monaco|Vatican City~Vatican",
      "Luxembourg|Andorra",
      "Liechtenstein"
    ]
  },
  {
    id:"world-french-regions-metro",
    group:"world",
    topic:"Geography",
    family:"regions",
    prompt:"Name one of the 13 metropolitan regions of France.",
    tiers:[
      "Île-de-France~Ile de France|Normandy~Normandie|Brittany~Bretagne",
      "Provence-Alpes-Côte d’Azur~PACA|Corsica~Corse|Auvergne-Rhône-Alpes",
      "Nouvelle-Aquitaine|Occitanie|Grand Est",
      "Hauts-de-France|Pays de la Loire|Bourgogne-Franche-Comté",
      "Centre-Val de Loire"
    ]
  },
  {
    id:"world-g20-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 19 sovereign member countries of the G20.",
    tiers:[
      "United States~US~USA~America|United Kingdom~UK|China|France|Germany",
      "Japan|Canada|Italy|India|Brazil",
      "Australia|Mexico|Russia|South Korea",
      "South Africa|Saudi Arabia|Türkiye~Turkey|Argentina",
      "Indonesia"
    ]
  },
  {
    id:"world-g7",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the seven member countries of the G7.",
    tiers:[
      "United States~US~USA~United States of America~America|United Kingdom~UK~Great Britain~Britain",
      "France|Germany~Deutschland",
      "Canada",
      "Japan",
      "Italy~Italia"
    ]
  },
  {
    id:"world-g7-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name the capital city of one of the seven member countries of the G7.",
    tiers:[
      "Washington, D.C.~Washington DC~Washington|London|Paris",
      "Tokyo",
      "Rome",
      "Berlin",
      "Ottawa"
    ]
  },
  {
    id:"world-great-lakes",
    group:"world",
    topic:"Geography",
    family:"lakes",
    prompt:"Name one of the five Great Lakes of North America.",
    tiers:[
      "Lake Superior~Superior",
      "Lake Michigan~Michigan",
      "Lake Huron~Huron",
      "Lake Erie~Erie",
      "Lake Ontario~Ontario"
    ]
  },
  {
    id:"world-italian-regions",
    group:"world",
    topic:"Geography",
    family:"regions",
    prompt:"Name one of the 20 administrative regions of Italy.",
    tiers:[
      "Tuscany~Toscana|Sicily~Sicilia|Lombardy~Lombardia|Lazio",
      "Veneto|Campania|Sardinia~Sardegna|Piedmont~Piemonte|Emilia-Romagna",
      "Liguria|Puglia~Apulia|Calabria|Umbria|Abruzzo",
      "Trentino-South Tyrol~Trentino Alto Adige~South Tyrol|Friuli-Venezia Giulia|Marche|Aosta Valley~Valle d’Aosta|Basilicata",
      "Molise"
    ]
  },
  {
    id:"world-mediterranean-eu",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the eight European Union countries that border the Mediterranean Sea.",
    tiers:[
      "Italy|Spain|France",
      "Greece|Croatia",
      "Malta",
      "Cyprus",
      "Slovenia"
    ]
  },
  {
    id:"world-nordic-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name the capital city of one of the five Nordic countries.",
    tiers:[
      "Stockholm",
      "Oslo",
      "Copenhagen",
      "Helsinki",
      "Reykjavik~Reykjavík"
    ]
  },
  {
    id:"world-nordic-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the five sovereign Nordic countries.",
    tiers:[
      "Sweden",
      "Norway",
      "Denmark",
      "Finland",
      "Iceland"
    ]
  },
  {
    id:"world-nyc-boroughs",
    group:"world",
    topic:"Geography",
    family:"cities",
    prompt:"Name one of the five boroughs of New York City.",
    tiers:[
      "Manhattan~New York County",
      "Brooklyn~Kings County",
      "Queens~Queens County",
      "The Bronx~Bronx~Bronx County",
      "Staten Island~Richmond County"
    ]
  },
  {
    id:"world-oceania-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 14 sovereign UN member countries in Oceania.",
    tiers:[
      "Australia|New Zealand",
      "Fiji|Samoa|Papua New Guinea~PNG",
      "Tonga|Solomon Islands|Vanuatu",
      "Micronesia|Marshall Islands|Palau|Kiribati|Tuvalu",
      "Nauru"
    ]
  },
  {
    id:"world-oceans",
    group:"world",
    topic:"Geography",
    family:"oceans",
    prompt:"Name one of the five named oceans on Earth.",
    tiers:[
      "Pacific Ocean~Pacific",
      "Atlantic Ocean~Atlantic",
      "Indian Ocean~Indian",
      "Arctic Ocean~Arctic",
      "Southern Ocean~Southern~Antarctic Ocean~Antarctic"
    ]
  },
  {
    id:"world-persian-gulf",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the eight countries that border the Persian Gulf.",
    tiers:[
      "Saudi Arabia|Iran",
      "United Arab Emirates~UAE|Qatar",
      "Iraq|Kuwait",
      "Bahrain",
      "Oman"
    ]
  },
  {
    id:"world-rhine-countries",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the six countries the Rhine River flows through or borders.",
    tiers:[
      "Germany|France",
      "Switzerland",
      "Netherlands~Holland",
      "Austria",
      "Liechtenstein"
    ]
  },
  {
    id:"world-south-america",
    group:"world",
    topic:"Geography",
    family:"countries",
    prompt:"Name one of the 12 sovereign countries of South America.",
    tiers:[
      "Brazil~Brasil|Argentina|Colombia",
      "Chile|Peru|Venezuela~Bolivarian Republic of Venezuela",
      "Ecuador|Bolivia~Plurinational State of Bolivia|Uruguay",
      "Paraguay|Guyana",
      "Suriname~Surinam"
    ]
  },
  {
    id:"world-un-sc-capitals",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name the capital city of one of the five permanent members of the UN Security Council.",
    tiers:[
      "Washington, D.C.~Washington DC~Washington",
      "London",
      "Paris",
      "Moscow",
      "Beijing~Peking"
    ]
  },
  {
    id:"world-us-50-state-timezones",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six standard time zones covering the 50 U.S. states.",
    tiers:[
      "Eastern~Eastern Time~ET~EST",
      "Pacific~Pacific Time~PT~PST",
      "Central~Central Time~CT~CST",
      "Mountain~Mountain Time~MT~MST|Alaska~Alaska Time~AKT",
      "Hawaii-Aleutian~Hawaii Time~HST~Hawaii"
    ]
  },
  {
    id:"world-us-capitals-starting-a",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name one of the five U.S. state capitals starting with the letter A.",
    tiers:[
      "Atlanta",
      "Austin",
      "Albany",
      "Annapolis",
      "Augusta"
    ]
  },
  {
    id:"world-us-capitals-starting-c",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name one of the six U.S. state capitals starting with the letter C.",
    tiers:[
      "Columbus|Columbia",
      "Charleston",
      "Concord",
      "Carson City",
      "Cheyenne"
    ]
  },
  {
    id:"world-us-capitals-starting-s",
    group:"world",
    topic:"Geography",
    family:"capitals",
    prompt:"Name one of the six U.S. state capitals starting with the letter S.",
    tiers:[
      "Sacramento|Salt Lake City",
      "Springfield",
      "Santa Fe",
      "Saint Paul~St. Paul",
      "Salem"
    ]
  },
  {
    id:"world-us-cities-top-10",
    group:"world",
    topic:"Geography",
    family:"cities",
    prompt:"Name one of the 10 most populous U.S. cities in the 2020 Census.",
    tiers:[
      "New York City~New York~NYC|Los Angeles~LA|Chicago",
      "Houston|Phoenix|Philadelphia~Philly",
      "Dallas|San Diego",
      "San Antonio",
      "San Jose"
    ]
  },
  {
    id:"world-us-states-border-arkansas",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a border with Arkansas.",
    tiers:[
      "Texas~TX|Tennessee~TN",
      "Louisiana~LA",
      "Missouri~MO",
      "Oklahoma~OK",
      "Mississippi~MS"
    ]
  },
  {
    id:"world-us-states-border-georgia",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with Georgia.",
    tiers:[
      "Florida~FL",
      "Alabama~AL",
      "South Carolina~SC",
      "Tennessee~TN",
      "North Carolina~NC"
    ]
  },
  {
    id:"world-us-states-border-idaho",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a land border with Idaho.",
    tiers:[
      "Washington~WA|Oregon~OR",
      "Montana~MT",
      "Utah~UT",
      "Nevada~NV",
      "Wyoming~WY"
    ]
  },
  {
    id:"world-us-states-border-illinois",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with Illinois.",
    tiers:[
      "Wisconsin~WI",
      "Indiana~IN",
      "Missouri~MO",
      "Iowa~IA",
      "Kentucky~KY"
    ]
  },
  {
    id:"world-us-states-border-iowa",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a land border with Iowa.",
    tiers:[
      "Illinois~IL|Minnesota~MN",
      "Wisconsin~WI",
      "Missouri~MO",
      "Nebraska~NE",
      "South Dakota~SD"
    ]
  },
  {
    id:"world-us-states-border-kentucky",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the seven U.S. states that share a border with Kentucky.",
    tiers:[
      "Ohio~OH|Indiana~IN",
      "Tennessee~TN",
      "Virginia~VA|Illinois~IL",
      "West Virginia~WV",
      "Missouri~MO"
    ]
  },
  {
    id:"world-us-states-border-missouri",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the eight U.S. states that share a border with Missouri.",
    tiers:[
      "Illinois~IL|Kansas~KS",
      "Iowa~IA|Arkansas~AR",
      "Tennessee~TN|Kentucky~KY",
      "Oklahoma~OK",
      "Nebraska~NE"
    ]
  },
  {
    id:"world-us-states-border-nebraska",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a border with Nebraska.",
    tiers:[
      "Kansas~KS|Iowa~IA",
      "Colorado~CO",
      "Missouri~MO",
      "South Dakota~SD",
      "Wyoming~WY"
    ]
  },
  {
    id:"world-us-states-border-nevada",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with Nevada.",
    tiers:[
      "California~CA",
      "Arizona~AZ",
      "Utah~UT",
      "Oregon~OR",
      "Idaho~ID"
    ]
  },
  {
    id:"world-us-states-border-ny",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with New York.",
    tiers:[
      "New Jersey~NJ",
      "Pennsylvania~PA",
      "Connecticut~CT",
      "Massachusetts~MA",
      "Vermont~VT"
    ]
  },
  {
    id:"world-us-states-border-ohio",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with Ohio.",
    tiers:[
      "Michigan~MI",
      "Pennsylvania~PA",
      "Indiana~IN",
      "Kentucky~KY",
      "West Virginia~WV"
    ]
  },
  {
    id:"world-us-states-border-oklahoma",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a border with Oklahoma.",
    tiers:[
      "Texas~TX|Kansas~KS",
      "Arkansas~AR",
      "Missouri~MO",
      "Colorado~CO",
      "New Mexico~NM"
    ]
  },
  {
    id:"world-us-states-border-pennsylvania",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a border with Pennsylvania.",
    tiers:[
      "New York~NY|New Jersey~NJ",
      "Ohio~OH",
      "Maryland~MD",
      "Delaware~DE",
      "West Virginia~WV"
    ]
  },
  {
    id:"world-us-states-border-south-dakota",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a border with South Dakota.",
    tiers:[
      "North Dakota~ND|Minnesota~MN",
      "Montana~MT",
      "Wyoming~WY",
      "Iowa~IA",
      "Nebraska~NE"
    ]
  },
  {
    id:"world-us-states-border-tennessee",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the eight U.S. states that share a border with Tennessee.",
    tiers:[
      "Kentucky~KY|Georgia~GA|North Carolina~NC",
      "Alabama~AL|Mississippi~MS",
      "Virginia~VA",
      "Arkansas~AR",
      "Missouri~MO"
    ]
  },
  {
    id:"world-us-states-border-virginia",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a land border with Virginia.",
    tiers:[
      "Maryland~MD",
      "North Carolina~NC",
      "West Virginia~WV",
      "Tennessee~TN",
      "Kentucky~KY"
    ]
  },
  {
    id:"world-us-states-border-west-virginia",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that share a border with West Virginia.",
    tiers:[
      "Virginia~VA",
      "Ohio~OH",
      "Pennsylvania~PA",
      "Kentucky~KY",
      "Maryland~MD"
    ]
  },
  {
    id:"world-us-states-border-wyoming",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states that share a land border with Wyoming.",
    tiers:[
      "Colorado~CO|Montana~MT",
      "Utah~UT",
      "Idaho~ID",
      "South Dakota~SD",
      "Nebraska~NE"
    ]
  },
  {
    id:"world-us-states-cardinal-dir",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states with a compass direction (North, South, or West) in its name.",
    tiers:[
      "North Carolina~NC",
      "South Carolina~SC",
      "West Virginia~WV",
      "South Dakota~SD",
      "North Dakota~ND"
    ]
  },
  {
    id:"world-us-states-double-letter",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the nine U.S. states with a double letter in its name (like Hawaii or Mississippi).",
    tiers:[
      "Mississippi~MS|Hawaii~HI|Tennessee~TN",
      "Illinois~IL|Massachusetts~MA",
      "Pennsylvania~PA|Minnesota~MN",
      "Missouri~MO",
      "Connecticut~CT"
    ]
  },
  {
    id:"world-us-states-ending-a",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name a U.S. state whose name ends with the letter A.",
    tiers:[
      "California~CA|Florida~FL|Georgia~GA|Alabama~AL|Virginia~VA",
      "Arizona~AZ|Alaska~AK|Pennsylvania~PA|Indiana~IN|Louisiana~LA",
      "Minnesota~MN|North Carolina~NC|South Carolina~SC|Nevada~NV|Oklahoma~OK",
      "Iowa~IA|Montana~MT|Nebraska~NE|West Virginia~WV|South Dakota~SD",
      "North Dakota~ND"
    ]
  },
  {
    id:"world-us-states-ending-n-o",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name a U.S. state whose name ends with the letter N or O.",
    tiers:[
      "Ohio~OH|Colorado~CO|Michigan~MI",
      "Washington~WA|Oregon~OR",
      "Wisconsin~WI",
      "New Mexico~NM",
      "Idaho~ID"
    ]
  },
  {
    id:"world-us-states-ending-s",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states whose name ends with the letter S.",
    tiers:[
      "Texas~TX",
      "Illinois~IL",
      "Kansas~KS",
      "Massachusetts~MA",
      "Arkansas~AR"
    ]
  },
  {
    id:"world-us-states-great-lakes",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the eight U.S. states that border the Great Lakes.",
    tiers:[
      "Michigan~MI|New York~NY",
      "Illinois~IL|Ohio~OH",
      "Wisconsin~WI|Minnesota~MN",
      "Indiana~IN",
      "Pennsylvania~PA"
    ]
  },
  {
    id:"world-us-states-gulf",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that border the Gulf of Mexico.",
    tiers:[
      "Florida~FL",
      "Texas~TX",
      "Louisiana~LA",
      "Alabama~AL",
      "Mississippi~MS"
    ]
  },
  {
    id:"world-us-states-long-one-word",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six one-word U.S. states with 10 or more letters.",
    tiers:[
      "California~CA|Washington~WA",
      "Pennsylvania~PA",
      "Mississippi~MS",
      "Massachusetts~MA",
      "Connecticut~CT"
    ]
  },
  {
    id:"world-us-states-m",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name a U.S. state starting with the letter M.",
    tiers:[
      "Michigan~MI|Massachusetts~MA|Maine~ME",
      "Maryland~MD|Minnesota~MN",
      "Missouri~MO",
      "Mississippi~MS",
      "Montana~MT"
    ]
  },
  {
    id:"world-us-states-mississippi-river",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the 10 U.S. states that border (or contain the source of) the Mississippi River.",
    tiers:[
      "Louisiana~LA|Minnesota~MN|Missouri~MO",
      "Illinois~IL|Mississippi~MS|Tennessee~TN",
      "Wisconsin~WI|Kentucky~KY",
      "Iowa~IA",
      "Arkansas~AR"
    ]
  },
  {
    id:"world-us-states-n",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name a U.S. state starting with the letter N.",
    tiers:[
      "New York~NY|New Jersey~NJ|North Carolina~NC",
      "Nevada~NV|New Mexico~NM",
      "Nebraska~NE",
      "New Hampshire~NH",
      "North Dakota~ND"
    ]
  },
  {
    id:"world-us-states-new-england",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states in New England.",
    tiers:[
      "Massachusetts~MA|Maine~ME",
      "Connecticut~CT",
      "Vermont~VT",
      "New Hampshire~NH",
      "Rhode Island~RI"
    ]
  },
  {
    id:"world-us-states-pacific",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five U.S. states that border the Pacific Ocean.",
    tiers:[
      "California~CA",
      "Hawaii~HI",
      "Washington~WA",
      "Oregon~OR",
      "Alaska~AK"
    ]
  },
  {
    id:"world-us-states-short-names",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the six U.S. states whose name has five or fewer letters.",
    tiers:[
      "Texas~TX|Ohio~OH",
      "Utah~UT",
      "Iowa~IA",
      "Maine~ME",
      "Idaho~ID"
    ]
  },
  {
    id:"world-us-states-starting-a-w",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the eight U.S. states starting with the letter A or W.",
    tiers:[
      "Alaska~AK|Alabama~AL|Washington~WA",
      "Arizona~AZ|Wisconsin~WI",
      "Arkansas~AR",
      "West Virginia~WV",
      "Wyoming~WY"
    ]
  },
  {
    id:"world-us-states-starting-c-i",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the seven U.S. states starting with the letter C or I.",
    tiers:[
      "California~CA|Colorado~CO",
      "Illinois~IL|Indiana~IN",
      "Connecticut~CT",
      "Iowa~IA",
      "Idaho~ID"
    ]
  },
  {
    id:"world-us-states-top-10-area",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the 10 largest U.S. states by total area.",
    tiers:[
      "Alaska~AK|Texas~TX|California~CA",
      "Montana~MT|Colorado~CO|Arizona~AZ",
      "New Mexico~NM|Nevada~NV",
      "Oregon~OR",
      "Wyoming~WY"
    ]
  },
  {
    id:"world-us-states-top-10-population",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the 10 most populous U.S. states (2020 Census).",
    tiers:[
      "California~CA|Texas~TX|Florida~FL|New York~NY",
      "Illinois~IL|Pennsylvania~PA|Ohio~OH",
      "Georgia~GA",
      "North Carolina~NC",
      "Michigan~MI"
    ]
  },
  {
    id:"world-us-states-two-words",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the 10 U.S. states whose official name consists of two words.",
    tiers:[
      "New York~NY|New Jersey~NJ|North Carolina~NC",
      "New Mexico~NM|South Carolina~SC|West Virginia~WV",
      "Rhode Island~RI|New Hampshire~NH",
      "North Dakota~ND",
      "South Dakota~SD"
    ]
  },
  {
    id:"world-us-states-vowels",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name a U.S. state whose name starts with a vowel (A, E, I, O, or U).",
    tiers:[
      "Alabama~AL|Alaska~AK|Arizona~AZ|Ohio~OH",
      "Illinois~IL|Oregon~OR|Utah~UT",
      "Indiana~IN|Oklahoma~OK|Iowa~IA",
      "Arkansas~AR",
      "Idaho~ID"
    ]
  },
  {
    id:"world-us-territories-inhabited",
    group:"world",
    topic:"Geography",
    family:"us-states",
    prompt:"Name one of the five permanently inhabited U.S. territories.",
    tiers:[
      "Puerto Rico~PR",
      "Guam~GU",
      "U.S. Virgin Islands~US Virgin Islands~Virgin Islands~USVI~VI",
      "American Samoa~AS",
      "Northern Mariana Islands~CNMI~MP"
    ]
  },
  {
    id:"world-british-monarchs-since-1901",
    group:"world",
    topic:"History",
    family:"britain",
    prompt:"Name one of the seven British monarchs who reigned from 1901 to the present.",
    tiers:[
      "Elizabeth II~Queen Elizabeth II~Queen Elizabeth|Charles III~King Charles III~King Charles",
      "Victoria~Queen Victoria|George VI~King George VI",
      "George V~King George V",
      "Edward VII~King Edward VII",
      "Edward VIII~King Edward VIII"
    ]
  },
  {
    id:"world-confederate-states",
    group:"world",
    topic:"History",
    family:"us-states",
    prompt:"Name one of the 11 states that seceded to form the Confederate States of America.",
    tiers:[
      "Texas|Virginia|Georgia",
      "South Carolina|North Carolina|Alabama",
      "Mississippi|Louisiana|Tennessee",
      "Florida",
      "Arkansas"
    ]
  },
  {
    id:"world-d-day-beaches",
    group:"world",
    topic:"History",
    family:"ww2",
    prompt:"Name one of the five D-Day landing beaches in Normandy (June 6, 1944).",
    tiers:[
      "Omaha~Omaha Beach",
      "Utah~Utah Beach",
      "Gold~Gold Beach",
      "Sword~Sword Beach",
      "Juno~Juno Beach"
    ]
  },
  {
    id:"world-five-eyes",
    group:"world",
    topic:"History",
    family:"countries",
    prompt:"Name one of the five countries in the “Five Eyes” intelligence alliance.",
    tiers:[
      "United States~US~USA~America",
      "United Kingdom~UK~Britain",
      "Canada",
      "Australia",
      "New Zealand"
    ]
  },
  {
    id:"world-french-fifth-republic-presidents",
    group:"world",
    topic:"History",
    family:"france",
    prompt:"Name one of the eight presidents of the French Fifth Republic (1959–present).",
    tiers:[
      "Emmanuel Macron~Macron|Charles de Gaulle~de Gaulle",
      "Nicolas Sarkozy~Sarkozy|Jacques Chirac~Chirac",
      "François Mitterrand~Mitterrand|François Hollande~Hollande",
      "Georges Pompidou~Pompidou",
      "Valéry Giscard d’Estaing~Giscard dEstaing~Giscard"
    ]
  },
  {
    id:"world-henry-viii-wives",
    group:"world",
    topic:"History",
    family:"britain",
    prompt:"Name one of the six wives of King Henry VIII of England.",
    tiers:[
      "Anne Boleyn|Catherine of Aragon",
      "Jane Seymour",
      "Catherine Parr",
      "Anne of Cleves",
      "Catherine Howard"
    ]
  },
  {
    id:"world-mercury-7",
    group:"world",
    topic:"History",
    family:"space-astronauts",
    prompt:"Name one of the original Mercury Seven NASA astronauts.",
    tiers:[
      "John Glenn|Alan Shepard",
      "Gus Grissom~Virgil Grissom",
      "Gordon Cooper|Wally Schirra",
      "Scott Carpenter",
      "Deke Slayton~Donald Slayton"
    ]
  },
  {
    id:"world-original-eu-six",
    group:"world",
    topic:"History",
    family:"countries",
    prompt:"Name one of the six founding countries of the European Economic Community (1957).",
    tiers:[
      "France|Germany~West Germany",
      "Italy",
      "Belgium",
      "Netherlands~Holland",
      "Luxembourg"
    ]
  },
  {
    id:"world-uk-pms-21st-century",
    group:"world",
    topic:"History",
    family:"britain",
    prompt:"Name a British prime minister who served in the 21st century (from 2001 onward).",
    tiers:[
      "Tony Blair|Boris Johnson",
      "Keir Starmer|Rishi Sunak|David Cameron",
      "Theresa May",
      "Gordon Brown",
      "Liz Truss"
    ]
  },
  {
    id:"world-un-security-council-perm",
    group:"world",
    topic:"History",
    family:"countries",
    prompt:"Name one of the five permanent members of the UN Security Council.",
    tiers:[
      "United States~US~USA~United States of America~America",
      "United Kingdom~UK~Britain~Great Britain",
      "China~PRC",
      "France",
      "Russia~Russian Federation"
    ]
  },
  {
    id:"world-us-currency-portraits",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a person whose portrait appears on current U.S. circulating paper bills ($1 to $100).",
    tiers:[
      "George Washington|Abraham Lincoln|Benjamin Franklin~Ben Franklin",
      "Alexander Hamilton",
      "Andrew Jackson",
      "Thomas Jefferson",
      "Ulysses S. Grant~Grant~Ulysses Grant"
    ]
  },
  {
    id:"world-us-presidents-19th-century",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. president who served in office during the 19th century (1801–1900).",
    tiers:[
      "Abraham Lincoln~Lincoln|Thomas Jefferson~Jefferson|Andrew Jackson~Jackson",
      "Ulysses S. Grant~Grant|John Adams|James Madison|James Monroe",
      "John Quincy Adams|William McKinley|Grover Cleveland|Andrew Johnson",
      "Martin Van Buren|William Henry Harrison|John Tyler|James K. Polk|Zachary Taylor|Millard Fillmore|Franklin Pierce|James Buchanan|Rutherford B. Hayes|James A. Garfield|Benjamin Harrison",
      "Chester A. Arthur~Arthur"
    ]
  },
  {
    id:"world-us-presidents-20th",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. president who served in office during the 20th century (1901–2000).",
    tiers:[
      "Franklin D. Roosevelt~FDR~Franklin Roosevelt|John F. Kennedy~JFK|Ronald Reagan|Theodore Roosevelt~Teddy Roosevelt",
      "Richard Nixon|Bill Clinton|Jimmy Carter|Dwight D. Eisenhower~Eisenhower",
      "Harry S. Truman~Truman|Lyndon B. Johnson~LBJ|George H. W. Bush~George Bush|Woodrow Wilson|Herbert Hoover",
      "Gerald Ford|Calvin Coolidge|William Howard Taft|Warren G. Harding",
      "William McKinley"
    ]
  },
  {
    id:"world-us-presidents-21st",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. president who served in office during the 21st century (from 2001 onward).",
    tiers:[
      "Barack Obama",
      "Donald Trump",
      "George W. Bush~George Bush",
      "Joe Biden",
      "Bill Clinton"
    ]
  },
  {
    id:"world-us-presidents-born-ny",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name one of the five U.S. presidents born in New York.",
    tiers:[
      "Donald Trump~Trump",
      "Franklin D. Roosevelt~FDR~Franklin Roosevelt",
      "Theodore Roosevelt~Teddy Roosevelt",
      "Martin Van Buren~Van Buren",
      "Millard Fillmore~Fillmore"
    ]
  },
  {
    id:"world-us-presidents-died-in-office",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name one of the eight U.S. presidents who died while in office.",
    tiers:[
      "Abraham Lincoln~Lincoln|John F. Kennedy~JFK~Kennedy",
      "Franklin D. Roosevelt~FDR~Franklin Roosevelt|William McKinley~McKinley",
      "William Henry Harrison|James A. Garfield~Garfield",
      "Zachary Taylor",
      "Warren G. Harding~Harding"
    ]
  },
  {
    id:"world-us-presidents-oh",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name one of the seven U.S. presidents born in Ohio.",
    tiers:[
      "Ulysses S. Grant~Grant|William McKinley",
      "William Howard Taft~Taft|Warren G. Harding~Harding",
      "Rutherford B. Hayes~Hayes",
      "James A. Garfield~Garfield",
      "Benjamin Harrison"
    ]
  },
  {
    id:"world-us-presidents-since-1970",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. president who has served in office since 1970.",
    tiers:[
      "Barack Obama|Donald Trump|Joe Biden",
      "Ronald Reagan|Bill Clinton|George W. Bush",
      "Richard Nixon|Jimmy Carter",
      "George H. W. Bush",
      "Gerald Ford"
    ]
  },
  {
    id:"world-us-presidents-two-terms",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. president who completed at least two full four-year terms in office (by 2025).",
    tiers:[
      "George Washington~Washington|Barack Obama~Obama|Franklin D. Roosevelt~FDR",
      "Thomas Jefferson~Jefferson|Ronald Reagan~Reagan|Bill Clinton~Clinton",
      "George W. Bush~George Bush|Dwight D. Eisenhower~Eisenhower|Andrew Jackson~Jackson",
      "Ulysses S. Grant~Grant|Woodrow Wilson~Wilson|James Madison~Madison|James Monroe~Monroe",
      "Grover Cleveland~Cleveland"
    ]
  },
  {
    id:"world-us-presidents-va",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name one of the eight U.S. presidents born in Virginia.",
    tiers:[
      "George Washington|Thomas Jefferson",
      "James Madison|James Monroe",
      "Woodrow Wilson|Zachary Taylor",
      "John Tyler",
      "William Henry Harrison"
    ]
  },
  {
    id:"world-us-states-last-10",
    group:"world",
    topic:"History",
    family:"us-states",
    prompt:"Name one of the last 10 U.S. states admitted to the Union (1889–1959).",
    tiers:[
      "Hawaii~HI|Alaska~AK",
      "Arizona~AZ|New Mexico~NM|Oklahoma~OK",
      "Utah~UT|Washington~WA",
      "Montana~MT|Idaho~ID",
      "Wyoming~WY"
    ]
  },
  {
    id:"world-us-vp-presidents",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name one of the 15 U.S. vice presidents who later became president.",
    tiers:[
      "John Adams|Thomas Jefferson|Theodore Roosevelt~Teddy Roosevelt|Joe Biden",
      "Harry S. Truman~Truman|Lyndon B. Johnson~LBJ|Richard Nixon|George H. W. Bush",
      "Gerald Ford|Calvin Coolidge|Martin Van Buren",
      "Andrew Johnson|John Tyler|Millard Fillmore",
      "Chester A. Arthur"
    ]
  },
  {
    id:"world-us-vps-21st-century",
    group:"world",
    topic:"History",
    family:"us-leaders",
    prompt:"Name a U.S. vice president who served in the 21st century (from 2001 onward).",
    tiers:[
      "Joe Biden|Kamala Harris",
      "Mike Pence",
      "Dick Cheney",
      "JD Vance~J. D. Vance",
      "Al Gore"
    ]
  },
  {
    id:"world-un-official-languages",
    group:"world",
    topic:"Language",
    family:"languages",
    prompt:"Name one of the six official languages of the United Nations.",
    tiers:[
      "English|Spanish",
      "French",
      "Chinese~Mandarin",
      "Russian",
      "Arabic"
    ]
  },
  {
    id:"world-nyc-subway-lines",
    group:"world",
    topic:"Transport",
    family:"transit",
    prompt:"Name a numbered or lettered New York City Subway service (1–7 or A–Z).",
    tiers:[
      "1|A|F|4",
      "2|3|5|6|C|E|Q|R|N",
      "7|B|D|G|L|M",
      "J|S|W",
      "Z"
    ]
  },
  {
    id:"science-dwarf-planets",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the five IAU-recognized dwarf planets in our solar system.",
    tiers:[
      "Pluto",
      "Ceres",
      "Eris",
      "Makemake",
      "Haumea"
    ]
  },
  {
    id:"science-ecliptic-constellations",
    group:"science",
    topic:"Astronomy",
    family:"zodiac",
    prompt:"Name one of the 13 constellations crossed by the Sun’s ecliptic path (the 12 zodiac signs plus the 13th).",
    tiers:[
      "Leo|Aries|Taurus|Gemini",
      "Virgo|Scorpius~Scorpio|Sagittarius|Pisces",
      "Libra|Aquarius|Cancer",
      "Capricornus~Capricorn",
      "Ophiuchus"
    ]
  },
  {
    id:"science-planets-naked-eye",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the five planets visible to the naked eye from Earth without a telescope.",
    tiers:[
      "Venus",
      "Mars",
      "Jupiter",
      "Saturn",
      "Mercury"
    ]
  },
  {
    id:"science-planets-roman-deities",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the six planets in our solar system named after Roman gods.",
    tiers:[
      "Mars|Venus",
      "Jupiter",
      "Saturn",
      "Mercury",
      "Neptune"
    ]
  },
  {
    id:"science-planets-smaller-than-saturn",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the six planets in our solar system smaller in diameter than Saturn.",
    tiers:[
      "Earth|Mars",
      "Venus",
      "Mercury",
      "Neptune",
      "Uranus"
    ]
  },
  {
    id:"science-planets-with-moons",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the six planets in our solar system that has at least one known moon.",
    tiers:[
      "Earth|Jupiter",
      "Saturn",
      "Mars",
      "Neptune",
      "Uranus"
    ]
  },
  {
    id:"science-saturn-major-moons",
    group:"science",
    topic:"Astronomy",
    family:"moons",
    prompt:"Name one of the seven major spherical moons of Saturn (over 350 km across).",
    tiers:[
      "Titan|Enceladus",
      "Mimas|Rhea",
      "Iapetus",
      "Dione",
      "Tethys"
    ]
  },
  {
    id:"science-solar-system-planets",
    group:"science",
    topic:"Astronomy",
    family:"solar-system",
    prompt:"Name one of the eight planets of our solar system.",
    tiers:[
      "Earth|Mars|Jupiter",
      "Saturn|Venus",
      "Mercury",
      "Neptune",
      "Uranus"
    ]
  },
  {
    id:"science-stellar-spectral-classes",
    group:"science",
    topic:"Astronomy",
    family:"stars",
    prompt:"Name one of the seven main Morgan–Keenan spectral types of stars (OBAFGKM).",
    tiers:[
      "G|M",
      "A|O",
      "B",
      "F",
      "K"
    ]
  },
  {
    id:"science-digestive-organs",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the five main organs of the human digestive tract from mouth to large intestine.",
    tiers:[
      "Stomach",
      "Mouth",
      "Small intestine",
      "Large intestine~Colon",
      "Esophagus~Oesophagus~Gullet"
    ]
  },
  {
    id:"science-dna-rna-bases",
    group:"science",
    topic:"Biology",
    family:"biochem",
    prompt:"Name one of the five canonical nucleobases found in DNA and RNA.",
    tiers:[
      "Adenine~A",
      "Cytosine~C",
      "Guanine~G",
      "Thymine~T",
      "Uracil~U"
    ]
  },
  {
    id:"science-five-kingdoms",
    group:"science",
    topic:"Biology",
    family:"biology",
    prompt:"Name one of the five biological kingdoms in Whittaker’s classic classification.",
    tiers:[
      "Animalia~Animals",
      "Plantae~Plants",
      "Fungi",
      "Protista~Protists",
      "Monera"
    ]
  },
  {
    id:"science-human-fingers",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the five digits (fingers or thumb) on a human hand.",
    tiers:[
      "Thumb",
      "Index finger~Index~Pointer finger~Pointer",
      "Middle finger~Middle",
      "Pinky~Pinkie~Little finger",
      "Ring finger~Ring"
    ]
  },
  {
    id:"science-human-organ-systems",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the 11 major organ systems of the human body.",
    tiers:[
      "Nervous~Nervous system|Digestive~Digestive system|Respiratory~Respiratory system",
      "Cardiovascular~Circulatory~Cardiovascular system~Circulatory system|Skeletal~Skeletal system|Muscular~Muscular system",
      "Immune~Lymphatic~Immune system~Lymphatic system|Reproductive~Reproductive system",
      "Endocrine~Endocrine system|Urinary~Renal~Excretory~Urinary system~Excretory system",
      "Integumentary~Integumentary system"
    ]
  },
  {
    id:"science-linnaean-ranks",
    group:"science",
    topic:"Biology",
    family:"biology",
    prompt:"Name one of the eight major taxonomic ranks in biology (Domain through Species).",
    tiers:[
      "Species|Kingdom",
      "Genus|Family",
      "Class|Order",
      "Phylum~Division",
      "Domain"
    ]
  },
  {
    id:"science-sense-organs",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the five primary human sense organs.",
    tiers:[
      "Eyes~Eye",
      "Ears~Ear",
      "Nose",
      "Tongue",
      "Skin"
    ]
  },
  {
    id:"science-vertebral-regions",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the five regions of the human vertebral column (spine).",
    tiers:[
      "Lumbar",
      "Cervical",
      "Thoracic",
      "Sacral~Sacrum",
      "Coccygeal~Coccyx"
    ]
  },
  {
    id:"science-vertebrate-classes",
    group:"nature",
    topic:"Biology",
    family:"animals",
    prompt:"Name one of the five main classes of vertebrates.",
    tiers:[
      "Mammals~Mammalia",
      "Birds~Aves",
      "Reptiles~Reptilia",
      "Fish~Pisces",
      "Amphibians~Amphibia"
    ]
  },
  {
    id:"science-vitamins",
    group:"science",
    topic:"Biology",
    family:"biochem",
    prompt:"Name one of the 13 essential human vitamins.",
    tiers:[
      "Vitamin C~C~Ascorbic acid|Vitamin D~D~Calciferol|Vitamin A~A~Retinol",
      "Vitamin B12~B12~Cobalamin|Vitamin E~E~Tocopherol|Vitamin K~K~Phylloquinone",
      "Vitamin B6~B6~Pyridoxine|Vitamin B1~B1~Thiamine~Thiamin|Vitamin B2~B2~Riboflavin",
      "Vitamin B3~B3~Niacin|Vitamin B9~B9~Folate~Folic acid|Vitamin B7~B7~Biotin",
      "Vitamin B5~B5~Pantothenic acid"
    ]
  },
  {
    id:"science-white-blood-cells",
    group:"science",
    topic:"Biology",
    family:"anatomy",
    prompt:"Name one of the five main types of white blood cells (leukocytes).",
    tiers:[
      "Lymphocyte~Lymphocytes",
      "Neutrophil~Neutrophils",
      "Monocyte~Monocytes",
      "Eosinophil~Eosinophils",
      "Basophil~Basophils"
    ]
  },
  {
    id:"science-ratite-birds",
    group:"nature",
    topic:"Birds",
    family:"birds",
    prompt:"Name one of the five groups of large flightless ratite birds (like the ostrich).",
    tiers:[
      "Ostrich",
      "Emu",
      "Kiwi",
      "Cassowary",
      "Rhea"
    ]
  },
  {
    id:"science-alkali-metals",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name an alkali metal (Group 1 element, excluding hydrogen) on the periodic table.",
    tiers:[
      "Sodium~Na|Potassium~K",
      "Lithium~Li",
      "Rubidium~Rb",
      "Cesium~Cs~Caesium",
      "Francium~Fr"
    ]
  },
  {
    id:"science-alkaline-earth",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name an alkaline earth metal (Group 2 element) on the periodic table.",
    tiers:[
      "Calcium~Ca|Magnesium~Mg",
      "Beryllium~Be",
      "Barium~Ba",
      "Radium~Ra",
      "Strontium~Sr"
    ]
  },
  {
    id:"science-diatomic-elements",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the seven elements that naturally occur as diatomic molecules at standard conditions.",
    tiers:[
      "Oxygen~O|Hydrogen~H|Nitrogen~N",
      "Chlorine~Cl",
      "Fluorine~F",
      "Iodine~I",
      "Bromine~Br"
    ]
  },
  {
    id:"science-elements-11-to-20",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name a chemical element on the periodic table with atomic number 11 through 20.",
    tiers:[
      "Sodium~Na|Calcium~Ca|Chlorine~Cl",
      "Potassium~K|Aluminum~Al~Aluminium|Magnesium~Mg",
      "Silicon~Si|Sulfur~S~Sulphur",
      "Phosphorus~P",
      "Argon~Ar"
    ]
  },
  {
    id:"science-elements-first-10",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the first 10 elements on the periodic table (atomic numbers 1–10).",
    tiers:[
      "Hydrogen~H|Helium~He|Oxygen~O|Carbon~C",
      "Nitrogen~N|Neon~Ne|Lithium~Li",
      "Fluorine~F",
      "Boron~B",
      "Beryllium~Be"
    ]
  },
  {
    id:"science-elements-single-letter",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name a chemical element whose atomic symbol is a single letter.",
    tiers:[
      "Hydrogen~H|Oxygen~O|Carbon~C|Nitrogen~N",
      "Potassium~K|Sulfur~S~Sulphur|Fluorine~F|Phosphorus~P",
      "Boron~B|Iodine~I|Uranium~U",
      "Tungsten~W~Wolfram|Vanadium~V",
      "Yttrium~Y"
    ]
  },
  {
    id:"science-elements-starting-a",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the seven chemical elements on the periodic table starting with the letter A.",
    tiers:[
      "Aluminum~Al~Aluminium|Argon~Ar",
      "Arsenic~As",
      "Antimony~Sb|Americium~Am",
      "Actinium~Ac",
      "Astatine~At"
    ]
  },
  {
    id:"science-elements-starting-b",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the seven chemical elements on the periodic table starting with the letter B.",
    tiers:[
      "Boron~B|Beryllium~Be",
      "Bromine~Br|Barium~Ba",
      "Bismuth~Bi",
      "Berkelium~Bk",
      "Bohrium~Bh"
    ]
  },
  {
    id:"science-elements-starting-c",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the 12 chemical elements on the periodic table starting with the letter C.",
    tiers:[
      "Carbon~C|Calcium~Ca|Copper~Cu",
      "Chlorine~Cl|Cobalt~Co|Chromium~Cr",
      "Cesium~Cs~Caesium|Cadmium~Cd|Californium~Cf",
      "Cerium~Ce|Curium~Cm",
      "Copernicium~Cn"
    ]
  },
  {
    id:"science-elements-starting-f-g",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the eight chemical elements on the periodic table starting with F or G.",
    tiers:[
      "Gold~Au|Fluorine~F",
      "Gallium~Ga|Germanium~Ge",
      "Francium~Fr",
      "Gadolinium~Gd|Fermium~Fm",
      "Flerovium~Fl"
    ]
  },
  {
    id:"science-elements-starting-h",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the five chemical elements on the periodic table starting with the letter H.",
    tiers:[
      "Hydrogen~H",
      "Helium~He",
      "Hafnium~Hf",
      "Holmium~Ho",
      "Hassium~Hs"
    ]
  },
  {
    id:"science-elements-starting-i-o",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the seven chemical elements on the periodic table starting with I or O.",
    tiers:[
      "Oxygen~O|Iron~Fe",
      "Iodine~I",
      "Iridium~Ir|Oganesson~Og",
      "Indium~In",
      "Osmium~Os"
    ]
  },
  {
    id:"science-elements-starting-l",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the six chemical elements on the periodic table starting with the letter L.",
    tiers:[
      "Lead~Pb|Lithium~Li",
      "Lanthanum~La",
      "Lawrencium~Lr",
      "Lutetium~Lu",
      "Livermorium~Lv"
    ]
  },
  {
    id:"science-elements-starting-m",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the seven chemical elements on the periodic table starting with the letter M.",
    tiers:[
      "Mercury~Hg|Magnesium~Mg",
      "Manganese~Mn",
      "Molybdenum~Mo|Mendelevium~Md",
      "Meitnerium~Mt",
      "Moscovium~Mc"
    ]
  },
  {
    id:"science-elements-starting-n",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the eight chemical elements on the periodic table starting with the letter N.",
    tiers:[
      "Nitrogen~N|Neon~Ne|Nickel~Ni",
      "Neptunium~Np|Neodymium~Nd",
      "Niobium~Nb",
      "Nobelium~No",
      "Nihonium~Nh"
    ]
  },
  {
    id:"science-elements-starting-p",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the nine chemical elements on the periodic table starting with the letter P.",
    tiers:[
      "Potassium~K|Platinum~Pt|Phosphorus~P",
      "Plutonium~Pu|Polonium~Po",
      "Palladium~Pd|Promethium~Pm",
      "Protactinium~Pa",
      "Praseodymium~Pr"
    ]
  },
  {
    id:"science-elements-starting-r",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the eight chemical elements on the periodic table starting with the letter R.",
    tiers:[
      "Radium~Ra|Radon~Rn",
      "Rubidium~Rb|Rhodium~Rh",
      "Ruthenium~Ru|Rutherfordium~Rf",
      "Rhenium~Re",
      "Roentgenium~Rg"
    ]
  },
  {
    id:"science-elements-starting-s",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the nine chemical elements on the periodic table starting with the letter S.",
    tiers:[
      "Silver~Ag|Sodium~Na|Sulfur~S~Sulphur",
      "Silicon~Si|Strontium~Sr",
      "Selenium~Se|Scandium~Sc",
      "Samarium~Sm",
      "Seaborgium~Sg"
    ]
  },
  {
    id:"science-elements-starting-t",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name one of the 11 chemical elements on the periodic table starting with the letter T.",
    tiers:[
      "Titanium~Ti|Tin~Sn|Tungsten~W~Wolfram",
      "Thorium~Th|Tellurium~Te",
      "Technetium~Tc|Thallium~Tl",
      "Tantalum~Ta|Terbium~Tb|Tennessine~Ts",
      "Thulium~Tm"
    ]
  },
  {
    id:"science-halogens",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name a halogen (Group 17 element) on the periodic table.",
    tiers:[
      "Chlorine~Cl|Fluorine~F",
      "Bromine~Br",
      "Iodine~I",
      "Astatine~At",
      "Tennessine~Ts"
    ]
  },
  {
    id:"science-noble-gases",
    group:"science",
    topic:"Chemistry",
    family:"elements",
    prompt:"Name a noble gas (Group 18 element) on the periodic table.",
    tiers:[
      "Helium~He|Neon~Ne",
      "Argon~Ar|Krypton~Kr",
      "Xenon~Xe",
      "Radon~Rn",
      "Oganesson~Og"
    ]
  },
  {
    id:"science-ph-scale-integers",
    group:"science",
    topic:"Chemistry",
    family:"chemistry",
    prompt:"Name a whole-number value on the standard 0–14 pH scale.",
    tiers:[
      "7~Seven|1~One|14~Fourteen",
      "0~Zero|2~Two|3~Three|10~Ten",
      "4~Four|5~Five|6~Six|8~Eight",
      "9~Nine|12~Twelve|13~Thirteen",
      "11~Eleven"
    ]
  },
  {
    id:"science-akc-dog-groups",
    group:"nature",
    topic:"Dogs",
    family:"dogs",
    prompt:"Name one of the seven American Kennel Club (AKC) dog breed groups.",
    tiers:[
      "Toy|Sporting",
      "Terrier|Hound",
      "Herding",
      "Working",
      "Non-Sporting~Non Sporting"
    ]
  },
  {
    id:"science-atmosphere-layers",
    group:"science",
    topic:"Earth",
    family:"atmosphere",
    prompt:"Name one of the five main layers of Earth’s atmosphere.",
    tiers:[
      "Troposphere",
      "Stratosphere",
      "Mesosphere",
      "Thermosphere",
      "Exosphere"
    ]
  },
  {
    id:"science-earth-spheres",
    group:"science",
    topic:"Earth",
    family:"geology",
    prompt:"Name one of the five major interconnected “spheres” of Earth’s system.",
    tiers:[
      "Atmosphere",
      "Biosphere",
      "Hydrosphere",
      "Lithosphere~Geosphere",
      "Cryosphere"
    ]
  },
  {
    id:"science-ocean-zones",
    group:"science",
    topic:"Earth",
    family:"oceans",
    prompt:"Name one of the five pelagic depth zones of the ocean.",
    tiers:[
      "Epipelagic~Sunlight zone~Sunlit zone",
      "Mesopelagic~Twilight zone",
      "Bathypelagic~Midnight zone",
      "Abyssopelagic~Abyssal zone~Abyss",
      "Hadalpelagic~Hadal zone~Hadal"
    ]
  },
  {
    id:"science-heart-emojis",
    group:"nature",
    topic:"Emoji",
    family:"emoji",
    prompt:"Name one of the 12 solid-colored heart emojis in Unicode (like Red heart).",
    tiers:[
      "Red heart~Red|Blue heart~Blue|Black heart~Black|Pink heart~Pink",
      "Purple heart~Purple|Yellow heart~Yellow|Green heart~Green|White heart~White",
      "Orange heart~Orange|Brown heart~Brown",
      "Light blue heart~Light blue",
      "Grey heart~Gray heart~Grey~Gray"
    ]
  },
  {
    id:"science-mohs-1-to-5",
    group:"nature",
    topic:"Geology",
    family:"gems",
    prompt:"Name one of the five softer reference minerals on the Mohs hardness scale (1 through 5).",
    tiers:[
      "Talc",
      "Gypsum",
      "Calcite",
      "Fluorite",
      "Apatite"
    ]
  },
  {
    id:"science-mohs-6-to-10",
    group:"nature",
    topic:"Geology",
    family:"gems",
    prompt:"Name one of the five harder reference minerals on the Mohs hardness scale (6 through 10).",
    tiers:[
      "Diamond",
      "Quartz",
      "Topaz",
      "Corundum",
      "Orthoclase~Feldspar~Orthoclase feldspar"
    ]
  },
  {
    id:"science-big-cats-panthera",
    group:"nature",
    topic:"Mammals",
    family:"wild-mammals",
    prompt:"Name one of the five big cat species in the genus Panthera.",
    tiers:[
      "Lion",
      "Tiger",
      "Jaguar",
      "Leopard",
      "Snow leopard"
    ]
  },
  {
    id:"science-3d-shapes",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name one of the six classic 3D geometric solids taught in school (from cube to prism).",
    tiers:[
      "Cube|Sphere",
      "Cylinder",
      "Cone",
      "Pyramid",
      "Prism~Rectangular prism~Triangular prism"
    ]
  },
  {
    id:"science-angle-types",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name one of the six classic angle types by measure (from acute to full).",
    tiers:[
      "Right~Right angle|Acute~Acute angle",
      "Obtuse~Obtuse angle",
      "Straight~Straight angle",
      "Reflex~Reflex angle",
      "Full~Complete~Full angle~Complete angle"
    ]
  },
  {
    id:"science-composite-under-15",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a composite (non-prime, greater than 1) whole number from 4 to 15.",
    tiers:[
      "4~Four|6~Six|10~Ten",
      "8~Eight|12~Twelve",
      "9~Nine",
      "15~Fifteen",
      "14~Fourteen"
    ]
  },
  {
    id:"science-cubes-under-1000",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive perfect cube below 1,000 (1³ through 9³).",
    tiers:[
      "1~one|8~eight|27~twenty seven",
      "64~sixty four|125~one hundred twenty five",
      "216~two hundred sixteen|512~five hundred twelve",
      "729~seven hundred twenty nine",
      "343~three hundred forty three"
    ]
  },
  {
    id:"science-even-squares-under-200",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name one of the seven positive even perfect squares below 200.",
    tiers:[
      "4~Four|16~Sixteen|100~One hundred",
      "36~Thirty six",
      "64~Sixty four",
      "144~One hundred forty four",
      "196~One hundred ninety six"
    ]
  },
  {
    id:"science-even-to-20",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name an even whole number from 2 to 20.",
    tiers:[
      "2~Two|4~Four|10~Ten|20~Twenty",
      "6~Six|8~Eight|12~Twelve",
      "14~Fourteen",
      "16~Sixteen",
      "18~Eighteen"
    ]
  },
  {
    id:"science-factorials",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a factorial value (n!) from 1 to 5,040.",
    tiers:[
      "1~one|2~two",
      "6~six|24~twenty four",
      "120~one hundred twenty",
      "720~seven hundred twenty",
      "5040~five thousand forty"
    ]
  },
  {
    id:"science-fibonacci",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a Fibonacci number below 1,000 (from 1 onward).",
    tiers:[
      "1~one|2~two|3~three|5~five",
      "8~eight|13~thirteen|21~twenty one",
      "34~thirty four|55~fifty five|89~eighty nine",
      "144~one hundred forty four|233~two hundred thirty three|377~three hundred seventy seven|987~nine hundred eighty seven",
      "610~six hundred ten"
    ]
  },
  {
    id:"science-multiples-of-11",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive two-digit multiple of 11.",
    tiers:[
      "11~Eleven|22~Twenty two|99~Ninety nine",
      "33~Thirty three|44~Forty four|55~Fifty five",
      "66~Sixty six",
      "88~Eighty eight",
      "77~Seventy seven"
    ]
  },
  {
    id:"science-multiples-of-12",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 12 below 100.",
    tiers:[
      "12~Twelve|24~Twenty four",
      "36~Thirty six|48~Forty eight",
      "60~Sixty|72~Seventy two",
      "96~Ninety six",
      "84~Eighty four"
    ]
  },
  {
    id:"science-multiples-of-15",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 15 below 100.",
    tiers:[
      "15~Fifteen|30~Thirty",
      "45~Forty five",
      "60~Sixty",
      "90~Ninety",
      "75~Seventy five"
    ]
  },
  {
    id:"science-multiples-of-25",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 25 below 200.",
    tiers:[
      "25~Twenty five|50~Fifty|100~One hundred",
      "75~Seventy five",
      "150~One hundred fifty",
      "125~One hundred twenty five",
      "175~One hundred seventy five"
    ]
  },
  {
    id:"science-multiples-of-7",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 7 below 50.",
    tiers:[
      "7~Seven|14~Fourteen",
      "21~Twenty one|49~Forty nine",
      "28~Twenty eight",
      "35~Thirty five",
      "42~Forty two"
    ]
  },
  {
    id:"science-multiples-of-8",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 8 below 60.",
    tiers:[
      "8~Eight|16~Sixteen",
      "24~Twenty four|32~Thirty two",
      "40~Forty",
      "48~Forty eight",
      "56~Fifty six"
    ]
  },
  {
    id:"science-multiples-of-9",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive multiple of 9 below 100.",
    tiers:[
      "9~Nine|18~Eighteen|90~Ninety",
      "27~Twenty seven|36~Thirty six|45~Forty five",
      "54~Fifty four|72~Seventy two|81~Eighty one",
      "99~Ninety nine",
      "63~Sixty three"
    ]
  },
  {
    id:"science-odd-squares-under-200",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name one of the seven positive odd perfect squares below 200.",
    tiers:[
      "1~One|9~Nine|25~Twenty five",
      "49~Forty nine",
      "81~Eighty one",
      "121~One hundred twenty one",
      "169~One hundred sixty nine"
    ]
  },
  {
    id:"science-odd-under-20",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name an odd whole number from 1 to 19.",
    tiers:[
      "1~One|3~Three|5~Five|7~Seven",
      "9~Nine|11~Eleven|13~Thirteen",
      "15~Fifteen",
      "19~Nineteen",
      "17~Seventeen"
    ]
  },
  {
    id:"science-platonic-solids",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name one of the five Platonic solids (regular convex polyhedra).",
    tiers:[
      "Cube~Hexahedron~Regular hexahedron",
      "Tetrahedron~Triangular pyramid",
      "Octahedron",
      "Dodecahedron",
      "Icosahedron"
    ]
  },
  {
    id:"science-polygons-3-to-10",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name a polygon with 3 to 10 sides.",
    tiers:[
      "Triangle|Square~Quadrilateral|Pentagon",
      "Hexagon|Octagon",
      "Decagon",
      "Heptagon~Septagon",
      "Nonagon~Enneagon"
    ]
  },
  {
    id:"science-powers-of-10",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a power of 10 from 10 to 1,000,000,000 (ten to one billion).",
    tiers:[
      "10~Ten|100~One hundred~Hundred|1000~One thousand~Thousand",
      "1000000~One million~Million|10000~Ten thousand",
      "100000~One hundred thousand~Hundred thousand|1000000000~One billion~Billion",
      "10000000~Ten million",
      "100000000~One hundred million~Hundred million"
    ]
  },
  {
    id:"science-powers-of-2",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a power of 2 from 1 to 1,024 (2⁰ through 2¹⁰).",
    tiers:[
      "2~two|4~four|8~eight|16~sixteen",
      "32~thirty two|64~sixty four|128~one hundred twenty eight",
      "256~two hundred fifty six|512~five hundred twelve",
      "1~one",
      "1024~one thousand twenty four"
    ]
  },
  {
    id:"science-primes-under-20",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name one of the eight prime numbers below 20.",
    tiers:[
      "2~Two|3~Three|5~Five",
      "7~Seven|11~Eleven",
      "13~Thirteen",
      "17~Seventeen",
      "19~Nineteen"
    ]
  },
  {
    id:"science-quadrilateral-types",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name one of the six classic named quadrilaterals (four-sided shapes).",
    tiers:[
      "Square|Rectangle",
      "Trapezoid~Trapezium",
      "Parallelogram",
      "Rhombus",
      "Kite"
    ]
  },
  {
    id:"science-single-digits",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a single-digit whole number (0 through 9).",
    tiers:[
      "1~One|2~Two|7~Seven",
      "3~Three|5~Five|9~Nine",
      "4~Four|6~Six",
      "8~Eight",
      "0~Zero"
    ]
  },
  {
    id:"science-squares-under-200",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a positive perfect square below 200 (1² through 14²).",
    tiers:[
      "1~one|4~four|9~nine|16~sixteen",
      "25~twenty five|36~thirty six|49~forty nine|64~sixty four|81~eighty one|100~one hundred",
      "121~one hundred twenty one|144~one hundred forty four",
      "169~one hundred sixty nine",
      "196~one hundred ninety six"
    ]
  },
  {
    id:"science-triangle-types",
    group:"science",
    topic:"Math",
    family:"geometry",
    prompt:"Name one of the six standard types of triangles (by sides or angles).",
    tiers:[
      "Equilateral|Right",
      "Isosceles",
      "Scalene",
      "Acute",
      "Obtuse"
    ]
  },
  {
    id:"science-triangular-numbers",
    group:"science",
    topic:"Math",
    family:"numbers",
    prompt:"Name a triangular number from 1 to 91.",
    tiers:[
      "1~one|3~three|6~six|10~ten",
      "15~fifteen|21~twenty one|28~twenty eight",
      "36~thirty six|45~forty five|55~fifty five",
      "66~sixty six|78~seventy eight",
      "91~ninety one"
    ]
  },
  {
    id:"science-trig-functions",
    group:"science",
    topic:"Math",
    family:"math-trig",
    prompt:"Name one of the six standard trigonometric functions.",
    tiers:[
      "Sine~sin|Cosine~cos",
      "Tangent~tan",
      "Secant~sec",
      "Cosecant~csc",
      "Cotangent~cot"
    ]
  },
  {
    id:"science-metric-length-units",
    group:"science",
    topic:"Measurement",
    family:"measurement",
    prompt:"Spell out a metric unit of length from millimeter to kilometer.",
    tiers:[
      "Meter~Metre|Centimeter~Centimetre|Kilometer~Kilometre",
      "Millimeter~Millimetre",
      "Decimeter~Decimetre",
      "Hectometer~Hectometre",
      "Decameter~Decametre~Dekameter"
    ]
  },
  {
    id:"science-metric-mass-units",
    group:"science",
    topic:"Measurement",
    family:"measurement",
    prompt:"Spell out a metric unit of mass from milligram to kilogram.",
    tiers:[
      "Gram|Kilogram|Milligram",
      "Centigram",
      "Decigram",
      "Hectogram",
      "Decagram~Dekagram"
    ]
  },
  {
    id:"science-metric-volume-units",
    group:"science",
    topic:"Measurement",
    family:"measurement",
    prompt:"Spell out a metric unit of liquid volume from milliliter to kiloliter.",
    tiers:[
      "Liter~Litre|Milliliter~Millilitre",
      "Kiloliter~Kilolitre",
      "Centiliter~Centilitre",
      "Deciliter~Decilitre|Hectoliter~Hectolitre",
      "Decaliter~Decalitre~Dekaliter"
    ]
  },
  {
    id:"science-si-prefixes-large",
    group:"science",
    topic:"Measurement",
    family:"measurement",
    prompt:"Spell out an SI metric prefix representing a multiplier greater than 1 (deca through quetta).",
    tiers:[
      "Kilo|Mega|Giga",
      "Tera|Hecto|Deca~Deka",
      "Peta|Exa",
      "Zetta|Yotta|Ronna",
      "Quetta"
    ]
  },
  {
    id:"science-si-prefixes-small",
    group:"science",
    topic:"Measurement",
    family:"measurement",
    prompt:"Spell out an SI metric prefix representing a fraction less than 1 (deci through quecto).",
    tiers:[
      "Milli|Centi|Micro",
      "Nano|Deci",
      "Pico|Femto",
      "Atto|Zepto|Yocto|Ronto",
      "Quecto"
    ]
  },
  {
    id:"science-bosons",
    group:"science",
    topic:"Physics",
    family:"particles",
    prompt:"Name one of the five elementary bosons in the Standard Model.",
    tiers:[
      "Higgs boson~Higgs",
      "Photon",
      "Gluon",
      "W boson",
      "Z boson"
    ]
  },
  {
    id:"science-em-spectrum",
    group:"science",
    topic:"Physics",
    family:"physics-waves",
    prompt:"Name one of the seven regions of the electromagnetic spectrum.",
    tiers:[
      "Visible light~Visible|X-rays~X-ray~Xrays",
      "Ultraviolet~UV|Infrared~IR",
      "Radio waves~Radio",
      "Microwaves~Microwave",
      "Gamma rays~Gamma~Gamma radiation~Gamma ray"
    ]
  },
  {
    id:"science-leptons",
    group:"science",
    topic:"Physics",
    family:"particles",
    prompt:"Name one of the six leptons in the Standard Model of particle physics.",
    tiers:[
      "Electron",
      "Muon|Tau",
      "Electron neutrino",
      "Muon neutrino",
      "Tau neutrino"
    ]
  },
  {
    id:"science-phase-changes",
    group:"science",
    topic:"Physics",
    family:"matter",
    prompt:"Name one of the six standard phase transitions between solid, liquid, and gas.",
    tiers:[
      "Melting~Fusion|Freezing~Solidification",
      "Evaporation~Vaporization~Boiling",
      "Condensation",
      "Sublimation",
      "Deposition~Desublimation"
    ]
  },
  {
    id:"science-quarks",
    group:"science",
    topic:"Physics",
    family:"particles",
    prompt:"Name one of the six flavors of quarks in particle physics.",
    tiers:[
      "Up|Down",
      "Top~Truth",
      "Bottom~Beauty",
      "Charm",
      "Strange"
    ]
  },
  {
    id:"science-rgb-cmy-primaries",
    group:"science",
    topic:"Physics",
    family:"colors",
    prompt:"Name one of the six primary colors across the RGB (light) and CMY (print) color models.",
    tiers:[
      "Red|Blue",
      "Green",
      "Yellow",
      "Magenta",
      "Cyan"
    ]
  },
  {
    id:"science-si-base-units",
    group:"science",
    topic:"Physics",
    family:"measurement",
    prompt:"Spell out one of the seven SI base units.",
    tiers:[
      "Meter~Metre~Meters~Metres|Kilogram~Kilograms|Second~Seconds",
      "Kelvin~Kelvins",
      "Mole~Moles",
      "Ampere~Amperes~Amp~Amps",
      "Candela~Candelas"
    ]
  },
  {
    id:"science-states-of-matter",
    group:"science",
    topic:"Physics",
    family:"matter",
    prompt:"Name one of the five main states of matter (the four fundamental states plus Bose–Einstein condensate).",
    tiers:[
      "Solid",
      "Liquid",
      "Gas",
      "Plasma",
      "Bose-Einstein condensate~BEC~Bose Einstein condensate"
    ]
  },
  {
    id:"science-apollo-crewed",
    group:"science",
    topic:"Spaceflight",
    family:"lunar",
    prompt:"Name one of the 11 crewed Apollo spaceflights (Apollo 7 through Apollo 17).",
    tiers:[
      "Apollo 11~11|Apollo 13~13",
      "Apollo 8~8|Apollo 12~12|Apollo 17~17",
      "Apollo 7~7|Apollo 10~10|Apollo 14~14",
      "Apollo 9~9|Apollo 15~15",
      "Apollo 16~16"
    ]
  },
  {
    id:"science-apollo-landings",
    group:"science",
    topic:"Spaceflight",
    family:"lunar",
    prompt:"Name one of the six Apollo missions that successfully landed astronauts on the Moon.",
    tiers:[
      "Apollo 11~11|Apollo 17~17",
      "Apollo 12~12",
      "Apollo 15~15",
      "Apollo 14~14",
      "Apollo 16~16"
    ]
  },
  {
    id:"science-iss-agencies",
    group:"science",
    topic:"Spaceflight",
    family:"spacecraft",
    prompt:"Name one of the five space agencies partnered in the International Space Station (ISS) program.",
    tiers:[
      "NASA",
      "Roscosmos",
      "ESA~European Space Agency",
      "JAXA",
      "CSA~Canadian Space Agency"
    ]
  },
  {
    id:"science-mars-rovers-nasa",
    group:"science",
    topic:"Spaceflight",
    family:"spacecraft",
    prompt:"Name one of the five NASA rovers that have operated on Mars.",
    tiers:[
      "Curiosity",
      "Perseverance",
      "Opportunity",
      "Spirit",
      "Sojourner"
    ]
  },
  {
    id:"science-space-shuttles",
    group:"science",
    topic:"Spaceflight",
    family:"spacecraft",
    prompt:"Name one of the six Space Shuttle orbiters built by NASA (including Enterprise).",
    tiers:[
      "Challenger|Columbia",
      "Discovery",
      "Atlantis",
      "Endeavour~Endeavor",
      "Enterprise"
    ]
  },
  {
    id:"science-roman-numerals",
    group:"science",
    topic:"Symbols",
    family:"symbols",
    prompt:"Name one of the seven standard Roman numeral letters.",
    tiers:[
      "I~1~One|V~5~Five|X~10~Ten",
      "L~50~Fifty",
      "C~100~One hundred",
      "M~1000~One thousand",
      "D~500~Five hundred"
    ]
  },
  {
    id:"science-android-desserts",
    group:"science",
    topic:"Technology",
    family:"computers",
    prompt:"Name a dessert code name used for Android versions 1.5 through 9 (Cupcake through Pie).",
    tiers:[
      "Oreo|KitKat|Pie|Lollipop",
      "Marshmallow|Jelly Bean|Ice Cream Sandwich",
      "Gingerbread|Cupcake|Donut",
      "Froyo|Eclair|Honeycomb",
      "Nougat"
    ]
  },
  {
    id:"science-c-keywords",
    group:"science",
    topic:"Technology",
    family:"programming",
    prompt:"Name one of the 32 reserved keywords in ANSI C (C89).",
    tiers:[
      "int|if|else|for|while|return",
      "char|float|double|void|struct|break|continue|switch|case|default",
      "const|static|long|short|unsigned|signed|sizeof|do|enum|typedef",
      "union|extern|auto|goto|volatile",
      "register"
    ]
  },
  {
    id:"science-data-storage-units",
    group:"science",
    topic:"Technology",
    family:"measurement",
    prompt:"Name a standard decimal digital storage unit from Byte to Exabyte.",
    tiers:[
      "Gigabyte~GB|Megabyte~MB",
      "Terabyte~TB|Kilobyte~KB",
      "Byte~B",
      "Petabyte~PB",
      "Exabyte~EB"
    ]
  },
  {
    id:"science-iphone-11-to-17",
    group:"science",
    topic:"Technology",
    family:"computers",
    prompt:"Name a numbered iPhone generation from iPhone 11 through iPhone 17.",
    tiers:[
      "iPhone 15~15|iPhone 16~16|iPhone 17~17",
      "iPhone 11~11",
      "iPhone 14~14",
      "iPhone 13~13",
      "iPhone 12~12"
    ]
  },
  {
    id:"science-js-primitive-types",
    group:"science",
    topic:"Technology",
    family:"programming",
    prompt:"Name one of the seven primitive data types in JavaScript (ECMAScript).",
    tiers:[
      "String|Number|Boolean",
      "Undefined",
      "Null",
      "BigInt",
      "Symbol"
    ]
  },
  {
    id:"science-logic-gates",
    group:"science",
    topic:"Technology",
    family:"computing",
    prompt:"Name one of the seven basic Boolean logic gates.",
    tiers:[
      "AND|OR|NOT",
      "XOR",
      "NAND",
      "NOR",
      "XNOR"
    ]
  },
  {
    id:"science-macos-big-cats",
    group:"science",
    topic:"Technology",
    family:"computers",
    prompt:"Name one of the nine big-cat names used for Mac OS X releases (10.0–10.8).",
    tiers:[
      "Tiger|Leopard|Lion",
      "Snow Leopard|Mountain Lion|Cheetah",
      "Panther",
      "Jaguar",
      "Puma"
    ]
  },
  {
    id:"science-macos-california",
    group:"science",
    topic:"Technology",
    family:"computers",
    prompt:"Name a California place name used for macOS releases from 2013 to 2025 (Mavericks through Tahoe).",
    tiers:[
      "Yosemite|Big Sur|Sonoma",
      "Mojave|Monterey|Catalina|Sequoia",
      "Sierra|High Sierra|Ventura",
      "El Capitan|Tahoe",
      "Mavericks"
    ]
  },
  {
    id:"science-original-tlds",
    group:"science",
    topic:"Technology",
    family:"web",
    prompt:"Name one of the seven original generic top-level domains created in the 1980s (like .com).",
    tiers:[
      ".com~com|.org~org|.net~net",
      ".edu~edu",
      ".gov~gov",
      ".mil~mil",
      ".int~int"
    ]
  },
  {
    id:"science-osi-layers",
    group:"science",
    topic:"Technology",
    family:"networking",
    prompt:"Name one of the seven layers of the OSI networking model.",
    tiers:[
      "Application|Network|Physical",
      "Transport",
      "Data link",
      "Session",
      "Presentation"
    ]
  },
  {
    id:"science-windows-desktop",
    group:"science",
    topic:"Technology",
    family:"computers",
    prompt:"Name a major consumer desktop Windows release from Windows 95 through Windows 11.",
    tiers:[
      "Windows 10~10|Windows 11~11|Windows XP~XP|Windows 7~7",
      "Windows 95~95|Windows 98~98|Windows Vista~Vista",
      "Windows 8~8",
      "Windows 8.1~8.1",
      "Windows Me~Me~Windows Millennium"
    ]
  },
  {
    id:"science-clouds-starting-a-n-s",
    group:"nature",
    topic:"Weather",
    family:"clouds",
    prompt:"Name one of the five main cloud types starting with A, N, or S.",
    tiers:[
      "Stratus",
      "Nimbostratus",
      "Stratocumulus",
      "Altocumulus",
      "Altostratus"
    ]
  },
  {
    id:"science-clouds-starting-c",
    group:"nature",
    topic:"Weather",
    family:"clouds",
    prompt:"Name one of the five main cloud types starting with the letter C.",
    tiers:[
      "Cumulus",
      "Cumulonimbus",
      "Cirrus",
      "Cirrocumulus",
      "Cirrostratus"
    ]
  },
  {
    id:"science-hurricane-categories",
    group:"science",
    topic:"Weather",
    family:"weather",
    prompt:"Name a category number on the Saffir–Simpson Hurricane Wind Scale (1 through 5).",
    tiers:[
      "Category 5~5",
      "Category 1~1",
      "Category 4~4",
      "Category 3~3",
      "Category 2~2"
    ]
  },
  {
    id:"science-precipitation-types",
    group:"science",
    topic:"Weather",
    family:"weather",
    prompt:"Name one of the five main types of liquid or frozen precipitation.",
    tiers:[
      "Rain",
      "Snow",
      "Hail",
      "Sleet",
      "Freezing rain"
    ]
  },
  {
    id:"science-water-cycle",
    group:"science",
    topic:"Weather",
    family:"weather",
    prompt:"Name one of the five main processes in Earth’s water cycle.",
    tiers:[
      "Evaporation",
      "Condensation",
      "Precipitation",
      "Runoff~Collection",
      "Transpiration"
    ]
  },
  {
    id:"science-css-absolute-units",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the seven absolute CSS length units (such as px or in).",
    tiers:[
      "px~Pixels|cm~Centimeters",
      "mm~Millimeters|in~Inches",
      "pt~Points",
      "pc~Picas",
      "Q~Quarter-millimeters"
    ]
  },
  {
    id:"science-css-basic-16",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the 16 original basic CSS / HTML4 named colors.",
    tiers:[
      "Red|Blue|Green|Black|White",
      "Yellow|Purple|Gray~Grey|Silver",
      "Navy|Lime|Aqua~Cyan|Maroon",
      "Olive|Teal",
      "Fuchsia~Magenta"
    ]
  },
  {
    id:"science-css-position",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the five standard values of the CSS position property.",
    tiers:[
      "Absolute",
      "Relative",
      "Fixed",
      "Sticky",
      "Static"
    ]
  },
  {
    id:"science-html-headings",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the six standard HTML heading elements (h1 through h6).",
    tiers:[
      "h1|h2",
      "h3",
      "h4",
      "h6",
      "h5"
    ]
  },
  {
    id:"science-http-methods",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the nine standard HTTP request methods.",
    tiers:[
      "GET|POST",
      "PUT|DELETE",
      "PATCH|OPTIONS",
      "HEAD|CONNECT",
      "TRACE"
    ]
  },
  {
    id:"science-http-status-classes",
    group:"science",
    topic:"Web design",
    family:"web",
    prompt:"Name one of the five HTTP status code categories (1xx through 5xx).",
    tiers:[
      "2xx~200~Success~Successful",
      "4xx~400~Client error",
      "5xx~500~Server error",
      "3xx~300~Redirection~Redirect",
      "1xx~100~Informational"
    ]
  },
  {
    id:"culture-mlb-al",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the 15 Major League Baseball teams in the American League.",
    tiers:[
      "New York Yankees~Yankees|Boston Red Sox~Red Sox|Houston Astros~Astros",
      "Toronto Blue Jays~Blue Jays|Texas Rangers~Rangers|Seattle Mariners~Mariners|Chicago White Sox~White Sox",
      "Baltimore Orioles~Orioles|Detroit Tigers~Tigers|Cleveland Guardians~Guardians|Los Angeles Angels~Angels",
      "Minnesota Twins~Twins|Tampa Bay Rays~Rays|Athletics~Oakland Athletics~As",
      "Kansas City Royals~Royals"
    ]
  },
  {
    id:"culture-mlb-ca-teams",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the five Major League Baseball teams based in California (as of 2025).",
    tiers:[
      "Los Angeles Dodgers~Dodgers",
      "San Francisco Giants~Giants",
      "San Diego Padres~Padres",
      "Los Angeles Angels~Angels",
      "Athletics~Sacramento Athletics~Oakland Athletics~As"
    ]
  },
  {
    id:"culture-mlb-divisions",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the six divisions in Major League Baseball.",
    tiers:[
      "AL East|NL East",
      "NL West",
      "AL West",
      "NL Central",
      "AL Central"
    ]
  },
  {
    id:"culture-mlb-nl",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the 15 Major League Baseball teams in the National League.",
    tiers:[
      "Los Angeles Dodgers~Dodgers|Chicago Cubs~Cubs|New York Mets~Mets|Atlanta Braves~Braves",
      "Philadelphia Phillies~Phillies|San Francisco Giants~Giants|St. Louis Cardinals~Cardinals|San Diego Padres~Padres",
      "Arizona Diamondbacks~Diamondbacks~D-backs|Washington Nationals~Nationals|Milwaukee Brewers~Brewers",
      "Cincinnati Reds~Reds|Pittsburgh Pirates~Pirates|Colorado Rockies~Rockies",
      "Miami Marlins~Marlins"
    ]
  },
  {
    id:"culture-mlb-no-world-series",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the five MLB franchises that have never won a World Series (through 2025).",
    tiers:[
      "San Diego Padres~Padres",
      "Seattle Mariners~Mariners",
      "Tampa Bay Rays~Rays",
      "Milwaukee Brewers~Brewers",
      "Colorado Rockies~Rockies"
    ]
  },
  {
    id:"culture-world-series-winners-2015-2025",
    group:"sports",
    topic:"Baseball",
    family:"baseball",
    prompt:"Name one of the eight MLB teams that won a World Series from 2015 to 2025.",
    tiers:[
      "Los Angeles Dodgers~Dodgers|Houston Astros~Astros",
      "Chicago Cubs~Cubs|Boston Red Sox~Red Sox",
      "Atlanta Braves~Braves|Texas Rangers~Rangers",
      "Washington Nationals~Nationals",
      "Kansas City Royals~Royals"
    ]
  },
  {
    id:"culture-nba-ca-ny-teams",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the six NBA teams based in California or New York State.",
    tiers:[
      "Los Angeles Lakers~Lakers~LA Lakers|Golden State Warriors~Warriors",
      "New York Knicks~Knicks",
      "Los Angeles Clippers~Clippers~LA Clippers",
      "Brooklyn Nets~Nets",
      "Sacramento Kings~Kings"
    ]
  },
  {
    id:"culture-nba-ca-tx",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the seven NBA teams based in California or Texas.",
    tiers:[
      "Los Angeles Lakers~Lakers~LA Lakers|Golden State Warriors~Warriors",
      "Dallas Mavericks~Mavericks~Mavs|San Antonio Spurs~Spurs",
      "Houston Rockets~Rockets",
      "Los Angeles Clippers~Clippers~LA Clippers",
      "Sacramento Kings~Kings"
    ]
  },
  {
    id:"culture-nba-champs",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name an NBA team that won the championship from 2000 to 2025.",
    tiers:[
      "Los Angeles Lakers~Lakers~LA Lakers|Golden State Warriors~Warriors~GSW|Boston Celtics~Celtics",
      "Miami Heat~Heat|San Antonio Spurs~Spurs|Cleveland Cavaliers~Cavaliers~Cavs",
      "Denver Nuggets~Nuggets|Milwaukee Bucks~Bucks|Dallas Mavericks~Mavericks~Mavs",
      "Toronto Raptors~Raptors|Oklahoma City Thunder~Thunder~OKC",
      "Detroit Pistons~Pistons"
    ]
  },
  {
    id:"culture-nba-divisions",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the six divisions in the NBA.",
    tiers:[
      "Atlantic~Atlantic Division|Pacific~Pacific Division",
      "Central~Central Division",
      "Southwest~Southwest Division",
      "Southeast~Southeast Division",
      "Northwest~Northwest Division"
    ]
  },
  {
    id:"culture-nba-east",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the 15 NBA teams in the Eastern Conference.",
    tiers:[
      "Boston Celtics~Celtics|New York Knicks~Knicks|Miami Heat~Heat|Chicago Bulls~Bulls",
      "Philadelphia 76ers~76ers~Sixers|Milwaukee Bucks~Bucks|Cleveland Cavaliers~Cavaliers~Cavs",
      "Brooklyn Nets~Nets|Toronto Raptors~Raptors|Indiana Pacers~Pacers|Atlanta Hawks~Hawks",
      "Orlando Magic~Magic|Detroit Pistons~Pistons|Washington Wizards~Wizards",
      "Charlotte Hornets~Hornets"
    ]
  },
  {
    id:"culture-nba-mvps-2015-2025",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the seven players who won NBA regular-season MVP from 2015 to 2025.",
    tiers:[
      "Stephen Curry~Steph Curry~Curry|Nikola Jokić~Nikola Jokic~Jokic",
      "Giannis Antetokounmpo~Giannis|Shai Gilgeous-Alexander~SGA",
      "Joel Embiid~Embiid",
      "James Harden~Harden",
      "Russell Westbrook~Westbrook"
    ]
  },
  {
    id:"culture-nba-no-championship",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the 10 NBA franchises that have never won an NBA championship (through 2025).",
    tiers:[
      "Phoenix Suns~Suns|Los Angeles Clippers~Clippers~LA Clippers",
      "Indiana Pacers~Pacers|Minnesota Timberwolves~Timberwolves~Wolves|Utah Jazz~Jazz",
      "Orlando Magic~Magic|Brooklyn Nets~Nets|Memphis Grizzlies~Grizzlies",
      "New Orleans Pelicans~Pelicans",
      "Charlotte Hornets~Hornets"
    ]
  },
  {
    id:"culture-nba-west",
    group:"sports",
    topic:"Basketball",
    family:"basketball",
    prompt:"Name one of the 15 NBA teams in the Western Conference.",
    tiers:[
      "Los Angeles Lakers~Lakers~LA Lakers|Golden State Warriors~Warriors|Denver Nuggets~Nuggets|Dallas Mavericks~Mavericks~Mavs",
      "Phoenix Suns~Suns|San Antonio Spurs~Spurs|Oklahoma City Thunder~Thunder~OKC|Los Angeles Clippers~Clippers~LA Clippers",
      "Minnesota Timberwolves~Timberwolves~Wolves|Houston Rockets~Rockets|Sacramento Kings~Kings",
      "Memphis Grizzlies~Grizzlies|Portland Trail Blazers~Trail Blazers~Blazers|New Orleans Pelicans~Pelicans",
      "Utah Jazz~Jazz"
    ]
  },
  {
    id:"culture-chronicles-of-narnia",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the seven novels in C. S. Lewis’s The Chronicles of Narnia.",
    tiers:[
      "The Lion, the Witch and the Wardrobe~Lion the Witch and the Wardrobe",
      "Prince Caspian|The Voyage of the Dawn Treader~Voyage of the Dawn Treader",
      "The Magician’s Nephew~Magicians Nephew",
      "The Horse and His Boy~Horse and His Boy|The Silver Chair~Silver Chair",
      "The Last Battle~Last Battle"
    ]
  },
  {
    id:"culture-dune-books",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the six original Dune novels written by Frank Herbert.",
    tiers:[
      "Dune",
      "Dune Messiah",
      "Children of Dune",
      "God Emperor of Dune|Heretics of Dune",
      "Chapterhouse: Dune~Chapterhouse Dune"
    ]
  },
  {
    id:"culture-golden-ticket-kids",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the five children who found a Golden Ticket in Charlie and the Chocolate Factory.",
    tiers:[
      "Charlie Bucket~Charlie",
      "Augustus Gloop",
      "Veruca Salt",
      "Violet Beauregarde",
      "Mike Teavee"
    ]
  },
  {
    id:"culture-harry-potter-books",
    group:"culture",
    topic:"Books",
    family:"movies",
    prompt:"Name one of the seven main Harry Potter novels.",
    tiers:[
      "Harry Potter and the Philosopher’s Stone~Philosopher's Stone~The Philosopher's Stone~Harry Potter and the Sorcerer’s Stone~Sorcerer's Stone~The Sorcerer's Stone~Harry Potter 1~HP1|Harry Potter and the Chamber of Secrets~Chamber of Secrets~The Chamber of Secrets~Harry Potter 2~HP2",
      "Harry Potter and the Prisoner of Azkaban~Prisoner of Azkaban~The Prisoner of Azkaban~Harry Potter 3~HP3|Harry Potter and the Goblet of Fire~Goblet of Fire~The Goblet of Fire~Harry Potter 4~HP4",
      "Harry Potter and the Deathly Hallows~Deathly Hallows~The Deathly Hallows~Harry Potter 7~HP7",
      "Harry Potter and the Order of the Phoenix~Order of the Phoenix~The Order of the Phoenix~Harry Potter 5~HP5",
      "Harry Potter and the Half-Blood Prince~Half-Blood Prince~The Half-Blood Prince~Harry Potter 6~HP6"
    ]
  },
  {
    id:"culture-hunger-games-books",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the five Hunger Games novels by Suzanne Collins (2008–2025).",
    tiers:[
      "The Hunger Games~Hunger Games",
      "Catching Fire",
      "Mockingjay",
      "The Ballad of Songbirds and Snakes~Ballad of Songbirds and Snakes",
      "Sunrise on the Reaping"
    ]
  },
  {
    id:"culture-jane-austen-novels",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the six major completed novels by Jane Austen.",
    tiers:[
      "Pride and Prejudice|Sense and Sensibility",
      "Emma",
      "Mansfield Park",
      "Persuasion",
      "Northanger Abbey"
    ]
  },
  {
    id:"culture-percy-jackson-original",
    group:"culture",
    topic:"Books",
    family:"books",
    prompt:"Name one of the five novels in the original Percy Jackson & the Olympians series.",
    tiers:[
      "The Lightning Thief~Lightning Thief",
      "The Sea of Monsters~Sea of Monsters",
      "The Last Olympian~Last Olympian",
      "The Titan’s Curse~The Titans Curse~Titans Curse",
      "The Battle of the Labyrinth~Battle of the Labyrinth"
    ]
  },
  {
    id:"culture-heisman-winners-2015-2024",
    group:"sports",
    topic:"Football",
    family:"college-football",
    prompt:"Name a player who won the Heisman Trophy from 2015 to 2024.",
    tiers:[
      "Joe Burrow~Burrow|Lamar Jackson~Jackson",
      "Caleb Williams~Williams|Travis Hunter~Hunter|Derrick Henry~Henry",
      "Baker Mayfield~Mayfield|Jayden Daniels~Daniels",
      "Kyler Murray~Murray|Bryce Young~Young",
      "DeVonta Smith~Smith"
    ]
  },
  {
    id:"culture-nfl-afc",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the 16 NFL teams in the AFC.",
    tiers:[
      "Kansas City Chiefs~Chiefs|New England Patriots~Patriots|Buffalo Bills~Bills|Baltimore Ravens~Ravens",
      "Pittsburgh Steelers~Steelers|Cincinnati Bengals~Bengals|Miami Dolphins~Dolphins|Denver Broncos~Broncos",
      "Las Vegas Raiders~Raiders|New York Jets~Jets|Houston Texans~Texans|Los Angeles Chargers~Chargers",
      "Cleveland Browns~Browns|Indianapolis Colts~Colts|Tennessee Titans~Titans",
      "Jacksonville Jaguars~Jaguars"
    ]
  },
  {
    id:"culture-nfl-bird-teams",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the five NFL teams named after birds.",
    tiers:[
      "Philadelphia Eagles~Eagles",
      "Baltimore Ravens~Ravens",
      "Seattle Seahawks~Seahawks",
      "Atlanta Falcons~Falcons",
      "Arizona Cardinals~Cardinals"
    ]
  },
  {
    id:"culture-nfl-divisions",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the eight divisions in the NFL.",
    tiers:[
      "NFC East|AFC East",
      "AFC North|NFC North",
      "AFC West|NFC West",
      "NFC South",
      "AFC South"
    ]
  },
  {
    id:"culture-nfl-fl-tx-teams",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the five NFL teams based in Florida or Texas.",
    tiers:[
      "Dallas Cowboys~Cowboys",
      "Miami Dolphins~Dolphins",
      "Tampa Bay Buccaneers~Buccaneers~Bucs",
      "Houston Texans~Texans",
      "Jacksonville Jaguars~Jaguars"
    ]
  },
  {
    id:"culture-nfl-mvp-2010-2024",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name an NFL player who won AP NFL MVP for a season from 2010 to 2024.",
    tiers:[
      "Patrick Mahomes~Mahomes|Tom Brady~Brady",
      "Aaron Rodgers~Rodgers|Lamar Jackson~Jackson",
      "Josh Allen~Allen|Peyton Manning~Manning",
      "Cam Newton~Newton|Adrian Peterson~Peterson",
      "Matt Ryan~Ryan"
    ]
  },
  {
    id:"culture-nfl-nfc",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the 16 NFL teams in the NFC.",
    tiers:[
      "Dallas Cowboys~Cowboys|Philadelphia Eagles~Eagles|San Francisco 49ers~49ers|Green Bay Packers~Packers",
      "Detroit Lions~Lions|New York Giants~Giants|Chicago Bears~Bears|Seattle Seahawks~Seahawks",
      "Minnesota Vikings~Vikings|Los Angeles Rams~Rams|Tampa Bay Buccaneers~Buccaneers~Bucs|New Orleans Saints~Saints",
      "Atlanta Falcons~Falcons|Washington Commanders~Commanders|Carolina Panthers~Panthers",
      "Arizona Cardinals~Cardinals"
    ]
  },
  {
    id:"culture-nfl-no-super-bowl",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the 12 NFL franchises that have never won a Super Bowl (through 2025).",
    tiers:[
      "Buffalo Bills~Bills|Detroit Lions~Lions|Cleveland Browns~Browns",
      "Minnesota Vikings~Vikings|Cincinnati Bengals~Bengals|Atlanta Falcons~Falcons",
      "Carolina Panthers~Panthers|Jacksonville Jaguars~Jaguars|Houston Texans~Texans",
      "Arizona Cardinals~Cardinals|Los Angeles Chargers~Chargers~San Diego Chargers",
      "Tennessee Titans~Titans~Houston Oilers"
    ]
  },
  {
    id:"culture-nfl-super-bowl-winners",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name an NFL franchise that has won at least one Super Bowl (through 2025).",
    tiers:[
      "Kansas City Chiefs~Chiefs|New England Patriots~Patriots|Dallas Cowboys~Cowboys|Philadelphia Eagles~Eagles",
      "Pittsburgh Steelers~Steelers|San Francisco 49ers~49ers|Green Bay Packers~Packers|New York Giants~Giants",
      "Denver Broncos~Broncos|Baltimore Ravens~Ravens|Seattle Seahawks~Seahawks|Los Angeles Rams~Rams|Tampa Bay Buccaneers~Buccaneers~Bucs",
      "Las Vegas Raiders~Raiders~Oakland Raiders|Miami Dolphins~Dolphins|Chicago Bears~Bears|Indianapolis Colts~Colts|New Orleans Saints~Saints|Washington Commanders~Commanders~Redskins",
      "New York Jets~Jets"
    ]
  },
  {
    id:"culture-super-bowl-winners-2015-2025",
    group:"sports",
    topic:"Football",
    family:"football",
    prompt:"Name one of the six NFL teams that won a Super Bowl from 2015 to 2025.",
    tiers:[
      "Kansas City Chiefs~Chiefs|Philadelphia Eagles~Eagles",
      "New England Patriots~Patriots",
      "Los Angeles Rams~Rams",
      "Tampa Bay Buccaneers~Buccaneers~Bucs",
      "Denver Broncos~Broncos"
    ]
  },
  {
    id:"culture-among-us-maps",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the five official playable maps in Among Us.",
    tiers:[
      "The Skeld~Skeld",
      "Polus",
      "The Airship~Airship",
      "MIRA HQ~Mira",
      "The Fungle~Fungle"
    ]
  },
  {
    id:"culture-eeveelutions",
    group:"culture",
    topic:"Gaming",
    family:"pokemon",
    prompt:"Name one of the eight evolved forms of Eevee in Pokémon.",
    tiers:[
      "Vaporeon|Umbreon",
      "Jolteon|Flareon",
      "Espeon|Sylveon",
      "Leafeon",
      "Glaceon"
    ]
  },
  {
    id:"culture-halo-noble-team",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the six Spartans on Noble Team in Halo: Reach.",
    tiers:[
      "Noble Six~Six~SPARTAN-B312|Jorge~Jorge-052~Noble Five",
      "Carter~Carter-A259~Noble One",
      "Emile~Emile-A239~Noble Four",
      "Kat~Kat-B320~Noble Two",
      "Jun~Jun-A266~Noble Three"
    ]
  },
  {
    id:"culture-mario-kart-64-drivers",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the eight playable racers in Mario Kart 64.",
    tiers:[
      "Mario|Luigi",
      "Yoshi|Peach~Princess Peach",
      "Bowser|Toad",
      "Donkey Kong~DK",
      "Wario"
    ]
  },
  {
    id:"culture-mario-kart-64-tracks",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the 16 race courses in Mario Kart 64.",
    tiers:[
      "Rainbow Road|Moo Moo Farm|Koopa Troopa Beach",
      "Toad’s Turnpike~Toads Turnpike|Luigi Raceway|Mario Raceway|Bowser’s Castle~Bowsers Castle",
      "Kalimari Desert|Choco Mountain|Royal Raceway|Yoshi Valley",
      "Frappe Snowland|Wario Stadium|Sherbet Land|DK’s Jungle Parkway~DKs Jungle Parkway",
      "Banshee Boardwalk"
    ]
  },
  {
    id:"culture-mario-koopalings",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the seven Koopalings in the Super Mario series.",
    tiers:[
      "Ludwig~Ludwig von Koopa|Wendy~Wendy O. Koopa",
      "Larry~Larry Koopa|Roy~Roy Koopa",
      "Lemmy~Lemmy Koopa",
      "Iggy~Iggy Koopa",
      "Morton~Morton Koopa Jr."
    ]
  },
  {
    id:"culture-minecraft-armor",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the six full-set armor material tiers in Minecraft Java Edition.",
    tiers:[
      "Diamond|Iron",
      "Gold~Golden",
      "Leather",
      "Netherite",
      "Chainmail~Chain"
    ]
  },
  {
    id:"culture-minecraft-dyes",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the 16 dye colors in Minecraft.",
    tiers:[
      "Red|Blue|White|Black",
      "Green|Yellow|Purple|Pink",
      "Orange|Lime|Light blue|Cyan",
      "Brown|Gray~Grey|Magenta",
      "Light gray~Light grey"
    ]
  },
  {
    id:"culture-minecraft-nether-biomes",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the five biomes in the Nether dimension in Minecraft Java Edition.",
    tiers:[
      "Nether Wastes",
      "Crimson Forest",
      "Warped Forest",
      "Soul Sand Valley",
      "Basalt Deltas"
    ]
  },
  {
    id:"culture-minecraft-ores",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the eight Overworld mineral ores in Minecraft Java Edition.",
    tiers:[
      "Diamond ore~Diamond|Iron ore~Iron|Coal ore~Coal",
      "Gold ore~Gold|Redstone ore~Redstone",
      "Copper ore~Copper",
      "Lapis lazuli ore~Lapis~Lapis lazuli~Lapis ore",
      "Emerald ore~Emerald"
    ]
  },
  {
    id:"culture-minecraft-tools",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the six tool and weapon material tiers in Minecraft Java Edition.",
    tiers:[
      "Diamond|Iron",
      "Wood~Wooden",
      "Stone",
      "Netherite",
      "Gold~Golden"
    ]
  },
  {
    id:"culture-minecraft-wood-overworld",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the nine Overworld tree/wood types in Minecraft Java 1.21.4.",
    tiers:[
      "Oak|Birch|Spruce",
      "Dark Oak|Jungle",
      "Acacia|Cherry",
      "Mangrove",
      "Pale Oak"
    ]
  },
  {
    id:"culture-mortal-kombat-1-original",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the seven playable fighters in the original Mortal Kombat (1992).",
    tiers:[
      "Scorpion|Sub-Zero~Sub Zero",
      "Liu Kang|Raiden",
      "Johnny Cage",
      "Sonya Blade~Sonya",
      "Kano"
    ]
  },
  {
    id:"culture-nintendo-handhelds",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the six major Nintendo dedicated handheld console families (Game Boy through 3DS).",
    tiers:[
      "Game Boy|Nintendo DS~DS",
      "Nintendo 3DS~3DS",
      "Game Boy Advance~GBA",
      "Game Boy Color~GBC",
      "Nintendo DSi~DSi"
    ]
  },
  {
    id:"culture-nintendo-home-consoles",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the eight major international Nintendo home consoles (NES through Switch 2).",
    tiers:[
      "Nintendo Switch~Switch|Wii",
      "Nintendo 64~N64|NES~Nintendo Entertainment System",
      "GameCube|SNES~Super Nintendo",
      "Nintendo Switch 2~Switch 2",
      "Wii U"
    ]
  },
  {
    id:"culture-playstation-consoles",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the five numbered PlayStation home consoles (PS1 through PS5).",
    tiers:[
      "PlayStation 5~PS5",
      "PlayStation 4~PS4",
      "PlayStation 2~PS2",
      "PlayStation~PS1~PlayStation 1",
      "PlayStation 3~PS3"
    ]
  },
  {
    id:"culture-pokemon-all-types",
    group:"culture",
    topic:"Gaming",
    family:"pokemon",
    prompt:"Name one of the 18 Pokémon types in the modern core games.",
    tiers:[
      "Fire|Water|Grass|Electric|Normal",
      "Psychic|Dark|Dragon|Ghost|Fairy",
      "Fighting|Flying|Ice|Steel",
      "Poison|Ground|Rock",
      "Bug"
    ]
  },
  {
    id:"culture-pokemon-gen1-types",
    group:"culture",
    topic:"Gaming",
    family:"pokemon",
    prompt:"Name one of the 15 Pokémon types in Generation I (Red, Blue, and Yellow).",
    tiers:[
      "Fire|Water|Grass|Electric",
      "Normal|Psychic|Flying|Ghost",
      "Ice|Fighting|Dragon|Rock",
      "Poison|Ground",
      "Bug"
    ]
  },
  {
    id:"culture-pokemon-kanto-starters",
    group:"culture",
    topic:"Gaming",
    family:"pokemon",
    prompt:"Name one of the nine Kanto starter Pokémon and their evolutions (#001–#009).",
    tiers:[
      "Charmander|Charizard|Squirtle|Bulbasaur",
      "Blastoise|Venusaur",
      "Charmeleon",
      "Wartortle",
      "Ivysaur"
    ]
  },
  {
    id:"culture-smash-64",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the 12 playable fighters in the original Super Smash Bros. (1999).",
    tiers:[
      "Mario|Pikachu|Kirby",
      "Link|Donkey Kong~DK|Yoshi",
      "Luigi|Samus~Samus Aran|Fox~Fox McCloud",
      "Captain Falcon|Jigglypuff",
      "Ness"
    ]
  },
  {
    id:"culture-sonic-chaos-emeralds",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the seven Chaos Emerald colors in Sonic the Hedgehog.",
    tiers:[
      "Green|Blue",
      "Red|Yellow",
      "Purple",
      "Cyan~Light blue",
      "White~Silver"
    ]
  },
  {
    id:"culture-street-fighter-2-original",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the eight playable World Warriors in the original Street Fighter II (1991).",
    tiers:[
      "Ryu|Chun-Li~Chun Li",
      "Ken~Ken Masters|Guile",
      "Blanka|Zangief",
      "Dhalsim",
      "E. Honda~Honda~Edmond Honda"
    ]
  },
  {
    id:"culture-tetris-tetrominoes",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the seven classic Tetris tetromino shapes by its letter.",
    tiers:[
      "I|O",
      "T|L",
      "J",
      "S",
      "Z"
    ]
  },
  {
    id:"culture-tf2-classes",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the nine playable classes in Team Fortress 2.",
    tiers:[
      "Scout|Heavy|Spy",
      "Soldier|Pyro",
      "Medic|Sniper",
      "Engineer",
      "Demoman~Demo"
    ]
  },
  {
    id:"culture-zelda-oot-adult-temples",
    group:"culture",
    topic:"Gaming",
    family:"gaming",
    prompt:"Name one of the five main adult-Link temples in The Legend of Zelda: Ocarina of Time.",
    tiers:[
      "Water Temple",
      "Forest Temple",
      "Fire Temple",
      "Shadow Temple",
      "Spirit Temple"
    ]
  },
  {
    id:"culture-golf-career-grand-slam",
    group:"sports",
    topic:"Golf",
    family:"golf",
    prompt:"Name one of the six male golfers to complete the modern career Grand Slam (through 2025).",
    tiers:[
      "Tiger Woods~Woods|Jack Nicklaus~Nicklaus",
      "Rory McIlroy~McIlroy",
      "Ben Hogan~Hogan",
      "Gary Player~Player",
      "Gene Sarazen~Sarazen"
    ]
  },
  {
    id:"culture-nhl-east",
    group:"sports",
    topic:"Hockey",
    family:"hockey",
    prompt:"Name one of the 16 NHL teams in the Eastern Conference.",
    tiers:[
      "Boston Bruins~Bruins|New York Rangers~Rangers|Toronto Maple Leafs~Maple Leafs|Pittsburgh Penguins~Penguins",
      "Washington Capitals~Capitals|Montreal Canadiens~Canadiens|Florida Panthers~Panthers|Tampa Bay Lightning~Lightning",
      "Detroit Red Wings~Red Wings|Philadelphia Flyers~Flyers|New Jersey Devils~Devils|Carolina Hurricanes~Hurricanes",
      "New York Islanders~Islanders|Buffalo Sabres~Sabres|Ottawa Senators~Senators",
      "Columbus Blue Jackets~Blue Jackets"
    ]
  },
  {
    id:"culture-nhl-no-s-teams",
    group:"sports",
    topic:"Hockey",
    family:"hockey",
    prompt:"Name one of the five NHL teams whose nickname does not end in the letter S.",
    tiers:[
      "Colorado Avalanche~Avalanche",
      "Tampa Bay Lightning~Lightning",
      "Seattle Kraken~Kraken",
      "Minnesota Wild~Wild",
      "Utah Mammoth~Utah Hockey Club~Mammoth"
    ]
  },
  {
    id:"culture-nhl-west",
    group:"sports",
    topic:"Hockey",
    family:"hockey",
    prompt:"Name one of the 16 NHL teams in the Western Conference.",
    tiers:[
      "Chicago Blackhawks~Blackhawks|Edmonton Oilers~Oilers|Vegas Golden Knights~Golden Knights|Colorado Avalanche~Avalanche",
      "Los Angeles Kings~Kings|Dallas Stars~Stars|Vancouver Canucks~Canucks|St. Louis Blues~Blues",
      "Seattle Kraken~Kraken|Calgary Flames~Flames|Nashville Predators~Predators|Minnesota Wild~Wild",
      "Anaheim Ducks~Ducks|San Jose Sharks~Sharks|Winnipeg Jets~Jets",
      "Utah Mammoth~Utah Hockey Club~Mammoth"
    ]
  },
  {
    id:"culture-stanley-cup-original-six",
    group:"sports",
    topic:"Hockey",
    family:"hockey",
    prompt:"Name one of the “Original Six” NHL teams.",
    tiers:[
      "Boston Bruins~Bruins|New York Rangers~Rangers",
      "Chicago Blackhawks~Blackhawks",
      "Detroit Red Wings~Red Wings",
      "Montreal Canadiens~Canadiens~Habs",
      "Toronto Maple Leafs~Maple Leafs~Leafs"
    ]
  },
  {
    id:"culture-alien-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the seven Alien series feature films (excluding Alien vs. Predator).",
    tiers:[
      "Alien~Alien 1|Aliens~Alien 2",
      "Prometheus|Alien: Romulus~Romulus",
      "Alien 3",
      "Alien: Covenant~Covenant",
      "Alien Resurrection~Alien 4"
    ]
  },
  {
    id:"culture-batman-actors",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the seven actors who starred as Bruce Wayne / Batman in a live-action theatrical film (1966–2022).",
    tiers:[
      "Christian Bale|Robert Pattinson",
      "Michael Keaton|Ben Affleck",
      "George Clooney",
      "Val Kilmer",
      "Adam West"
    ]
  },
  {
    id:"culture-batman-solo-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the eight live-action solo Batman feature films (1989–2022).",
    tiers:[
      "The Dark Knight|The Batman|Batman~Batman 1989",
      "Batman Begins|The Dark Knight Rises",
      "Batman Returns",
      "Batman & Robin~Batman and Robin",
      "Batman Forever"
    ]
  },
  {
    id:"culture-bond-actors",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six actors who played James Bond in official Eon Productions films (1962–2021).",
    tiers:[
      "Daniel Craig|Sean Connery",
      "Pierce Brosnan",
      "Roger Moore",
      "Timothy Dalton",
      "George Lazenby"
    ]
  },
  {
    id:"culture-dc-justice-league-2017",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six superhero members of the Justice League in the 2017 film.",
    tiers:[
      "Batman|Superman",
      "Wonder Woman",
      "Aquaman",
      "The Flash~Flash",
      "Cyborg"
    ]
  },
  {
    id:"culture-despicable-me-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six theatrical films in the Despicable Me / Minions franchise (2010–2024).",
    tiers:[
      "Despicable Me~Despicable Me 1|Minions",
      "Despicable Me 2",
      "Despicable Me 3",
      "Despicable Me 4",
      "Minions: The Rise of Gru~The Rise of Gru~Minions 2"
    ]
  },
  {
    id:"culture-disney-princesses",
    group:"culture",
    topic:"Movies",
    family:"disney",
    prompt:"Name one of the 13 official Disney Princesses.",
    tiers:[
      "Cinderella|Snow White|Ariel|Belle",
      "Mulan|Moana|Rapunzel|Jasmine",
      "Tiana|Aurora~Sleeping Beauty",
      "Pocahontas|Merida",
      "Raya"
    ]
  },
  {
    id:"culture-disney-renaissance",
    group:"culture",
    topic:"Movies",
    family:"disney",
    prompt:"Name one of the 10 Walt Disney Animation Studios films of the Disney Renaissance (1989–1999).",
    tiers:[
      "The Lion King~Lion King|Aladdin|Beauty and the Beast|The Little Mermaid~Little Mermaid",
      "Mulan|Hercules|Tarzan",
      "Pocahontas",
      "The Hunchback of Notre Dame~Hunchback of Notre Dame",
      "The Rescuers Down Under~Rescuers Down Under"
    ]
  },
  {
    id:"culture-fast-furious-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the 10 main Fast & Furious saga films (Fast 1 through Fast X).",
    tiers:[
      "The Fast and the Furious~Fast and Furious 1|The Fast and the Furious: Tokyo Drift~Tokyo Drift|Fast Five~Fast 5",
      "2 Fast 2 Furious|Furious 7~Fast 7|Fast X~Fast 10",
      "Fast & Furious 6~Fast 6|The Fate of the Furious~Fast 8",
      "Fast & Furious~Fast 4",
      "F9~Fast 9"
    ]
  },
  {
    id:"culture-hunger-games-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five Hunger Games feature films (2012–2023).",
    tiers:[
      "The Hunger Games~Hunger Games 1",
      "The Hunger Games: Catching Fire~Catching Fire",
      "The Hunger Games: Mockingjay – Part 1~Mockingjay Part 1",
      "The Hunger Games: Mockingjay – Part 2~Mockingjay Part 2",
      "The Hunger Games: The Ballad of Songbirds & Snakes~Ballad of Songbirds and Snakes"
    ]
  },
  {
    id:"culture-ice-age-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five theatrical Ice Age movies.",
    tiers:[
      "Ice Age~Ice Age 1",
      "Ice Age: The Meltdown~The Meltdown~Ice Age 2",
      "Ice Age: Dawn of the Dinosaurs~Dawn of the Dinosaurs~Ice Age 3",
      "Ice Age: Continental Drift~Continental Drift~Ice Age 4",
      "Ice Age: Collision Course~Collision Course~Ice Age 5"
    ]
  },
  {
    id:"culture-indiana-jones-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five Indiana Jones feature films.",
    tiers:[
      "Raiders of the Lost Ark~Raiders",
      "Indiana Jones and the Last Crusade~The Last Crusade~Last Crusade",
      "Indiana Jones and the Temple of Doom~The Temple of Doom~Temple of Doom",
      "Indiana Jones and the Kingdom of the Crystal Skull~Kingdom of the Crystal Skull~Crystal Skull",
      "Indiana Jones and the Dial of Destiny~Dial of Destiny"
    ]
  },
  {
    id:"culture-inside-out-emotions-1",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five core emotions in the original Inside Out (2015).",
    tiers:[
      "Joy",
      "Sadness",
      "Anger",
      "Fear",
      "Disgust"
    ]
  },
  {
    id:"culture-inside-out-emotions-2",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the nine emotions inside Riley’s mind in Inside Out 2 (2024).",
    tiers:[
      "Joy|Sadness|Anger",
      "Anxiety|Fear|Disgust",
      "Envy",
      "Embarrassment",
      "Ennui"
    ]
  },
  {
    id:"culture-jurassic-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the seven theatrical Jurassic Park / Jurassic World films (1993–2025).",
    tiers:[
      "Jurassic Park~Jurassic Park 1|Jurassic World~Jurassic World 1",
      "The Lost World: Jurassic Park~The Lost World~Jurassic Park 2|Jurassic World: Fallen Kingdom~Fallen Kingdom",
      "Jurassic Park III~Jurassic Park 3",
      "Jurassic World Dominion~Dominion",
      "Jurassic World Rebirth~Rebirth~Jurassic Park 7"
    ]
  },
  {
    id:"culture-lotr-fellowship",
    group:"culture",
    topic:"Movies",
    family:"lotr",
    prompt:"Name one of the nine members of the Fellowship of the Ring.",
    tiers:[
      "Frodo Baggins~Frodo|Gandalf~Gandalf the Grey~Gandalf the White",
      "Aragorn~Strider|Legolas|Gimli",
      "Samwise Gamgee~Sam~Samwise|Boromir",
      "Peregrin Took~Pippin",
      "Meriadoc Brandybuck~Merry"
    ]
  },
  {
    id:"culture-marvel-infinity-stones",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six Infinity Stones in the Marvel Cinematic Universe.",
    tiers:[
      "Time Stone~Time|Space Stone~Space",
      "Mind Stone~Mind",
      "Power Stone~Power",
      "Soul Stone~Soul",
      "Reality Stone~Reality"
    ]
  },
  {
    id:"culture-mcu-avengers-original",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six original Avengers in the 2012 film The Avengers.",
    tiers:[
      "Iron Man~Tony Stark|Captain America~Steve Rogers",
      "Thor~Thor Odinson",
      "Hulk~The Hulk~Bruce Banner",
      "Black Widow~Natasha Romanoff",
      "Hawkeye~Clint Barton"
    ]
  },
  {
    id:"culture-mcu-phase-4",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name a Marvel Cinematic Universe movie released in Phase Four (2021–2022).",
    tiers:[
      "Spider-Man: No Way Home~No Way Home|Black Panther: Wakanda Forever~Wakanda Forever",
      "Doctor Strange in the Multiverse of Madness~Multiverse of Madness~Doctor Strange 2|Thor: Love and Thunder~Love and Thunder~Thor 4",
      "Black Widow",
      "Shang-Chi and the Legend of the Ten Rings~Shang-Chi",
      "Eternals~The Eternals"
    ]
  },
  {
    id:"culture-middle-earth-films",
    group:"culture",
    topic:"Movies",
    family:"lotr",
    prompt:"Name one of the six live-action Middle-earth feature films directed by Peter Jackson.",
    tiers:[
      "The Fellowship of the Ring~Fellowship of the Ring|The Return of the King~Return of the King",
      "The Two Towers~Two Towers",
      "An Unexpected Journey~The Hobbit An Unexpected Journey",
      "The Desolation of Smaug~The Hobbit The Desolation of Smaug",
      "The Battle of the Five Armies~The Hobbit The Battle of the Five Armies"
    ]
  },
  {
    id:"culture-mission-impossible-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the eight Mission: Impossible feature films (1996–2025).",
    tiers:[
      "Mission: Impossible~Mission Impossible 1|Mission: Impossible – Fallout~Fallout",
      "Mission: Impossible – Ghost Protocol~Ghost Protocol|Mission: Impossible – Rogue Nation~Rogue Nation",
      "Mission: Impossible 2~M:I-2~MI2|Mission: Impossible – Dead Reckoning~Dead Reckoning",
      "Mission: Impossible III~Mission Impossible 3~MI3",
      "Mission: Impossible – The Final Reckoning~The Final Reckoning"
    ]
  },
  {
    id:"culture-pirates-caribbean-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five Pirates of the Caribbean movies.",
    tiers:[
      "The Curse of the Black Pearl~Curse of the Black Pearl~Pirates 1",
      "Dead Man’s Chest~Dead Mans Chest~Pirates 2",
      "At World’s End~At Worlds End~Pirates 3",
      "Dead Men Tell No Tales~Pirates 5",
      "On Stranger Tides~Pirates 4"
    ]
  },
  {
    id:"culture-rocky-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six Rocky movies starring Sylvester Stallone as the title boxer (1976–2006).",
    tiers:[
      "Rocky~Rocky 1|Rocky IV~Rocky 4",
      "Rocky II~Rocky 2",
      "Rocky III~Rocky 3",
      "Rocky Balboa~Rocky 6",
      "Rocky V~Rocky 5"
    ]
  },
  {
    id:"culture-shrek-universe-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six theatrical feature films in the Shrek / Puss in Boots franchise.",
    tiers:[
      "Shrek~Shrek 1|Shrek 2",
      "Puss in Boots",
      "Shrek the Third~Shrek 3",
      "Puss in Boots: The Last Wish~The Last Wish~Puss in Boots 2",
      "Shrek Forever After~Shrek 4"
    ]
  },
  {
    id:"culture-snow-white-dwarfs",
    group:"culture",
    topic:"Movies",
    family:"disney",
    prompt:"Name one of the Seven Dwarfs in Disney’s Snow White and the Seven Dwarfs.",
    tiers:[
      "Grumpy|Sleepy",
      "Dopey|Happy",
      "Doc",
      "Sneezy",
      "Bashful"
    ]
  },
  {
    id:"culture-spider-man-solo-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the eight live-action Spider-Man solo feature films (2002–2021).",
    tiers:[
      "Spider-Man~Spider Man 1|Spider-Man: No Way Home~No Way Home|Spider-Man: Homecoming~Homecoming",
      "Spider-Man 2|The Amazing Spider-Man~Amazing Spider Man",
      "Spider-Man 3",
      "Spider-Man: Far From Home~Far From Home",
      "The Amazing Spider-Man 2~Amazing Spider Man 2~TASM 2"
    ]
  },
  {
    id:"culture-star-wars-episodes",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the nine numbered Skywalker Saga Star Wars films.",
    tiers:[
      "A New Hope~Star Wars~Episode IV~Episode 4|The Empire Strikes Back~Empire Strikes Back~Episode V~Episode 5",
      "Return of the Jedi~Episode VI~Episode 6|The Phantom Menace~Episode I~Episode 1|Revenge of the Sith~Episode III~Episode 3",
      "The Force Awakens~Episode VII~Episode 7|Attack of the Clones~Episode II~Episode 2",
      "The Last Jedi~Episode VIII~Episode 8",
      "The Rise of Skywalker~Episode IX~Episode 9"
    ]
  },
  {
    id:"culture-terminator-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the six Terminator feature films.",
    tiers:[
      "The Terminator~Terminator~Terminator 1|Terminator 2: Judgment Day~Terminator 2~T2",
      "Terminator 3: Rise of the Machines~Terminator 3~Rise of the Machines",
      "Terminator Salvation~Salvation",
      "Terminator: Dark Fate~Dark Fate",
      "Terminator Genisys~Genisys"
    ]
  },
  {
    id:"culture-toy-story-films-2025",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five theatrical Toy Story / Lightyear feature films released through 2025.",
    tiers:[
      "Toy Story~Toy Story 1",
      "Toy Story 2",
      "Toy Story 3",
      "Toy Story 4",
      "Lightyear"
    ]
  },
  {
    id:"culture-transformers-bay-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five live-action Transformers films directed by Michael Bay.",
    tiers:[
      "Transformers~Transformers 1",
      "Transformers: Revenge of the Fallen~Revenge of the Fallen~Transformers 2",
      "Transformers: Dark of the Moon~Dark of the Moon~Transformers 3",
      "Transformers: Age of Extinction~Age of Extinction~Transformers 4",
      "Transformers: The Last Knight~The Last Knight~Transformers 5"
    ]
  },
  {
    id:"culture-twilight-films",
    group:"culture",
    topic:"Movies",
    family:"movies",
    prompt:"Name one of the five Twilight Saga feature films.",
    tiers:[
      "Twilight~Twilight 1",
      "The Twilight Saga: New Moon~New Moon",
      "The Twilight Saga: Eclipse~Eclipse",
      "The Twilight Saga: Breaking Dawn – Part 1~Breaking Dawn Part 1",
      "The Twilight Saga: Breaking Dawn – Part 2~Breaking Dawn Part 2"
    ]
  },
  {
    id:"culture-adele-21",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Adele’s album 21.",
    tiers:[
      "Rolling in the Deep|Someone Like You",
      "Set Fire to the Rain|Rumour Has It",
      "Turning Tables|One and Only",
      "Don’t You Remember~Dont You Remember|Take It All|Lovesong|He Won’t Go~He Wont Go",
      "I’ll Be Waiting~Ill Be Waiting"
    ]
  },
  {
    id:"culture-beatles-abbey-road",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a song on The Beatles’ album Abbey Road.",
    tiers:[
      "Here Comes the Sun|Come Together",
      "Something|Octopus’s Garden~Octopuss Garden|Oh! Darling~Oh Darling",
      "I Want You (She’s So Heavy)~I Want You|Maxwell’s Silver Hammer~Maxwells Silver Hammer|Golden Slumbers|The End",
      "Because|Carry That Weight|You Never Give Me Your Money|Her Majesty|Mean Mr. Mustard|Sun King|Polythene Pam",
      "She Came In Through the Bathroom Window"
    ]
  },
  {
    id:"culture-beatles-uk-albums",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name one of the 12 core UK studio albums by The Beatles.",
    tiers:[
      "Abbey Road|Sgt. Pepper’s Lonely Hearts Club Band~Sgt Pepper~Sgt Peppers Lonely Hearts Club Band|The Beatles~The White Album~White Album",
      "Revolver|Rubber Soul|Let It Be|Help!",
      "Yellow Submarine|A Hard Day’s Night~Hard Days Night",
      "Please Please Me|With the Beatles",
      "Beatles for Sale"
    ]
  },
  {
    id:"culture-beyonce-lemonade",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Beyoncé’s album Lemonade.",
    tiers:[
      "Formation|Sorry|Hold Up",
      "Freedom|Don’t Hurt Yourself~Dont Hurt Yourself",
      "Daddy Lessons|6 Inch|All Night",
      "Pray You Catch Me|Love Drought|Sandcastles",
      "Forward"
    ]
  },
  {
    id:"culture-bruno-mars-24k-magic",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Bruno Mars’s album 24K Magic.",
    tiers:[
      "24K Magic|That’s What I Like~Thats What I Like",
      "Finesse|Versace on the Floor",
      "Chunky|Too Good to Say Goodbye",
      "Perm|Calling All My Lovelies",
      "Straight Up & Down~Straight Up and Down"
    ]
  },
  {
    id:"culture-bts-members",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name one of the seven members of the K-pop group BTS.",
    tiers:[
      "Jungkook~Jeon Jungkook|Jimin~Park Jimin",
      "V~Kim Taehyung|RM~Kim Namjoon",
      "Suga~Min Yoongi",
      "Jin~Kim Seokjin",
      "J-Hope~Jung Hoseok"
    ]
  },
  {
    id:"culture-chappell-roan-album",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Chappell Roan’s album The Rise and Fall of a Midwest Princess.",
    tiers:[
      "Pink Pony Club|HOT TO GO!~Hot To Go",
      "Red Wine Supernova|Casual|Femininomenon",
      "Super Graphic Ultra Modern Girl|After Midnight|My Kink Is Karma",
      "Coffee|Naked in Manhattan|California|Picture You|Kaleidoscope",
      "Guilty Pleasure"
    ]
  },
  {
    id:"culture-charli-xcx-brat",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Charli XCX’s album Brat.",
    tiers:[
      "360|Apple",
      "Von dutch|365|Girl, so confusing~Girl so confusing",
      "Sympathy is a knife|Club classics|Mean girls|Talk talk",
      "Everything is romantic|B2b|So I|Rewind|I might say something stupid",
      "I think about it all the time"
    ]
  },
  {
    id:"culture-dua-lipa-future-nostalgia",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Dua Lipa’s album Future Nostalgia.",
    tiers:[
      "Levitating|Don’t Start Now~Dont Start Now",
      "Break My Heart|Physical",
      "Future Nostalgia|Love Again|Hallucinate",
      "Pretty Please|Cool|Good in Bed",
      "Boys Will Be Boys"
    ]
  },
  {
    id:"culture-fleetwood-mac-rumours",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the original 1977 release of Fleetwood Mac’s album Rumours.",
    tiers:[
      "Dreams|The Chain|Go Your Own Way",
      "Don’t Stop~Dont Stop",
      "Never Going Back Again|Gold Dust Woman|Second Hand News",
      "You Make Loving Fun|Songbird|I Don’t Want to Know~I Dont Want to Know",
      "Oh Daddy"
    ]
  },
  {
    id:"culture-frank-ocean-blonde",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Frank Ocean’s album Blonde.",
    tiers:[
      "Nights|Pink + White~Pink and White|Ivy",
      "Self Control|White Ferrari|Nikes",
      "Solo|Godspeed|Skyline To|Seigfried",
      "Be Yourself|Good Guy|Close to You|Pretty Sweet|Facebook Story|Solo (Reprise)",
      "Futura Free"
    ]
  },
  {
    id:"culture-harry-styles-harrys-house",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Harry Styles’s album Harry’s House.",
    tiers:[
      "As It Was|Late Night Talking",
      "Music for a Sushi Restaurant|Matilda|Daylight",
      "Satellite|Little Freak|Grapejuice",
      "Cinema|Daydreaming|Keep Driving|Boyfriends",
      "Love of My Life"
    ]
  },
  {
    id:"culture-kanye-graduation",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Kanye West’s album Graduation.",
    tiers:[
      "Stronger|Flashing Lights",
      "I Wonder|Homecoming|Can’t Tell Me Nothing~Cant Tell Me Nothing",
      "Good Morning|Good Life|Champion",
      "Everything I Am|The Glory|Barry Bonds|Drunk and Hot Girls",
      "Big Brother"
    ]
  },
  {
    id:"culture-kendrick-gkmc",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Kendrick Lamar’s album good kid, m.A.A.d city.",
    tiers:[
      "Money Trees|Swimming Pools (Drank)~Swimming Pools",
      "Bitch, Don’t Kill My Vibe~Bitch Dont Kill My Vibe|m.A.A.d city~Maad City|Backseat Freestyle",
      "Poetic Justice|good kid|Sing About Me, I’m Dying of Thirst~Sing About Me",
      "The Art of Peer Pressure|Compton|Sherane a.k.a Master Splinter’s Daughter~Sherane",
      "Real"
    ]
  },
  {
    id:"culture-nirvana-nevermind",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name one of the 12 main tracks on Nirvana’s album Nevermind.",
    tiers:[
      "Smells Like Teen Spirit|Come as You Are",
      "Lithium|In Bloom",
      "Something in the Way|Polly|Breed",
      "Drain You|Territorial Pissings|On a Plain|Stay Away",
      "Lounge Act"
    ]
  },
  {
    id:"culture-olivia-rodrigo-guts",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Olivia Rodrigo’s album GUTS.",
    tiers:[
      "Vampire|Bad Idea Right?",
      "Get Him Back!~Get Him Back|All-American Bitch~All American Bitch",
      "Lacy|Love Is Embarrassing|Making the Bed",
      "Ballad of a Homeschooled Girl|Logical|The Grudge|Pretty Isn’t Pretty~Pretty Isnt Pretty",
      "Teenage Dream"
    ]
  },
  {
    id:"culture-one-direction-members",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name one of the five members of One Direction.",
    tiers:[
      "Harry Styles",
      "Zayn Malik~Zayn",
      "Liam Payne",
      "Niall Horan",
      "Louis Tomlinson"
    ]
  },
  {
    id:"culture-sabrina-carpenter-sns",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Sabrina Carpenter’s album Short n’ Sweet.",
    tiers:[
      "Espresso|Please Please Please",
      "Taste|Bed Chem|Juno",
      "Good Graces|Coincidence|Sharpest Tool",
      "Slim Pickins|Dumb & Poetic~Dumb and Poetic|Don’t Smile~Dont Smile",
      "Lie to Girls"
    ]
  },
  {
    id:"culture-spice-girls",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name one of the five members of the Spice Girls.",
    tiers:[
      "Posh Spice~Victoria Beckham",
      "Scary Spice~Mel B~Melanie Brown",
      "Baby Spice~Emma Bunton",
      "Ginger Spice~Geri Halliwell",
      "Sporty Spice~Mel C~Melanie Chisholm"
    ]
  },
  {
    id:"culture-taylor-swift-1989",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of Taylor Swift’s album 1989.",
    tiers:[
      "Shake It Off|Blank Space|Style",
      "Bad Blood|Wildest Dreams|Welcome to New York",
      "Out of the Woods|Clean",
      "All You Had to Do Was Stay|I Wish You Would|How You Get the Girl|This Love",
      "I Know Places"
    ]
  },
  {
    id:"culture-taylor-swift-reputation",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on Taylor Swift’s album Reputation.",
    tiers:[
      "Look What You Made Me Do~LWYMMD|Delicate|...Ready for It?~Ready for It",
      "Getaway Car|Don’t Blame Me~Dont Blame Me|Gorgeous",
      "End Game|I Did Something Bad|King of My Heart|Call It What You Want",
      "New Year’s Day~New Years Day|Dress|This Is Why We Can’t Have Nice Things|Dancing with Our Hands Tied",
      "So It Goes...~So It Goes"
    ]
  },
  {
    id:"culture-weeknd-after-hours",
    group:"culture",
    topic:"Music",
    family:"music",
    prompt:"Name a track on the standard edition of The Weeknd’s album After Hours.",
    tiers:[
      "Blinding Lights|Save Your Tears",
      "Heartless|In Your Eyes|After Hours",
      "Alone Again|Faith|Escape from LA",
      "Too Late|Hardest to Love|Scared to Live|Snowchild|Until I Bleed Out",
      "Repeat After Me (Interlude)~Repeat After Me"
    ]
  },
  {
    id:"culture-greek-muses",
    group:"culture",
    topic:"Mythology",
    family:"mythology",
    prompt:"Name one of the Nine Muses of Greek mythology.",
    tiers:[
      "Calliope|Clio",
      "Thalia|Melpomene",
      "Urania|Terpsichore",
      "Erato|Euterpe",
      "Polyhymnia"
    ]
  },
  {
    id:"culture-greek-olympians",
    group:"culture",
    topic:"Mythology",
    family:"mythology",
    prompt:"Name one of the 13 deities traditionally counted among the Twelve Olympians (including Hestia and Dionysus).",
    tiers:[
      "Zeus|Poseidon|Athena|Apollo",
      "Hera|Aphrodite|Ares|Hermes",
      "Artemis|Demeter",
      "Hephaestus|Dionysus",
      "Hestia"
    ]
  },
  {
    id:"culture-greek-underworld-rivers",
    group:"culture",
    topic:"Mythology",
    family:"mythology",
    prompt:"Name one of the five rivers of the Underworld in Greek mythology.",
    tiers:[
      "Styx~River Styx",
      "Lethe",
      "Acheron",
      "Phlegethon",
      "Cocytus"
    ]
  },
  {
    id:"culture-norse-nine-worlds",
    group:"culture",
    topic:"Mythology",
    family:"mythology",
    prompt:"Name one of the Nine Realms (Nine Worlds) of Norse mythology.",
    tiers:[
      "Asgard|Midgard",
      "Jotunheim~Jötunheimr|Helheim~Hel",
      "Muspelheim|Niflheim",
      "Alfheim~Álfheimr|Vanaheim",
      "Svartalfheim~Nidavellir"
    ]
  },
  {
    id:"culture-fifa-wc-2022-qf",
    group:"sports",
    topic:"Soccer",
    family:"soccer",
    prompt:"Name one of the eight countries that reached the quarterfinals of the 2022 men’s FIFA World Cup.",
    tiers:[
      "Argentina|France|Brazil",
      "England|Portugal",
      "Morocco",
      "Netherlands~Holland",
      "Croatia"
    ]
  },
  {
    id:"culture-fifa-wc-hosts",
    group:"sports",
    topic:"Soccer",
    family:"soccer",
    prompt:"Name one of the 18 countries that hosted a men’s FIFA World Cup (1930–2022).",
    tiers:[
      "Brazil|United States~US~USA~America|France|Germany",
      "Qatar|Russia|England~United Kingdom~UK|Italy",
      "Spain|Argentina|Mexico|South Africa",
      "Japan|South Korea|Uruguay|Switzerland|Sweden",
      "Chile"
    ]
  },
  {
    id:"culture-womens-world-cup-winners",
    group:"sports",
    topic:"Soccer",
    family:"soccer",
    prompt:"Name one of the five countries that have won a FIFA Women’s World Cup (1991–2023).",
    tiers:[
      "United States~US~USA~United States of America~America",
      "Spain~España",
      "Germany~Deutschland",
      "Japan",
      "Norway"
    ]
  },
  {
    id:"culture-big-bang-theory-cast",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the seven main cast characters in The Big Bang Theory (Season 6 onward).",
    tiers:[
      "Sheldon Cooper~Sheldon|Penny",
      "Leonard Hofstadter~Leonard|Howard Wolowitz~Howard",
      "Raj Koothrappali~Raj~Rajesh Koothrappali",
      "Amy Farrah Fowler~Amy",
      "Bernadette Rostenkowski~Bernadette"
    ]
  },
  {
    id:"culture-bobs-burgers-belchers",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the five members of the Belcher family in Bob’s Burgers.",
    tiers:[
      "Bob Belcher~Bob",
      "Tina Belcher~Tina",
      "Louise Belcher~Louise",
      "Linda Belcher~Linda",
      "Gene Belcher~Gene"
    ]
  },
  {
    id:"culture-family-guy-griffins",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six main members of the Griffin family (including Brian) in Family Guy.",
    tiers:[
      "Peter Griffin~Peter|Stewie Griffin~Stewie",
      "Brian Griffin~Brian",
      "Lois Griffin~Lois",
      "Meg Griffin~Meg",
      "Chris Griffin~Chris"
    ]
  },
  {
    id:"culture-friends-cast",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six main characters in the TV sitcom Friends.",
    tiers:[
      "Rachel Green~Rachel|Ross Geller~Ross",
      "Chandler Bing~Chandler",
      "Joey Tribbiani~Joey",
      "Monica Geller~Monica",
      "Phoebe Buffay~Phoebe"
    ]
  },
  {
    id:"culture-futurama-crew",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the seven core Planet Express crew members in Futurama.",
    tiers:[
      "Fry~Philip J. Fry|Bender~Bender Bending Rodriguez",
      "Leela~Turanga Leela",
      "Professor Farnsworth~Farnsworth|Zoidberg~Dr. Zoidberg",
      "Amy Wong~Amy",
      "Hermes Conrad~Hermes"
    ]
  },
  {
    id:"culture-got-stark-kids",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six Stark children (including Jon Snow) at Winterfell in Season 1 of Game of Thrones.",
    tiers:[
      "Jon Snow~Jon|Arya Stark~Arya",
      "Sansa Stark~Sansa",
      "Bran Stark~Bran",
      "Robb Stark~Robb",
      "Rickon Stark~Rickon"
    ]
  },
  {
    id:"culture-himym-cast",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the five main characters in How I Met Your Mother.",
    tiers:[
      "Barney Stinson~Barney",
      "Ted Mosby~Ted",
      "Robin Scherbatsky~Robin",
      "Marshall Eriksen~Marshall",
      "Lily Aldrin~Lily"
    ]
  },
  {
    id:"culture-modern-family-adults",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six main adult characters (parents and spouses) in Modern Family.",
    tiers:[
      "Phil Dunphy~Phil|Gloria Pritchett~Gloria",
      "Claire Dunphy~Claire",
      "Jay Pritchett~Jay",
      "Cameron Tucker~Cam~Cameron",
      "Mitchell Pritchett~Mitchell~Mitch"
    ]
  },
  {
    id:"culture-scooby-doo-gang",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the five main members of Mystery Inc. in Scooby-Doo.",
    tiers:[
      "Scooby-Doo~Scooby",
      "Shaggy Rogers~Shaggy",
      "Velma Dinkley~Velma",
      "Daphne Blake~Daphne",
      "Fred Jones~Fred"
    ]
  },
  {
    id:"culture-simpsons-family",
    group:"culture",
    topic:"TV",
    family:"simpsons",
    prompt:"Name one of the five members of the immediate Simpson family.",
    tiers:[
      "Homer Simpson~Homer",
      "Bart Simpson~Bart",
      "Marge Simpson~Marge",
      "Lisa Simpson~Lisa",
      "Maggie Simpson~Maggie"
    ]
  },
  {
    id:"culture-squid-game-s1-games",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six games played in Season 1 of Squid Game.",
    tiers:[
      "Red Light, Green Light~Red Light Green Light",
      "Tug of War|Marbles",
      "Dalgona~Honeycomb~Sugar Honeycomb~Ppopgi",
      "Glass Stepping Stones~Glass Bridge",
      "Squid Game"
    ]
  },
  {
    id:"culture-stranger-things-party",
    group:"culture",
    topic:"TV",
    family:"tv-characters",
    prompt:"Name one of the six kids in “The Party” in Stranger Things (Season 2 onward).",
    tiers:[
      "Eleven~El~Jane Hopper|Mike Wheeler~Mike",
      "Dustin Henderson~Dustin",
      "Will Byers~Will",
      "Lucas Sinclair~Lucas",
      "Max Mayfield~Max"
    ]
  }
)
