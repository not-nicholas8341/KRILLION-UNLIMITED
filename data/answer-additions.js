'use strict'

// Extra guesses for broad prompts. Additions to existing cards earn Uncommon
// and leave the scores of previously accepted names intact.
;(() => {
  const extra = {
    'easy-europe':'Russia|Turkey~Türkiye|Cyprus|Malta|Kosovo|Bosnia and Herzegovina~Bosnia|Belarus|Luxembourg|Vatican City~Vatican~Holy See',
    'easy-asia':'Russia|Turkey~Türkiye|Taiwan|Cyprus|Georgia|Armenia|Azerbaijan|Palestine~State of Palestine|Israel|Iraq|Indonesia|Pakistan',
    'easy-island-countries':'Federated States of Micronesia~Micronesia~FSM|Marshall Islands|Solomon Islands|Papua New Guinea|Timor-Leste~East Timor|Taiwan|Brunei|Haiti|Dominican Republic|Trinidad and Tobago~Trinidad Tobago|Antigua and Barbuda~Antigua Barbuda|Saint Kitts and Nevis~St Kitts and Nevis|Saint Vincent and the Grenadines~St Vincent and the Grenadines|Cabo Verde~Cape Verde|Sao Tome and Principe|Kiribati',
    'easy-european-capitals':'Moscow|Minsk|Luxembourg City~Luxembourg|Monaco|Andorra la Vella|San Marino|Vatican City|Valletta|Nicosia|Pristina|Ankara',
    'easy-u-s-cities':'San Jose|San Antonio|Fort Worth|El Paso|Pasadena|Oakland|Long Beach|Santa Monica|Santa Barbara|Bakersfield|Fresno|Anaheim|Irvine|Stockton|Santa Fe|Santa Cruz|Reno|Boulder|Colorado Springs|Knoxville|Chattanooga|Louisville|Lexington|Charleston|Richmond|Norfolk|Virginia Beach|Wilmington|Greensboro|Charlotte|Durham|Columbia|Augusta|Birmingham|Montgomery|Mobile|Tampa|St Petersburg~Saint Petersburg|Fort Lauderdale|West Palm Beach|Boca Raton|Tallahassee|Fort Myers|Pensacola|Sioux Falls|Rapid City|Bismarck|Lincoln|Omaha|Topeka|Wichita|Des Moines|Madison|Green Bay|Ann Arbor|Grand Rapids|Lansing|Flint|Fort Wayne|South Bend|Akron|Dayton|Toledo|Buffalo|Syracuse|Albany|Rochester|Newark|Trenton|Jersey City|New Haven|Hartford|Providence|Manchester|Cambridge|Worcester|Lowell|Bangor|Hilo|Juneau|Fairbanks|Tacoma|Olympia|Eugene|Salem|Bend|Missoula|Cheyenne|Lubbock|Plano|Arlington|Corpus Christi|Little Rock|Baton Rouge|Shreveport|Tulsa',
    'easy-islands':'Long Island|Staten Island|Rhode Island~Aquidneck Island|Isle Royale|Nantucket|Martha’s Vineyard|Key West|Sanibel Island~Sanibel|Kodiak Island~Kodiak|Santa Catalina Island~Catalina Island|Alcatraz|Bermuda|Barbados|Trinidad|Tobago|Hispaniola|Saint Lucia~St Lucia|Aruba|Curacao|Bonaire|Gran Canaria|Tenerife|Lanzarote|Madeira|São Miguel|Shetland Mainland|Guernsey|Jersey|Anglesey|Wight|Flores|Lombok|Komodo|New Guinea|North Island|South Island|Norfolk Island|Rottnest Island|Kangaroo Island|Fraser Island~K’gari|Bougainville|Saipan|Zanzibar~Unguja|Pemba Island|Mauritius|Réunion|Malta|Gozo|Santorini|Rhodes|Corfu|Mykonos|Kos|Luzon|Cebu|Boracay|Okinawa|Kyushu|Shikoku|Sakhalin|Wrangel Island',
    'easy-rivers':'St Lawrence~Saint Lawrence|Delaware|Susquehanna|Potomac|Sacramento|Snake River|Columbia|Willamette|Tennessee River|Arkansas River|Red River|Brazos|Platte|Gila River|James River|Allegheny|Monongahela|Charles River|Merrimack|Connecticut River|Ottawa River|Fraser River|Mackenzie|Athabasca|Saskatchewan River|Irrawaddy~Ayeyarwady|Salween|Pearl River|Amur|Lena|Ob|Yenisei|Dnieper~Dnipro|Don|Douro|Ebro|Vistula|Oder|Moselle|Meuse|Main|Scheldt|Avon|Trent|Severn|Shannon|Liffey|Tay|Clyde|Tyne|Mersey|Tweed|Murray|Darling|Waikato|Senegal River|Orange River|Okavango|Blue Nile|White Nile|Uruguay River|Magdalena',
    'easy-reptiles':'Green iguana|Leopard gecko|Crested gecko|Tokay gecko|Anole~green anole|Agama|Frilled lizard|Blue-tongued skink|Slow worm|Legless lizard|Sand boa|King cobra|Black mamba|Coral snake|Copperhead|Cottonmouth~water moccasin|Viper|Adder|Hognose snake|Kingsnake|Milk snake|Ball python|Burmese python|Reticulated python|Leatherback turtle|Loggerhead turtle|Hawksbill turtle|Painted turtle|Red-eared slider|Terrapin|Galápagos tortoise|Sulcata tortoise|American alligator|Nile crocodile|Saltwater crocodile',
    'easy-flying-animals':'Wren|Finch|Robin|Cardinal|Blue jay|Jay|Starling|Kestrel|Condor|Vulture|Kingbird|Swallow|Sand martin|Magpie|Blackbird|Pheasant|Quail|Heron|Egret|Ibis|Stork|Crane|Cormorant|Oystercatcher|Tern|Puffin|Gannet|Petrel|Kākā|Kea|Cockatoo|Macaw|Budgie|Canary|Hornbill|Bumblebee|Honeybee|Cicada|Mayfly|Damselfly|Lacewing|Horsefly|Stink bug|Leafhopper',
    'casual-ocean-animals':'Blue whale|Humpback whale|Sperm whale|Beluga|Narwhal|Porpoise|Fur seal|Sea lion|Elephant seal|Manatee|Dugong|Great white shark~great white|Hammerhead shark~hammerhead|Whale shark|Nurse shark|Tiger shark|Mako shark|Reef shark|Thresher shark|Sawfish|Skate|Jellyfish|Box jellyfish|Portuguese man o’ war~man o war|Moon jelly|Sea sponge~sponge|Sea slug~nudibranch|Cone snail|Abalone|Conch|Whelk|Barnacle|Oyster|Mussel|Scallop|Cockle|Krill|Copepod|Horseshoe crab|Hermit crab|Spider crab|King crab|Blue crab|Sand dollar|Brittle star|Feather star|Hagfish|Lamprey|Tuna|Sardine|Anchovy|Herring|Mackerel|Cod|Haddock|Pollock|Halibut|Flounder|Sole|Marlin|Sailfish|Swordfish|Barracuda|Grouper|Snapper|Surgeonfish~tang|Parrotfish|Butterflyfish|Lionfish|Stonefish|Triggerfish|Damselfish|Wrasse|Gobies~goby|Cleaner shrimp|Mantis shrimp|Moonfish|Ocean sunfish~mola mola|Tripod fish|Lanternfish|Viperfish|Dragonfish|Blobfish|Dumbo octopus|Giant squid|Colossal squid|Blue-ringed octopus|Humboldt squid|Giant Pacific octopus|Sea snake|Marine iguana',
    'casual-pets':'Betta fish~Siamese fighting fish|Guppy|Molly|Neon tetra|Platy|Koi|Angelfish|Oscar fish|Clownfish|Pufferfish|Cory catfish~corydoras|Pleco|Zebra danio|Lovebird|Cockatoo|Macaw|African grey parrot|Conure|Finch|Zebra finch|Dove|Pigeon|Duck|Chicken|Goat|Pig|Mini pig|Horse|Alpaca|Donkey|Llama|Fancy rat|Fancy mouse|Syrian hamster|Dwarf hamster|Lionhead rabbit|Holland lop|Leopard gecko|Crested gecko|Blue-tongued skink|Ball python|Corn snake|Kingsnake|Boa constrictor|Box turtle|Red-eared slider|Sulcata tortoise|Crested newt|Fire-bellied toad|Tree frog|African dwarf frog|Bearded dragon|Praying mantis|Millipede|Giant African land snail',
    'casual-farm-animals':'Bull|Steer|Calf|Lamb|Kid goat|Piglet|Hen|Pony|Miniature horse~mini horse|Draft horse|Zebu|Bison|Camel|Dromedary|Reindeer|Guinea pig|Peking duck|Pekin duck|Mallard|Rhea|Muscovy duck|Guinea hen',
    'easy-fruit-bowl':'Lemon|Lime|Satsuma|Navel orange|Blood orange|Passionfruit~passion fruit|Gooseberry|Mulberry|Boysenberry|Loganberry|Elderberry|Currant|Blackcurrant|Redcurrant|Cranberry|Lingonberry|Cloudberry|Huckleberry|Açaí~acai|Dragonfruit~dragon fruit|Plantain|Jackfruit|Durian|Breadfruit|Soursop|Cherimoya|Sugar apple~sweetsop|Pawpaw|Medlar|Quince|Tamarind|Loquat|Jujube|Sapodilla|Mamey sapote|Black sapote|Rose apple|Finger lime|Kumquat|Calamansi|Pomelo|Yuzu|Ugli fruit|Prickly pear|Pepino melon|Kiwano~horned melon|Asian pear~nashi|Pluot|Tayberry|Salak~snake fruit|Santol|Jabuticaba',
    'easy-dessert':'Chocolate chip cookies~chocolate chip cookie|Cookies~cookie|Fruit salad|Banana pudding|Chocolate pudding|Sticky toffee pudding|Sponge cake|Pound cake|Angel food cake|Red velvet cake|Black Forest cake|Chocolate lava cake~lava cake|Chocolate truffles|Fudge|Macarons~macaron|Coconut macaroon~macaroon|Gelato|Sorbet|Sherbet|Frozen yogurt~froyo|Custard|Profiteroles~cream puffs|Éclair|Madeleine|Danish pastry|Cinnamon buns~cinnamon bun|Apple crumble|Apple crisp|Pumpkin pie|Pecan pie|Key lime pie|Blueberry pie|Lemon meringue pie|Chocolate cream pie|Strawberry shortcake|S’mores~smores|Rocky road|Banoffee pie|Dole Whip|Kulfi|Halo-halo|Bibingka|Leche flan|Mango sticky rice|Pisang goreng|Tangyuan|Egg tart|Pastel de nata|Basbousa|Rice Krispies Treat~Rice Krispie treat',
    'casual-pizza':'Pineapple chunks|Black olives|Green olives|Banana peppers|Pepperoncini|Chili flakes~red pepper flakes|Chili oil|Hot honey|Italian sausage|Chorizo|Pulled pork|Ground turkey|Meatball|Canadian bacon|Pancetta|Guanciale|Mortadella|Tuna|Shrimp|Salmon|Crab|Mussels|Oysters|Calamari|Egg|Eggplant~aubergine|Zucchini~courgette|Corn|Peas|Potato|Sweet potato|Capers|Kale|Oregano|Rosemary|Parsley|Cilantro|Dill|Pickles|Cucumber|Lemon|Buffalo chicken|BBQ chicken~barbecue chicken|Barbecue sauce~BBQ sauce|Gorgonzola|Goat cheese|Parmesan|Pecorino|Burrata|Provolone|Cheddar|Gouda|Gruyère|Fontina|Havarti|Blue cheese|Truffle|Roasted red peppers|Butternut squash|Chives|Scallions~green onions',
    'casual-breakfast':'Egg sandwich|English muffin|Biscuit|Cinnamon roll|Donut~doughnut|Scone|Apple|Orange|Berries|Strawberries|Blueberries|Grapes|Grapefruit|Pear|Peach|Cantaloupe|Melon|Fruit|Jam|Peanut butter|Ham|Turkey bacon|Canadian bacon|Breakfast sausage|Hard-boiled eggs|Fried eggs|Poached eggs|Eggs Benedict|Egg bites|Frittata|Quiche|Breakfast pizza|Breakfast quesadilla|Muesli|Overnight oats|Cream of wheat|Porridge|Upma|Dosa|Poha|Chapati|Paratha|Full English breakfast|Beans on toast|Baked beans|Smoked salmon~lox|Natto|Tamago kake gohan|Miso soup|Huevos rancheros|Arepa|Empanada|Steak and eggs|Chicken and waffles',
    'casual-ice-cream':'Dark chocolate|White chocolate|Double chocolate|Chocolate fudge|Chocolate brownie|Fudge ripple|Chocolate peanut butter|Vanilla bean|French vanilla|Oreo~Oreo ice cream|Chocolate malt|Stracciatella|Spumoni|Cherry Garcia|Vanilla caramel swirl|Dulce de leche|Toffee|Butterscotch|Honeycomb|Hazelnut|Almond|Almond fudge|Praline|Walnut|Cinnamon|Ginger|Pumpkin spice|Eggnog|Peppermint|Blue moon|Rainbow|Tiger tail|Maple|Bourbon vanilla|Lemon curd|Lime|Orange sherbet|Pineapple|Watermelon|Raspberry|Blackberry|Blackcurrant|Lychee|Jackfruit|Durian|Guava|Passion fruit|Papaya|Thai tea|Hong Kong milk tea|Brown sugar|Jasmine|Cardamom|Saffron|Cereal milk|Olive oil|Balsamic strawberry',
    'easy-sandwiches':'Bologna~baloney|Mortadella|Prosciutto|Pastrami|Corned beef|Roasted vegetables|Eggplant|Roasted red pepper|Grilled mushrooms|Fried fish|Smoked salmon~lox|Sardines|Anchovies|Crab|Lobster|Shrimp|Tofu|Falafel|Bean spread|Almond butter|Cream cheese|Feta|Goat cheese|Brie|Provolone|Parmesan|Pepper jack|Monterey Jack|Havarti|Arugula~rocket|Spinach|Kale|Sprouts|Basil|Jalapeños|Sriracha|Hot sauce|Horseradish|Ketchup|Relish|Pickled onions|Sliced apple|Pear|Cranberry sauce|Chutney|Sauerkraut|Kimchi',
    'casual-beach-day':'Beach bag|Phone|Camera|Waterproof camera|Cash|Wallet|Keys|Sunscreen stick|Lip balm|Aloe vera|Hand sanitizer|Wipes|Trash bag|Water shoes|Sun shirt|Rash guard|Cover-up|Change of clothes|Shorts|T-shirt|Hair tie|Brush|Comb|Snorkel mask|Dive mask|Life jacket|Fishing rod|Tackle box|Bait|Paddleboard|Kayak|Canoe|Sandcastle molds|Shell bag|Metal detector|Walkie-talkie|Binoculars|Spikeball set|Paddleball set|Bocce balls|Beach tennis racket|Deck of cards|Speaker|Portable charger|Ice packs|Fruit|Sandwiches|Tissues|First aid kit',
    'casual-music':'Organ|Pipe organ|Electric guitar|Classical guitar|Mandola|Fiddle|Electric bass|Synthesizer~synth|Keytar|Melodica|Concertina|Bandoneon|Timpani|Snare drum|Bass drum|Cymbals|Triangle|Cowbell|Gong|Woodblock|Claves|Conga~congas|Cajón|Djembe|Tabla|Steelpan~steel drum|Glockenspiel|Vibraphone|Tubular bells~chimes|Bass clarinet|English horn|Euphonium|Sousaphone|Cornet|Bugle|Flugelhorn|Bass recorder|Pan flute~panpipes|Shakuhachi|Tin whistle|Kazoo|Jew’s harp~jaw harp|Zither|Dulcimer|Hammered dulcimer|Lute|Oud|Balalaika|Bouzouki|Santoor|Koto|Shamisen|Sarod|Bansuri|Pipa|Guqin|Guzheng|Veena|Nyckelharpa|Hurdy-gurdy|Handpan',
    'casual-round-objects':'Baseball|Basketball|Soccer ball~football|Volleyball|Bowling ball|Ping pong ball|Beach ball|Bottle cap|Jar lid|Pan lid|Pot lid|Dinner plate|Saucer|Drink coaster|Round mirror|Wall clock|Watch face|Door wreath|Rubber band|Hula hoop|Napkin ring|Round placemat|Serving tray|Magnifying glass|Circular saw blade|Pizza cutter|Tape roll|Toilet paper roll|Paper towel roll|Battery|Spool|Bobbin|Wheel|Tire|Dartboard|Moon lamp|Round vase|Rubber ball|Snow globe|Button cell'
  }

  // Words before ~ are the displayed answer. All names are checked before
  // adding the entry so alternate spellings do not create extra score slots.
  const key=value=>value.normalize('NFKD').toLowerCase().replace(/\p{Mark}|[^\p{Letter}\p{Number}]/gu,'')
  function newAnswers(id,existing) {
    const result=[]
    const seen=new Set(existing.flatMap(row=>row.split('~').map(key)))
    const candidates=[...(extra[id]||'').split('|'),...(DiveVocabulary.get(id)||[])]
    for(const candidate of candidates.filter(Boolean)) {
      const keys=candidate.split('~').map(key)
      if(keys.some(name=>seen.has(name))) continue
      keys.forEach(name=>seen.add(name))
      result.push(candidate)
    }
    return result
  }
  // A shared list can supply a new nickname for an already scored answer.
  // Keep it on that entry, preserving its tier and the one Legendary slot.
  function enrichAliases(q) {
    const rows=q.tiers.map(tier=>tier.split('|').map(answer=>answer.split('~')))
    const names=new Map()
    for(const row of rows.flat()) for(const alias of row) names.set(key(alias),row)
    function attach(row,alias) {
      if(!alias || names.has(key(alias))) return
      row.push(alias)
      names.set(key(alias),row)
    }
    for(const candidate of DiveVocabulary.get(q.id)||[]) {
      const aliases=candidate.split('~')
      const target=names.get(key(aliases[0]))
      if(target) for(const alias of aliases.slice(1)) attach(target,alias)
    }
    if(q.id==='easy-rivers') {
      for(const row of rows.flat()) {
        const bare=row[0].replace(/ River$/i,'')
        attach(row,bare)
        attach(row,bare+' River')
        attach(row,'River '+bare)
      }
    }
    q.tiers=rows.map(tier=>tier.map(row=>row.join('~')).join('|'))
  }
  globalThis.enrichAliases=enrichAliases
  globalThis.newAnswers=newAnswers
})()
