'use strict'

;(() => {
  // The first answers are everyday guesses. Answers toward the end of a list
  // are less obvious, and the last one earns the single Legendary slot.
  const sets = [
    ['world','Europe','Name a country in Europe.','France|Italy|Spain|Germany|United Kingdom~UK|Ireland|Greece|Portugal|Sweden|Norway|Finland|Denmark|Poland|Netherlands~Holland|Belgium|Switzerland|Austria|Iceland|Ukraine|Romania|Hungary|Czechia~Czech Republic|Croatia|Slovakia|Slovenia|Lithuania|Latvia|Estonia|Bulgaria|Serbia|Albania|Montenegro|North Macedonia|Moldova|Andorra|Monaco|San Marino|Liechtenstein'],
    ['world','Asia','Name a country in Asia.','China|Japan|India|South Korea|Thailand|Vietnam|Indonesia|Philippines|Singapore|Malaysia|Pakistan|Nepal|Bangladesh|Sri Lanka|Mongolia|North Korea|Saudi Arabia|Israel|Iran|Iraq|Jordan|Lebanon|United Arab Emirates~UAE|Qatar|Kuwait|Oman|Yemen|Syria|Afghanistan|Cambodia|Laos|Myanmar~Burma|Kazakhstan|Uzbekistan|Kyrgyzstan|Tajikistan|Turkmenistan|Bhutan|Maldives|Brunei|Timor-Leste~East Timor|Bahrain'],
    ['world','Island countries','Name a country made up of one or more islands.','Japan|United Kingdom~UK|New Zealand|Iceland|Cuba|Jamaica|Philippines|Indonesia|Sri Lanka|Madagascar|Ireland|Singapore|Maldives|Bahamas|Fiji|Barbados|Cyprus|Malta|Mauritius|Seychelles|Samoa|Tonga|Vanuatu|Dominica|Grenada|Saint Lucia~St Lucia|Bahrain|Comoros|Palau|Tuvalu|Nauru'],
    ['world','European capitals','Name a capital city in Europe.','London|Paris|Rome|Madrid|Berlin|Dublin|Athens|Lisbon|Oslo|Stockholm|Copenhagen|Helsinki|Amsterdam|Brussels|Vienna|Warsaw|Prague|Budapest|Kyiv~Kiev|Reykjavik|Bern|Bucharest|Sofia|Zagreb|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Belgrade|Sarajevo|Tirana|Skopje|Podgorica|Chisinau|Vaduz'],
    ['world','U.S. cities','Name a city in the United States.','New York City~NYC~New York|Los Angeles~LA|Chicago|Miami|Boston|Seattle|San Francisco~SF|Las Vegas~Vegas|Houston|Dallas|Austin|Atlanta|Philadelphia~Philly|Washington DC~DC|Denver|Orlando|Detroit|Phoenix|San Diego|Portland|Honolulu|Nashville|New Orleans|Baltimore|Cleveland|Pittsburgh|Cincinnati|Memphis|Minneapolis|St Louis~Saint Louis|Kansas City|Salt Lake City|Anchorage|Indianapolis|Columbus|Milwaukee|Oklahoma City|Tucson|Sacramento|Raleigh|Jacksonville|Albuquerque|Boise|Savannah|Spokane|Fargo|Burlington|Duluth'],
    ['world','World landmarks','Name a famous landmark tourists visit.','Eiffel Tower|Statue of Liberty|Big Ben|Great Wall of China~Great Wall|Taj Mahal|Colosseum|Pyramids of Giza~Pyramids~Great Pyramid|Golden Gate Bridge|Grand Canyon|Mount Everest~Everest|Stonehenge|Hollywood Sign|Sydney Opera House|Leaning Tower of Pisa|Niagara Falls|Mount Rushmore|Machu Picchu|Sagrada Familia|Burj Khalifa|Christ the Redeemer|Tower Bridge|Times Square|Louvre~Louvre Museum|Angkor Wat|Petra|Acropolis|Chichen Itza|Uluru~Ayers Rock|Palace of Versailles~Versailles|Table Mountain|Hagia Sophia|Neuschwanstein Castle'],
    ['world','Rivers','Name a river anywhere in the world.','Nile|Amazon|Mississippi|Thames~River Thames|Colorado|Yangtze|Ganges~Ganga|Danube|Rhine|Seine|Hudson|Ohio|Missouri|Rio Grande|Yellow River~Huang He|Mekong|Congo|Volga|Tigris|Euphrates|Indus|Jordan|Yukon|Zambezi|Niger|Tagus|Po|Tiber|Elbe|Loire|Rhône|Brahmaputra|Orinoco|Paraná|Limpopo'],
    ['world','Islands','Name an island.','Hawaii~Big Island|Greenland|Iceland|Madagascar|Cuba|Jamaica|Bali|Tasmania|Manhattan|Puerto Rico|Taiwan|Sri Lanka|Oahu|Maui|Borneo|Sumatra|Java|Sicily|Sardinia|Corsica|Crete|Cyprus|Majorca~Mallorca|Ibiza|Guam|Easter Island~Rapa Nui|Baffin Island|Newfoundland|Vancouver Island|Isle of Wight|Isle of Man|Isle of Skye~Skye|Jeju|Kauai|Palawan|Hokkaido|Honshu|Mindanao|Socotra'],
    ['animals','Safari','Name an animal you might see on a safari in Africa.','Lion|Elephant~African elephant|Giraffe|Zebra|Rhino~rhinoceros|Hippo~hippopotamus|Leopard|Cheetah|Hyena|Buffalo~African buffalo|Crocodile|Ostrich|Baboon|Wildebeest~gnu|Gazelle|Impala|Warthog|Meerkat|Jackal|African wild dog~painted dog|Kudu|Eland|Waterbuck|Topi|Springbok|Gerenuk|Secretary bird|Marabou stork|Dik-dik|Bat-eared fox'],
    ['animals','Flying animals','Name an animal that can fly on its own.','Eagle|Pigeon|Bat|Butterfly|Bee|Fly|Mosquito|Sparrow|Parrot|Owl|Seagull~gull|Duck|Goose|Crow|Hummingbird|Dragonfly|Moth|Wasp|Ladybug~ladybird|Falcon|Hawk|Raven|Heron|Pelican|Flamingo|Toucan|Woodpecker|Kingfisher|Sandpiper|Firefly|Hornet|Albatross|Swift|Osprey|Flying fox|Frigatebird'],
    ['animals','Reptiles','Name a reptile.','Snake|Lizard|Turtle|Crocodile|Alligator|Gecko|Iguana|Chameleon|Tortoise|Komodo dragon|Cobra|Python|Rattlesnake|Boa constrictor|Anaconda|Bearded dragon|Garter snake|Sea turtle|Skink|Gila monster|Caiman|Gharial|Monitor lizard|Corn snake|Box turtle|Snapping turtle|Basilisk|Tuatara'],
    ['animals','Bugs','Name an insect you might spot outdoors.','Ant|Bee|Butterfly|Fly|Mosquito|Ladybug~ladybird|Grasshopper|Dragonfly|Beetle|Wasp|Moth|Cricket|Firefly~lightning bug|Cicada|Praying mantis~mantis|Termite|Earwig|Stink bug|Aphid|Water strider|Lacewing|Mayfly|Damselfly|Katydid|Caddisfly|Dobsonfly'],
    ['animals','Dogs','Name a dog breed.','Labrador~Labrador Retriever~Lab|Golden Retriever|German Shepherd|Poodle|Bulldog~English Bulldog|Beagle|Husky~Siberian Husky|Chihuahua|Pug|Dachshund~wiener dog|Corgi~Welsh Corgi|Boxer|Rottweiler|Dalmatian|Great Dane|French Bulldog~Frenchie|Shih Tzu|Border Collie|Australian Shepherd~Aussie|Pomeranian|Doberman~Doberman Pinscher|Yorkshire Terrier~Yorkie|Boston Terrier|Cocker Spaniel|Basset Hound|Saint Bernard~St Bernard|Shiba Inu|Newfoundland|Samoyed|Akita|Bernese Mountain Dog|Bichon Frise|Whippet|Papillon|Vizsla|Lagotto Romagnolo'],
    ['animals','Freshwater','Name an animal you might see in or around a pond.','Frog|Duck|Fish|Turtle|Dragonfly|Crayfish~crawfish|Snail|Goose|Heron|Toad|Tadpole|Salamander|Newt|Goldfish|Koi|Beaver|Otter|Muskrat|Water strider|Mosquito|Water beetle|Leech|Coot|Kingfisher|Grebe|Water scorpion'],
    ['food','Fruit bowl','Name a fruit eaten as a snack or dessert.','Apple|Banana|Orange|Grape~grapes|Strawberry|Blueberry|Watermelon|Pineapple|Pear|Peach|Mango|Raspberry|Kiwi~kiwifruit|Cherries~cherry|Plum|Blackberry|Cantaloupe|Honeydew|Grapefruit|Mandarin~tangerine|Clementine|Pomegranate|Papaya|Nectarine|Apricot|Fig|Date|Coconut|Guava|Passion fruit|Dragon fruit~pitaya|Lychee|Persimmon|Star fruit~carambola|Rambutan|Mangosteen|Longan|Feijoa'],
    ['food','Vegetables','Name something people cook as a vegetable.','Carrot|Potato|Broccoli|Corn|Peas|Green beans|Spinach|Lettuce|Cabbage|Cucumber|Onion|Tomato|Bell pepper|Cauliflower|Zucchini~courgette|Mushrooms~mushroom|Asparagus|Sweet potato|Brussels sprouts|Celery|Kale|Beet~beetroot|Radish|Pumpkin|Eggplant~aubergine|Okra|Leek|Turnip|Parsnip|Bok choy|Artichoke|Watercress|Fennel|Kohlrabi|Romanesco'],
    ['food','Dessert','Name a dessert.','Ice cream|Cake|Brownies~brownie|Chocolate chip cookie|Apple pie|Donut~doughnut|Cupcake|Cheesecake|Pudding|Chocolate cake|Sundae|Milkshake|Banana split|Cinnamon roll|Popsicle~ice pop|Fruit tart|Rice pudding|Lemon bars|Peach cobbler|Carrot cake|Chocolate mousse|Creme brulee|Tiramisu|Churros~churro|Baklava|Flan|Panna cotta|Bread pudding|Tres leches cake|Pavlova|Cannoli|Mochi|Gulab jamun|Baked Alaska|Knafeh'],
    ['food','Drinks','Name a drink people order at a café.','Coffee|Tea|Hot chocolate~hot cocoa|Latte|Cappuccino|Espresso|Iced coffee|Iced tea|Lemonade|Water|Orange juice|Mocha|Americano|Flat white|Chai latte|Matcha latte|Cold brew|Smoothie|Milkshake|Apple juice|Herbal tea|Macchiato|Decaf|Cortado|Frappé|Affogato|Sparkling water|London fog|Vietnamese iced coffee|Turkish coffee|Dalgona coffee|Lavender latte|Mazagran'],
    ['food','Sandwiches','Name something you might put inside a sandwich.','Cheese|Ham|Turkey|Lettuce|Tomato|Chicken|Peanut butter|Jelly~jam|Bacon|Egg|Tuna|Salami|Mustard|Mayonnaise~mayo|Pickles|Roast beef|Onion|Cucumber|Avocado|Hummus|Swiss cheese|Cheddar|Mozzarella|Salmon|Coleslaw|Meatballs|Pulled pork|Arugula|Pesto|Olive spread|Artichoke|Tempeh|Pickled radish'],
    ['home','Bathroom','Name something you might find in a bathroom.','Toothbrush|Toothpaste|Towel|Soap|Shampoo|Toilet paper|Toilet|Sink|Shower|Bathtub|Mirror|Bath mat|Shower curtain|Hairbrush|Comb|Razor|Makeup|Deodorant|Mouthwash|Floss|Conditioner|Lotion|Plunger|Wastebasket|Scale|Hair dryer|Washcloth|Shower cap|Cotton swabs~Q-tips|Nail clippers|Toilet brush|Squeegee|Pumice stone'],
    ['home','Garage','Name something you might find in a garage.','Car|Bicycle~bike|Truck|Toolbox|Lawn mower~mower|Hammer|Ladder|Broom|Shovel|Rake|Boxes|Paint cans|Motorcycle|Workbench|Garden hose|Leaf blower|Extension cord|Screwdriver|Wrench|Tire|Jack|Helmet|Cooler|Shop vacuum|Wheelbarrow|Power drill|Snow shovel|Pressure washer|Battery charger|Air compressor|Floor jack|Creeper seat'],
    ['home','Supermarket','Name something you might buy at a supermarket.','Milk|Eggs|Bread|Cheese|Chicken|Apples|Bananas|Cereal|Rice|Pasta|Butter|Yogurt~yoghurt|Tomatoes|Carrots|Potatoes|Ice cream|Coffee|Tea|Soda|Chips|Crackers|Cookies|Toilet paper|Paper towels|Dish soap|Laundry detergent|Flour|Sugar|Salt|Cooking oil|Oats|Canned beans|Peanut butter|Dates|Nori|Tahini'],
    ['home','Living room','Name something you might find in a living room.','Couch~sofa|Television~TV|Remote control~remote|Coffee table|Lamp|Rug|Chair|Pillow|Curtains|Bookshelf|Book|Blanket|Houseplant|Clock|Wall art|Picture frame|Ottoman|Game console|Speakers|Recliner|End table~side table|Fireplace|Magazines|Vase|Throw pillow|Television stand~TV stand|Record player|Projector|Coasters|Fire screen'],
    ['travel','Airport','Name something you might see at an airport.','Airplane~plane|Suitcase~luggage|Passport|Pilot|Runway|Boarding gate~gate|Security checkpoint|Boarding pass|Baggage carousel~baggage claim|Departure board|Airport shuttle|Flight attendant|Control tower|Ticket counter|Moving walkway|Food court|Luggage cart|Escalator|Jet bridge|Duty-free shop|Taxi stand|Windsock|Baggage tug|Ground crew|Radar antenna|Aircraft deicing truck'],
    ['travel','Road trip','Name a place people might stop during a road trip.','Gas station|Rest stop~rest area|Restaurant|Hotel|Motel|Drive-through~drive thru|Grocery store|Coffee shop|Fast-food restaurant|Park|Campground|Scenic overlook~viewpoint|Diner|Convenience store|Visitor center|Museum|Beach|Truck stop|Charging station|Farm stand|National park|Lake|Trailhead|Picnic area|Roadside attraction|Ferry terminal|Weigh station'],
    ['outdoors','Garden','Name something you might find in a garden.','Flowers~flower|Grass|Tree|Tomato plant|Roses~rose|Soil~dirt|Worm~earthworm|Bee|Butterfly|Watering can|Garden hose|Rake|Shovel|Plant pot|Compost|Seeds|Carrots|Lettuce|Sunflower|Snail|Slug|Ladybug|Weeds|Birdbath|Trellis|Mulch|Wheelbarrow|Pruning shears|Cold frame|Cloches~cloche'],
    ['outdoors','Park','Name something people do at a park.','Walk|Run~jog|Play|Picnic|Ride a bike~cycle|Walk the dog|Sit on a bench|Read|Play soccer~soccer|Fly a kite~kite flying|Play frisbee~frisbee|Play basketball~basketball|Skateboard|Watch birds~birdwatching|Take photos|Hike|Fish|Draw|Feed ducks|Play catch|Do yoga|Ride a scooter|Roller skate|Play tennis~tennis|Do tai chi|Geocache~geocaching'],
    ['outdoors','Winter','Name something people wear to stay warm in winter.','Coat|Jacket|Sweater~jumper|Hat|Scarf|Gloves|Boots|Socks|Hoodie|Mittens|Beanie|Earmuffs|Snow pants|Thermal underwear~long johns|Fleece|Parka|Cardigan|Down jacket|Turtleneck|Balaclava|Neck warmer~neck gaiter|Wool socks|Leg warmers|Puffer vest|Wool liner gloves'],
    ['creative','Movies','Name a snack you might order at a movie theater.','Popcorn|Nachos|Candy|Chocolate|Pretzel|Hot dog|Chips|Ice cream|M&M’s~M and Ms|Skittles|Gummy bears|Sour Patch Kids|Junior Mints|Milk Duds|Raisinets|Twizzlers|Cookie dough bites|Reese’s Pieces|Pizza|French fries~fries|Churros|Mozzarella sticks|Onion rings|Chicken tenders|Jalapeno poppers'],
    ['creative','Crafts','Name something you might use for a craft project.','Paper|Scissors|Glue|Tape|Markers|Paint|Crayons|Pencil|Cardboard|String|Yarn|Fabric|Buttons|Beads|Felt|Glitter|Stickers|Pipe cleaners~chenille stems|Ribbon|Popsicle sticks~craft sticks|Clay|Hot glue gun|Pom-poms|Stamps|Tissue paper|Contact paper|Embroidery floss|Washi tape|Mod Podge|Grommets'],
    ['games','Video games','Name a video game you can play with friends.','Minecraft|Fortnite|Roblox|Mario Kart|Among Us|Rocket League|Call of Duty~COD|FIFA~EA Sports FC|NBA 2K|Super Smash Bros~Smash Bros|Apex Legends|Overwatch|Valorant|Fall Guys|Mario Party|Animal Crossing|Stardew Valley|Terraria|Splatoon|League of Legends|Counter-Strike~CS2|Grand Theft Auto Online~GTA Online|Street Fighter|Tekken|It Takes Two|Overcooked|Sea of Thieves|Deep Rock Galactic|PlateUp|Unrailed'],
    ['games','Outdoor games','Name a game people can play outside.','Tag|Hide and seek|Soccer|Basketball|Baseball|Frisbee|Kickball|Catch|Hopscotch|Jump rope~skipping rope|Four square|Dodgeball|Capture the flag|Red light green light|Simon says|Horseshoes|Cornhole~beanbag toss|Bocce|Croquet|Badminton|Volleyball|Pickleball|Lawn bowling|Tug of war|Sack race|Sardines|Kubb|Mölkky~Molkky'],
    ['school','School subjects','Name a subject students might study in school.','Math~mathematics|English|Science|History|Art|Music|Physical education~PE~gym|Geography|Biology|Chemistry|Physics|Spanish|French|Computer science|Social studies|Health|Algebra|Geometry|Literature|Economics|Civics|Environmental science|Photography|Drama|Journalism|Psychology|Statistics|Metalworking|Technical drawing'],
    ['classics','Weather','Name something you might see in the sky.','Sun|Moon|Stars|Clouds|Rainbow|Airplane~plane|Bird|Helicopter|Kite|Lightning|Hot air balloon|Drone|Rain|Snow|Meteor~shooting star|Planet|Satellite|Contrail|Northern lights~aurora|Space station~ISS|Comet|Eclipse|Halo|Sundog|Sun pillar']
  ]

  const morePrompts = [
    ['world','Great Britain','Name a city in Great Britain.','London|Manchester|Liverpool|Birmingham|Edinburgh|Glasgow|Cardiff|Oxford|Cambridge|Bristol|York|Bath|Leeds|Newcastle upon Tyne~Newcastle|Sheffield|Aberdeen|Swansea|Inverness|Exeter|Dundee|Ripon'],
    ['world','Canada','Name a city in Canada.','Toronto|Vancouver|Montreal|Ottawa|Calgary|Edmonton|Quebec City~Quebec|Winnipeg|Victoria|Halifax|Hamilton|Regina|Saskatoon|Windsor|Kingston|St. John’s~Saint Johns|Moncton|Yellowknife|Whitehorse|Iqaluit'],
    ['world','Pacific','Name a country that has a coastline on the Pacific Ocean or one of its seas.','United States~USA|Canada|Mexico|Japan|China|Australia|New Zealand|Russia|South Korea|North Korea|Philippines|Chile|Peru|Ecuador|Colombia|Vietnam|Thailand|Indonesia|Malaysia|Singapore|Cambodia|Costa Rica|Panama|Guatemala|El Salvador|Honduras|Nicaragua|Fiji|Papua New Guinea|Solomon Islands|Vanuatu|Samoa|Tonga|Kiribati|Tuvalu'],
    ['world','Four letters','Name a country with exactly four letters in its common English name.','Chad|Cuba|Fiji|Iran|Iraq|Laos|Mali|Oman|Peru|Togo'],
    ['animals','Sea mammals','Name a mammal that spends much of its life in the ocean.','Dolphin|Whale|Seal|Sea lion|Walrus|Sea otter|Polar bear|Orca~killer whale|Manatee|Dugong|Narwhal|Beluga|Porpoise|Humpback whale|Blue whale|Sperm whale|Leopard seal|Elephant seal|Fin whale'],
    ['animals','Flightless birds','Name a bird that cannot fly.','Ostrich|Penguin|Emu|Kiwi|Cassowary|Rhea|Dodo|Kakapo|Takahe|Weka|Flightless cormorant|Inaccessible Island rail|Campbell teal'],
    ['animals','Stripes','Name an animal with a striped coat, body, or shell.','Tiger|Zebra|Skunk~striped skunk|Bumblebee|Clownfish|Chipmunk|Tabby cat|Wasps~wasp|Lionfish|Coral snake|Zebra finch|Zebra shark|Striped hyena|Okapi|Oncilla|Banded sea krait|Numbat'],
    ['animals','Cold places','Name an animal that lives in the Arctic.','Polar bear|Arctic fox|Caribou~reindeer|Walrus|Snowy owl|Arctic hare|Arctic wolf|Narwhal|Beluga|Musk ox~muskox|Ringed seal|Puffin|Arctic tern|Bowhead whale|Arctic cod|Rock ptarmigan|Little auk'],
    ['animals','Night animals','Name an animal known for being active at night.','Owl|Bat|Raccoon|Opossum~possum|Skunk|Fox|Hedgehog|Moth|Mouse|Rat|Hamster|Firefly|Aardvark|Sugar glider|Slow loris|Fennec fox|Kakapo|Tarsier|Potoo'],
    ['animals','Long tails','Name an animal with a long tail.','Monkey|Cat|Dog|Squirrel|Rat|Mouse|Horse|Lion|Tiger|Kangaroo|Fox|Lemur|Crocodile|Iguana|Chameleon|Gecko|Peacock|Pheasant|Spider monkey|Snow leopard|Jerboa'],
    ['food','Birthday cake','Name something you could decorate a birthday cake with.','Frosting~icing|Candles|Sprinkles|Chocolate|Cherries|Strawberries|Whipped cream|Fondant|Chocolate chips|Gummy bears|Crushed cookies|Fruit|Candy|Marshmallows|Caramel drizzle|Edible flowers|Wafer paper|Marzipan|Candied violets'],
    ['food','Dip platter','Name a food you can dip into hummus.','Pita bread~pita|Carrot~carrots|Celery|Crackers|Cucumber|Pretzels|Bell pepper|Tortilla chips|Pita chips|Breadsticks|Broccoli|Cauliflower|Radishes|Snap peas|Cherry tomatoes|Zucchini|Endive'],
    ['food','Salad bowl','Name an ingredient people put in a salad.','Lettuce|Tomato|Cucumber|Onion|Carrot|Spinach|Croutons|Cheese|Chicken|Avocado|Bell pepper|Cabbage|Corn|Olives|Chickpeas|Apple|Hard-boiled egg|Pumpkin seeds|Walnuts|Cranberries|Edamame|Watercress|Radicchio'],
    ['home','Desk','Name something you might keep on a desk.','Computer|Keyboard|Mouse|Monitor|Notebook|Pen|Pencil|Lamp|Mug|Calendar|Phone|Charger|Stapler|Sticky notes|Desk mat|Paper clips|Printer|Calculator|Coaster|Document tray|Letter opener|Bookends'],
    ['home','Power went out','Name something that can give you light during a power outage.','Flashlight~torch|Candle|Battery lantern|Phone~phone flashlight|Headlamp|Matches|Lighter|Glow stick|Oil lamp|Camping lantern|Emergency light|Solar lantern|Fireplace|Gas lantern|Crank flashlight'],
    ['outdoors','At the pool','Name something you might bring to a swimming pool.','Swimsuit~bathing suit|Towel|Goggles|Sunscreen|Flip flops|Water bottle|Swim cap|Floaties~water wings|Pool noodle|Beach ball|Swim fins|Kickboard|Earplugs|Nose clip|Pool float|Rash guard|Pull buoy'],
    ['outdoors','Picnic','Name a food people might bring on a picnic.','Sandwich|Chips|Apple|Grapes|Strawberries|Cookies|Crackers|Cheese|Watermelon|Carrot sticks|Potato salad|Pasta salad|Fried chicken|Deviled eggs|Hummus|Brownies|Trail mix|Olives|Empanadas'],
    ['games','Court sports','Name a sport you can play on a court.','Basketball|Tennis|Volleyball|Pickleball|Badminton|Squash|Racquetball|Handball|Netball|Dodgeball|Futsal|Paddle tennis|Padel|Sepak takraw|Korfball'],
    ['creative','Party sound','Name something that can make a loud noise at a party.','Speaker|Music|Balloon|Fireworks|Party popper|Whistle|Drums|Horn|Karaoke|Microphone|Clapping|Cheering|Noisemaker|Cymbals|Air horn|Cowbell|Vuvuzela'],
    ['creative','Photography','Name something people take pictures of on vacation.','Sunset|Beach|Mountains|Food|Family|Friends|Landmarks|Animals|Ocean|Hotel|City skyline|Street art|Waterfall|Sunrise|Museum|Market|Passport stamp|Trail sign|Mosaic'],
    ['travel','Suitcase','Name something people pack for a weekend away.','Shirts|Pants|Socks|Shoes|Underwear|Toothbrush|Toothpaste|Charger|Pajamas|Jacket|Book|Shampoo|Deodorant|Hat|Sunglasses|Comb|Laundry bag|Travel pillow|Packing cubes|Luggage strap'],
    ['school','Group work','Name something students use to make a classroom poster.','Poster board|Markers|Glue|Scissors|Ruler|Pencils|Pens|Colored pencils|Crayons|Tape|Paper|Stickers|Photos|Paint|Stencils|Highlighters|Letter stickers|Mounting squares'],
    ['classics','Shapes','Name a shape you might learn about in school.','Circle|Square|Triangle|Rectangle|Oval|Star|Heart|Diamond|Hexagon|Pentagon|Octagon|Cube|Sphere|Cylinder|Cone|Pyramid|Trapezoid|Rhombus|Parallelogram|Crescent|Torus|Dodecahedron'],
    ['classics','Smells','Name something that has a strong smell.','Perfume|Garlic|Onions|Coffee|Skunk|Cheese|Vinegar|Bleach|Soap|Scented candle|Flowers|Gasoline|Smoke|Paint|Peppermint|Burnt toast|Fish|Cinnamon|Sulfur|Mothballs|Asafoetida']
  ]

  const bank = globalThis.DIVE_BANK
  const byId = new Map(bank.map(question=>[question.id,question]))
  const counts = [0,.27,.53,.77]
  function add(id,group,topic,prompt,answers,variant=false,family=id,additions=[]) {
    const stops=counts.map(part=>Math.floor(part*answers.length)).concat(answers.length-1)
    const tiers=stops.map((start,i)=>answers.slice(start,stops[i+1]).join('|'))
    tiers[1]=[tiers[1],...additions].join('|')
    const question={id,group,topic,prompt,family,tiers,variant,starter:!variant}
    bank.push(question)
    return question
  }
  const slug=text=>text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
  const answerList=question=>question.tiers.join('|').split('|').filter(Boolean)
  const sources = [
    ['world-un','a UN member country'],['world-africa','a country in Africa'],
    ['world-us-states','a U.S. state'],['world-us-capitals','a U.S. state capital'],
    ['world-south-america','a country in South America'],['world-eu-members','an EU member country'],
    ['everyday-pasta','an Italian pasta shape'],
    ['casual-breakfast','a breakfast food'],['casual-pizza','a pizza topping'],
    ['casual-snacks','a road trip snack'],['casual-ice-cream','an ice cream flavor'],
    ['casual-kitchen','a kitchen tool'],['casual-laundry','an item of clothing'],
    ['casual-bedroom','something found in a bedroom'],['casual-fixing-things','a hand tool'],
    ['casual-beach-day','something you could bring to the beach'],
    ['casual-camping','something you might pack for camping'],
    ['casual-farm-animals','a farm animal'],['casual-ocean-animals','an ocean animal'],
    ['casual-pets','an animal that people keep as a pet'],
    ['casual-backyard-birds','a North American backyard bird'],
    ['casual-card-games','a game played with a standard deck of cards'],
    ['casual-sports-gear','a sport played with a ball'],
    ['casual-board-games','a board game'],['casual-minecraft','a creature in Minecraft survival mode'],
    ['casual-getting-around','a vehicle'],['casual-music','a musical instrument'],
    ['casual-art-supplies','something you can draw or paint with'],
    ['casual-costumes','a classic Halloween costume'],['casual-party-supplies','a birthday party supply'],
    ['casual-school-day','something carried in a school backpack'],
    ['casual-colors','a paint color'],['casual-round-objects','a round object found at home']
  ]
  for(const [group,topic,prompt,list] of sets) {
    const id='easy-'+slug(topic)
    const answers=list.split('|')
    add(id,group,topic,prompt,answers)
    sources.push([id,/^Name (.+)\.$/.exec(prompt)[1],answers,group,topic])
  }
  for(const [group,topic,prompt,list] of morePrompts) {
    add('easy-'+slug(topic),group,topic,prompt,list.split('|'))
  }

  // Broad, everyday prompts draw from the same curated lists as narrower cards.
  // Order the core answers by rarity, then merge the related lists below.
  const everyday=[
    ['animals','Zoo day','Name an animal you could see at a zoo.',
      'Lion|Tiger|Elephant|Giraffe|Monkey|Bear|Gorilla|Zebra|Penguin|Panda~giant panda|Hippo|Rhino|Snake|Crocodile|Kangaroo|Chimpanzee|Alligator|Sloth|Koala|Turtle|Peacock|Leopard|Cheetah|Polar bear|Red panda|Parrot|Flamingo|Otter|Sea lion|Ostrich|Wolf|Orangutan|Moose|Bison|Capybara|Camel|Toucan|Lemur|Komodo dragon|Tapir|Axolotl|Binturong~bearcat',
      'easy-safari casual-farm-animals easy-reptiles easy-night-animals easy-cold-places'],
    ['animals','Wings','Name an animal with wings.',
      'Bird|Eagle|Butterfly|Bee|Chicken|Duck|Penguin|Bat|Fly|Owl|Hawk|Parrot|Turkey|Pigeon|Ostrich|Goose|Swan|Emu|Peacock|Seagull|Flamingo|Hummingbird|Falcon|Vulture|Pelican|Wasp|Beetle|Crow|Dragonfly|Moth|Cockatoo|Toucan|Puffin|Roadrunner|Albatross|Macaw|Ibis|Kookaburra|Cassowary|Hoopoe|Kakapo',
      'casual-backyard-birds'],
    ['world','City break','Name a city you might visit on vacation.',
      'Paris|London|Tokyo|New York~New York City~NYC|Rome|Miami|Los Angeles|Sydney|Dubai|Las Vegas|Madrid|Barcelona|Berlin|Venice|Athens|Toronto|Amsterdam|Mexico City|Rio de Janeiro~Rio|Seoul|Beijing|Shanghai|Hong Kong|Singapore|Bangkok|Moscow|Istanbul|Cairo|Cape Town|Cancun|Lisbon|Orlando|Honolulu|Vancouver|Florence|Dublin|Melbourne|Vienna|Milan|Osaka|Kyoto|Mumbai|Delhi|New Delhi|Bengaluru~Bangalore|Kolkata|Karachi|Dhaka|Jakarta|Hanoi|Ho Chi Minh City~Saigon|Manila|Kuala Lumpur|Taipei|Auckland|Wellington|San Juan|Lima|Buenos Aires|Santiago|Bogota|Sao Paulo|Medellin|Havana|San Diego|Nice|Lyon|Manchester|Munich|Hamburg|Frankfurt|Naples|Prague|Zurich|Geneva|Tel Aviv|Jerusalem|Abu Dhabi|Doha|Riyadh|Mecca|Medina|Casablanca|Marrakesh~Marrakech|Nairobi|Lagos|Johannesburg|Accra|Addis Ababa|Brisbane|Perth|Adelaide|Gold Coast|Bogor|Busan|Chiang Mai|Phuket City|Dubrovnik|Queenstown|Ushuaia',
      'easy-u-s-cities easy-european-capitals easy-great-britain easy-canada'],
    ['world','Passport','Name a country you could visit with a passport.',
      'France|Italy|Japan|United States~USA~US~America|Mexico|Canada|United Kingdom~UK|Spain|Germany|Australia|China|India|Brazil|Greece|Thailand|South Korea|Egypt|South Africa|New Zealand|Switzerland|Turkey|Jamaica|Netherlands|Peru|Vietnam|Costa Rica|Croatia|Iceland|Fiji|Maldives|Bhutan|Kiribati|Tuvalu|Palau|Nauru',
      'world-un easy-asia easy-europe easy-island-countries'],
    ['food','Snack attack','Name a snack you might sneak into a movie.',
      'Candy|Chocolate|Chips|Popcorn|Gummy bears|Cookies|Soda|Water|Pizza|Burger|Fries|Gum|Chocolate bar|M&Ms|Skittles|Hot dog|Sandwich|Doritos|Nachos|Tacos|Nuts|Pretzels|Crackers|Chicken nuggets|Jerky|Donut|Burrito|Sushi|Granola bar|Brownie|Churro|Marshmallows|Pocky|Macaron|Baklava',
      'casual-snacks easy-movies'],
    ['food','Sweet tooth','Name something sweet you might eat at a party.',
      'Cake|Cupcake|Candy|Chocolate|Ice cream|Cookie|Brownie|Donut|Pie|Fruit|Cheesecake|Pudding|Fudge|Cotton candy|Lollipop|Gummies|Jelly beans|Chocolate bar|Marshmallow|Muffin|Chocolate cake|Strawberries|Watermelon|Grapes|Churro|Popcorn ball|Fruit salad|Trifle|Cake pop|Pavlova|Cannoli|Profiterole|Croquembouche',
      'easy-dessert'],
    ['travel','Lost luggage','Name something you would hate to leave behind at a hotel.',
      'Phone|Wallet|Passport|Keys|Money|Charger|Laptop|Bag|Suitcase|Clothes|Shoes|Watch|Headphones|Glasses|Purse|Ring|Jewelry~jewellery|Necklace|Earrings|Bracelet|Camera|ID|Credit card|Ticket|Medication|Tablet|Backpack|Makeup|Pillow|Teddy bear|Souvenir|Wedding ring|Retainer|Hearing aid|Engagement ring|Diary|Lucky charm',
      'easy-suitcase casual-carry-on'],
    ['home','No batteries','Name something that runs on batteries or needs charging.',
      'Phone~cell phone~smartphone|Laptop|Remote~remote control|Tablet~iPad|Watch|Clock|Flashlight~torch|Car|Camera|Headphones|Earbuds~AirPods|Toy|Controller~game controller|Mouse|Keyboard|Speaker|Radio|Alarm clock|Electric toothbrush|Smartwatch|Drone|Robot|Vacuum|Power bank~portable charger|Electric car|Nintendo Switch|Game Boy|Calculator|Smoke detector|Toy car|RC car|Doorbell|Light|Lamp|Electric scooter|Electric bike|Electric razor|Shaver|Hearing aid|Thermometer|Walkie talkie|Microphone|Portable fan|Drill|E reader~Kindle|GPS|Baby monitor|Fitness tracker|Flash|Electric guitar tuner|Pacemaker|Metal detector|Laser pointer|Garage door opener|Wireless headset|Portable console|PSP|Steam Deck|VR headset|Electric skateboard|Electric wheelchair|Scale|Digital camera|Camcorder|Headlamp|Fairy lights|Battery pack|Smart ring|Polaroid camera|Stud finder|Electric whisk|Milk frother|Electric lighter|Portable projector|Rangefinder'],
    ['creative','Dream job','Name a job a kid might want when they grow up.',
      'Doctor|Teacher|Firefighter~fireman|Police officer~cop|Astronaut|Vet~veterinarian|Nurse|Pilot|Actor|Singer|YouTuber|Athlete|Football player|Soccer player|Basketball player|Chef|Artist|Dancer|Scientist|Engineer|Lawyer|President|Builder|Gamer|Streamer|Musician|Baseball player|Hockey player|Tennis player|Race car driver|Mechanic|Model|Fashion designer|Dentist|Surgeon|Writer~author|Painter|Farmer|Soldier|Marine biologist|Zookeeper|Baker|Bus driver|Truck driver|Train driver|Driver|Architect|Business owner|CEO|Entrepreneur|Programmer|Software engineer|Game developer|Game designer|Animator|Director|Movie star|Rock star|Pop star|Rapper|Influencer|TikToker|Photographer|Journalist|Reporter|Detective|Spy|Magician|Comedian|Clown|Hairdresser|Barber|Makeup artist|Stylist|Electrician|Plumber|Carpenter|Flight attendant|Coach|Gymnast|Skateboarder|Lifeguard|Swimmer|Boxer|Wrestler|Hacker|Coder|Professor|Psychologist|Therapist|Accountant|Judge|Politician|Mayor|Waiter|Cashier|Chef assistant|Park ranger|Dog walker|Animal trainer|Zoologist|Archaeologist|Paleontologist|Astronomer|Meteorologist|Inventor|Stunt double|Foley artist'],
    ['games','Superpowers','Name a superpower you would want.',
      'Flight~fly~flying|Invisibility~invisible|Super strength~strength|Super speed~speed|Teleportation~teleport|Time travel|Mind reading~read minds|Telekinesis|Shape shifting~shapeshifting|Healing|Immortality|Laser eyes|X ray vision|Invincibility|Super hearing|Telepathy|Mind control|Stop time~freeze time|Time manipulation~time control|Fire~fire control|Water control|Ice~ice powers|Lightning|Electricity|Magic|Stretching~elasticity|Breathing underwater~underwater breathing|Talking to animals~talk to animals|Super intelligence|Super vision|Night vision|Wall crawling~climb walls|Web shooting|Shrinking|Growing|Super jump|Force field|Regeneration|Weather control|Gravity control|Reality warping|Cloning~duplication|Predict the future~see the future|Resurrection|Luck|Walking through walls~phasing|Animal transformation|Super senses|Super reflexes|Portal creation~portals|Energy blasts|Heat vision|Earth bending|Water bending|Air bending|Fire bending|Elemental control|Plant control|Animal control|Light manipulation|Darkness manipulation|Sound manipulation|Hypnosis|Possession|Power copying~copy powers|Time reversal|Slow motion|Super durability|Unlimited money|Omnipotence|Technopathy']
  ]
  for(const [group,topic,prompt,list,related=''] of everyday) {
    const id='easy-'+slug(topic)
    add(id,group,topic,prompt,list.split('|'))
    const pool=[]
    for(const key of related.split(' ').filter(Boolean)) {
      const base=answerList(bank.find(q=>q.id===key))
      pool.push(...base,...newAnswers(key,base))
    }
    if(pool.length) DiveVocabulary.set(id,pool)
  }

  // Use the same ordinary subjects for optional wordplay. The condition uses
  // the full answer name, including common names such as USA and UK.
  const letters='abcdefghijklmnopqrstuvwxyz'
  const rules=[
    ['vowel','starts with a vowel',s=>/^[aeiou]/.test(s)],
    ['consonant','starts with a consonant',s=>/^[^aeiou]/.test(s)],
    ['end-vowel','ends with a vowel',s=>/[aeiou]$/.test(s)],
    ['end-consonant','ends with a consonant',s=>/[^aeiou]$/.test(s)],
    ['one-word','is one word',s=>!s.includes(' ')],
    ['multiple-words','has more than one word',s=>s.includes(' ')],
    ...[...letters].map(char=>['has-'+char,'contains the letter '+char.toUpperCase(),s=>s.includes(char)]),
    ['short','has at most five letters',s=>s.replace(/[^a-z]/g,'').length<=5],
    ['long','has eight or more letters',s=>s.replace(/[^a-z]/g,'').length>=8]
  ]
  for(const [id,subject,customAnswers,customGroup,customTopic] of sources) {
    const base=byId.get(id)
    const answers=customAnswers||answerList(base)
    const extras=newAnswers(id,answers)
    const normalized=text=>text.normalize('NFD').replace(/\p{Mark}/gu,'').toLowerCase()
    const variants=[]
    const seen=new Set()
    for(const [key,condition,matches] of rules) {
      const eligible=answers.map((answer,i)=>{
        const names=answer.split('~').filter(name=>matches(normalized(name)))
        return names.length ? {answer:names.join('~'),i} : null
      }).filter(Boolean)
      if(eligible.length<9 || eligible.length===answers.length || eligible.filter(x=>x.i<12).length<3) continue
      const signature=eligible.map(x=>x.i).join(',')
      if(seen.has(signature)) continue
      seen.add(signature)
      const additions=extras.map(answer=>answer.split('~').filter(name=>matches(normalized(name))).join('~')).filter(Boolean)
      variants.push({key,condition,matches,answers:eligible.map(x=>x.answer),additions})
    }
    for(const variant of variants) {
      const question=add(`easy-${id}-${variant.key}`,customGroup||base.group,customTopic||base.topic,
        `Name ${subject} whose name ${variant.condition}.`,variant.answers,true,base?.family||id,variant.additions)
      question.sourceId=id
      question.acceptsName=name=>variant.matches(normalized(name))
    }
  }
})()
