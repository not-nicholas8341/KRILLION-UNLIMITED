// Original prompts and editorial rarity bands. See docs/culture-sources.md.
globalThis.DIVE_BANK.push(
  {
    id: "culture-swift", group: "culture", topic: "Music", family: "music",
    prompt: "Name a Taylor Swift studio album released through 2025.",
    tiers: [
      "1989~Nineteen Eighty Nine|Red|Lover",
      "Taylor Swift~Debut~Taylor Swift Debut~Self Titled|Reputation~Rep|Midnights|Folklore|The Life of a Showgirl~Life of a Showgirl~TLOAS~Showgirl",
      "Fearless|Speak Now|The Tortured Poets Department~Tortured Poets Department~TTPD~The Tortured Poets Department The Anthology",
      "Evermore|1989 (Taylor’s Version)~1989 TV|Red (Taylor’s Version)~Red TV",
      "Fearless (Taylor’s Version)~Fearless TV|Speak Now (Taylor’s Version)~Speak Now TV"
    ]
  },
  {
    id: "culture-sour", group: "culture", topic: "Music", family: "music",
    prompt: "Name a song on Olivia Rodrigo’s album SOUR.",
    tiers: [
      "Drivers License~Driver License~Drivers Licence|Good 4 U~Good For You~Good 4 You~Good For U",
      "Deja Vu|Traitor",
      "Brutal|Happier|Favorite Crime~Favourite Crime",
      "Jealousy, Jealousy~Jealousy|Enough for You~Enough 4 U~Enough for U",
      "Hope Ur Ok~Hope You’re Ok~Hope Ur Okay~Hope You're Okay|1 Step Forward, 3 Steps Back~One Step Forward Three Steps Back~1 Step Forward~One Step Forward"
    ]
  },
  {
    id: "culture-gnx", group: "culture", topic: "Music", family: "music",
    prompt: "Name a track on Kendrick Lamar’s album GNX.",
    tiers: [
      "Luther~Luther ft SZA|TV Off~TV Off ft Lefty Gunplay",
      "Squabble Up|GNX",
      "Wacced Out Murals~Whacked Out Murals~Wacked Out Murals|Peekaboo|Reincarnated",
      "Hey Now|Heart Pt. 6~The Heart Pt 6~The Heart Part 6~Heart Part 6~The Heart Part Six~The Heart Pt Six~Heart Pt Six~Heart Part Six|Gloria~Gloria ft SZA",
      "Dodger Blue|Man at the Garden"
    ]
  },
  {
    id: "culture-eilish", group: "culture", topic: "Music", family: "music",
    prompt: "Name a track on Billie Eilish’s Hit Me Hard and Soft.",
    tiers: [
      "Birds of a Feather~BOAF",
      "Lunch|Wildflower",
      "Chihiro|Blue|The Greatest~Greatest",
      "Skinny|L’Amour de Ma Vie~Amour de ma vie~Lamour",
      "The Diner~Diner|Bittersuite~Bittersweet"
    ]
  },
  {
    id: "culture-thriller", group: "culture", topic: "Music", family: "music",
    prompt: "Name a song on Michael Jackson’s original Thriller album.",
    tiers: [
      "Thriller|Billie Jean~Billy Jean",
      "Beat It",
      "P.Y.T. (Pretty Young Thing)~PYT~Pretty Young Thing|Human Nature",
      "Wanna Be Startin’ Somethin’~Wanna Be Starting Something~Wanna Be Startin Something|The Girl Is Mine~Girl Is Mine",
      "Baby Be Mine|The Lady in My Life~Lady in My Life"
    ]
  },
  {
    id: "culture-grammy", group: "culture", topic: "Music", family: "music",
    prompt: "Name a Grammy Album of the Year winner from 2010 to 2025.",
    tiers: [
      "1989~Nineteen Eighty Nine|Midnights|Cowboy Carter",
      "Harry’s House|Folklore|21~Twenty One|25~Twenty Five",
      "Fearless|24K Magic~24 Karat Magic~24 Carat Magic~XXIVK Magic|When We All Fall Asleep, Where Do We Go?~When We All Fall Asleep~WWAFAWDWG",
      "Random Access Memories~RAM|Golden Hour|Babel",
      "The Suburbs~Suburbs|We Are|Morning Phase"
    ]
  },

  {
    id: "culture-pixar", starter: true, group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a Pixar feature film released before 2026.",
    tiers: [
      "Toy Story~Toy Story 1|Finding Nemo~Nemo|Cars~Cars 1|Inside Out~Inside Out 1|Up",
      "The Incredibles~Incredibles~The Incredibles 1|Monsters, Inc.~Monsters Incorporated|Ratatouille|WALL-E|Coco|Toy Story 2~Toy Story Two",
      "Toy Story 3~Toy Story Three|Toy Story 4~Toy Story Four|Inside Out 2~Inside Out Two|Finding Dory~Dory|Cars 2~Cars Two|Monsters University~Monsters U|Soul",
      "Incredibles 2~The Incredibles 2~Incredibles Two|Cars 3~Cars Three|Brave|A Bug’s Life~Bugs Life|Turning Red|Luca|Elemental",
      "The Good Dinosaur~Good Dinosaur|Onward|Lightyear|Elio"
    ]
  },
  {
    id: "culture-mcu", group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a Marvel Cinematic Universe movie released in 2008–2019.",
    tiers: [
      "Iron Man~Iron Man 1|Avengers: Endgame~Endgame~Avengers 4|Avengers: Infinity War~Infinity War~Avengers 3|The Avengers~Avengers~Avengers 1~Marvel’s The Avengers~Avengers Assemble",
      "Black Panther~Black Panther 1|Thor~Thor 1|Captain America: The First Avenger~Captain America~Captain America 1~The First Avenger~First Avenger|Spider-Man: Homecoming~Homecoming|Guardians of the Galaxy~Guardians of the Galaxy 1~GotG~GotG 1",
      "Iron Man 2~Iron Man II|Avengers: Age of Ultron~Age of Ultron~Avengers 2|Captain America: Civil War~Civil War~Captain America 3|Doctor Strange~Dr Strange~Doctor Strange 1|Thor: Ragnarok~Ragnarok~Thor 3|Ant-Man~Ant-Man 1",
      "Captain America: The Winter Soldier~The Winter Soldier~Winter Soldier~Captain America 2|Spider-Man: Far From Home~Far From Home~FFH|Captain Marvel|Iron Man 3~Iron Man III|Guardians of the Galaxy Vol. 2~Guardians of the Galaxy 2~Guardians of the Galaxy Volume 2~GotG 2~GotG Vol 2",
      "Thor: The Dark World~The Dark World~Thor 2~Dark World|The Incredible Hulk~Incredible Hulk~Hulk|Ant-Man and the Wasp~Ant-Man 2"
    ]
  },
  {
    id: "culture-nolan", group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a feature film directed by Christopher Nolan before 2024.",
    tiers: [
      "Interstellar|Oppenheimer",
      "Inception|The Dark Knight~Dark Knight~TDK",
      "Batman Begins|The Dark Knight Rises~Dark Knight Rises~TDKR|Dunkirk",
      "Memento|The Prestige~Prestige|Tenet",
      "Insomnia|Following"
    ]
  },
  {
    id: "culture-best-picture", group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a Best Picture Oscar winner released in 2000–2024.",
    tiers: [
      "Oppenheimer|Parasite|Everything Everywhere All at Once~EEAAO~Everything Everywhere",
      "Gladiator|Anora|The Lord of the Rings: The Return of the King~Return of the King~The Return of the King~Lord of the Rings Return of the King~LOTR Return of the King~LOTR The Return of the King~ROTK~LOTR 3|Moonlight|No Country for Old Men",
      "The Departed~Departed|Slumdog Millionaire|A Beautiful Mind~Beautiful Mind|The Shape of Water~Shape of Water|Green Book|Birdman~Birdman or the Unexpected Virtue of Ignorance",
      "Chicago|The King’s Speech~King’s Speech|Argo|12 Years a Slave~Twelve Years a Slave|CODA|Spotlight",
      "Crash|The Hurt Locker~Hurt Locker|The Artist~Artist|Million Dollar Baby|Nomadland"
    ]
  },
  {
    id: "culture-wizard-films", group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a Harry Potter or Fantastic Beasts movie.",
    tiers: [
      "Harry Potter and the Sorcerer’s Stone~Sorcerer's Stone~The Sorcerer's Stone~Harry Potter and the Philosopher's Stone~Philosopher's Stone~The Philosopher's Stone~Harry Potter 1~HP1~HP and the Sorcerers Stone~HP and the Philosophers Stone~Harry Potter Sorcerers Stone~Harry Potter Philosophers Stone|Harry Potter and the Chamber of Secrets~Chamber of Secrets~The Chamber of Secrets~Harry Potter 2~HP2~HP and the Chamber of Secrets~Harry Potter Chamber of Secrets",
      "Harry Potter and the Goblet of Fire~Goblet of Fire~The Goblet of Fire~Harry Potter 4~HP4~HP and the Goblet of Fire~Harry Potter Goblet of Fire|Harry Potter and the Prisoner of Azkaban~Prisoner of Azkaban~The Prisoner of Azkaban~Harry Potter 3~HP3~HP and the Prisoner of Azkaban~Harry Potter Prisoner of Azkaban",
      "Harry Potter and the Order of the Phoenix~Order of the Phoenix~The Order of the Phoenix~Harry Potter 5~HP5~HP and the Order of the Phoenix~Harry Potter Order of the Phoenix|Harry Potter and the Half-Blood Prince~Half-Blood Prince~The Half-Blood Prince~Harry Potter 6~HP6~HP and the Half Blood Prince~Harry Potter Half Blood Prince|Harry Potter and the Deathly Hallows: Part 2~Deathly Hallows Part 2~The Deathly Hallows Part 2~Deathly Hallows Part II~Deathly Hallows 2~Harry Potter 8~HP8~HP and the Deathly Hallows Part 2~Deathly Hallows Part Two~Harry Potter and the Deathly Hallows Part Two~Harry Potter Deathly Hallows Part 2",
      "Harry Potter and the Deathly Hallows: Part 1~Deathly Hallows Part 1~The Deathly Hallows Part 1~Deathly Hallows Part I~Deathly Hallows 1~Harry Potter 7~HP7~HP and the Deathly Hallows Part 1~Deathly Hallows Part One~Harry Potter and the Deathly Hallows Part One~Harry Potter Deathly Hallows Part 1~Deathly Hallows~The Deathly Hallows~Harry Potter and the Deathly Hallows|Fantastic Beasts and Where to Find Them~Where to Find Them~Fantastic Beasts 1~Fantastic Beasts",
      "Fantastic Beasts: The Crimes of Grindelwald~Crimes of Grindelwald~The Crimes of Grindelwald~Fantastic Beasts 2|Fantastic Beasts: The Secrets of Dumbledore~Secrets of Dumbledore~The Secrets of Dumbledore~Fantastic Beasts 3"
    ]
  },
  {
    id: "culture-star-films", group: "culture", topic: "Movies", family: "movies",
    prompt: "Name a Star Wars movie released in US theaters before 2020.",
    tiers: [
      "A New Hope~New Hope~Star Wars~Star Wars A New Hope~Star Wars Episode IV A New Hope~Star Wars 4~Episode 4~Episode IV~Episode IV A New Hope~Star Wars Episode 4~Star Wars Episode 4 A New Hope~Episode 4 A New Hope~Star Wars 4 A New Hope~Episode Four~Star Wars Episode Four~Star Wars Episode IV~ANH|The Empire Strikes Back~Empire Strikes Back~Star Wars The Empire Strikes Back~Star Wars Episode V The Empire Strikes Back~Star Wars 5~Episode 5~Episode V~Episode V The Empire Strikes Back~Star Wars Episode 5~Star Wars Episode 5 The Empire Strikes Back~Episode 5 The Empire Strikes Back~Star Wars 5 The Empire Strikes Back~Episode Five~Star Wars Episode Five~Star Wars Episode V~ESB",
      "Return of the Jedi~Star Wars Return of the Jedi~Star Wars Episode VI Return of the Jedi~Star Wars 6~Episode 6~Episode VI~Episode VI Return of the Jedi~Star Wars Episode 6~Star Wars Episode 6 Return of the Jedi~Episode 6 Return of the Jedi~Star Wars 6 Return of the Jedi~Episode Six~Star Wars Episode Six~Star Wars Episode VI~ROTJ|Revenge of the Sith~Star Wars Revenge of the Sith~Star Wars Episode III Revenge of the Sith~Star Wars 3~Episode 3~Episode III~Episode III Revenge of the Sith~Star Wars Episode 3~Star Wars Episode 3 Revenge of the Sith~Episode 3 Revenge of the Sith~Star Wars 3 Revenge of the Sith~Episode Three~Star Wars Episode Three~Star Wars Episode III~ROTS|The Phantom Menace~Phantom Menace~Star Wars The Phantom Menace~Star Wars Episode I The Phantom Menace~Star Wars 1~Episode 1~Episode I~Episode I The Phantom Menace~Star Wars Episode 1~Star Wars Episode 1 The Phantom Menace~Episode 1 The Phantom Menace~Star Wars 1 The Phantom Menace~Episode One~Star Wars Episode One~Star Wars Episode I~TPM",
      "The Force Awakens~Force Awakens~Star Wars The Force Awakens~Star Wars Episode VII The Force Awakens~Star Wars 7~Episode 7~Episode VII~Episode VII The Force Awakens~Star Wars Episode 7~Star Wars Episode 7 The Force Awakens~Episode 7 The Force Awakens~Star Wars 7 The Force Awakens~Episode Seven~Star Wars Episode Seven~Star Wars Episode VII~TFA|Attack of the Clones~Star Wars Attack of the Clones~Star Wars Episode II Attack of the Clones~Star Wars 2~Episode 2~Episode II~Episode II Attack of the Clones~Star Wars Episode 2~Star Wars Episode 2 Attack of the Clones~Episode 2 Attack of the Clones~Star Wars 2 Attack of the Clones~Episode Two~Star Wars Episode Two~Star Wars Episode II~AOTC|Rogue One: A Star Wars Story~Rogue One~Rogue 1~Star Wars Rogue One",
      "The Last Jedi~Last Jedi~Star Wars The Last Jedi~Star Wars Episode VIII The Last Jedi~Star Wars 8~Episode 8~Episode VIII~Episode VIII The Last Jedi~Star Wars Episode 8~Star Wars Episode 8 The Last Jedi~Episode 8 The Last Jedi~Star Wars 8 The Last Jedi~Episode Eight~Star Wars Episode Eight~Star Wars Episode VIII~TLJ|The Rise of Skywalker~Rise of Skywalker~Star Wars The Rise of Skywalker~Star Wars Episode IX The Rise of Skywalker~Star Wars 9~Episode 9~Episode IX~Episode IX The Rise of Skywalker~Star Wars Episode 9~Star Wars Episode 9 The Rise of Skywalker~Episode 9 The Rise of Skywalker~Star Wars 9 The Rise of Skywalker~Episode Nine~Star Wars Episode Nine~Star Wars Episode IX~TROS",
      "Solo: A Star Wars Story~Solo~Star Wars Solo|Star Wars: The Clone Wars~The Clone Wars~Clone Wars~The Clone Wars Movie~Star Wars The Clone Wars Movie"
    ]
  },
  {
    id: "culture-tv-comedy", group: "culture", topic: "TV", family: "emmys",
    prompt: "Name a show that won the Comedy Series Emmy in 2000–2025.",
    tiers: [
      "Friends|The Office~Office~The Office US~The Office USA|Modern Family",
      "The Bear~Bear|Ted Lasso|Schitt’s Creek",
      "Fleabag|30 Rock~Thirty Rock|The Studio~Studio|Arrested Development",
      "Veep|Hacks|Sex and the City~SATC",
      "The Marvelous Mrs. Maisel~Marvelous Mrs Maisel~Mrs Maisel~The Marvellous Mrs Maisel|Everybody Loves Raymond|Will & Grace"
    ]
  },
  {
    id: "culture-tv-drama", group: "culture", topic: "TV", family: "emmys",
    prompt: "Name a show that won the Drama Series Emmy in 2000–2025.",
    tiers: [
      "Game of Thrones~GoT|Breaking Bad",
      "Succession|The Sopranos~Sopranos|The Pitt~Pitt",
      "Lost|Shōgun|The Crown~Crown",
      "Mad Men|The Handmaid’s Tale~Handmaids Tale|The West Wing~West Wing",
      "Homeland|24~Twenty Four"
    ]
  },

  {
    id: "culture-nba", starter: true, group: "sports", topic: "Basketball", family: "basketball",
    prompt: "Name an NBA team from the 2024–25 season.",
    tiers: [
      "Los Angeles Lakers~Lakers~LA Lakers~LAL|Golden State Warriors~Warriors~Golden State~GS Warriors~GSW~Dubs|Boston Celtics~Celtics~Boston~BOS|Chicago Bulls~Bulls~Chicago~CHI",
      "Miami Heat~Heat~Miami~MIA|New York Knicks~Knicks~NY Knicks~New York~NYK|Dallas Mavericks~Mavericks~Mavs~Dallas~Dallas Mavs~DAL|Philadelphia 76ers~Sixers~76ers~Philadelphia~Philly~Philadelphia Sixers~Philly Sixers~Philly 76ers~Seventy Sixers~PHI|Denver Nuggets~Nuggets~Denver~DEN|Oklahoma City Thunder~Thunder~OKC~OKC Thunder~Oklahoma City",
      "Milwaukee Bucks~Bucks~Milwaukee~MIL|Cleveland Cavaliers~Cavaliers~Cleveland~Cavs~Cleveland Cavs~CLE|LA Clippers~Clippers~Los Angeles Clippers~LAC|Phoenix Suns~Suns~Phoenix~PHX|Brooklyn Nets~Nets~Brooklyn~BKN|Toronto Raptors~Raptors~Toronto~TOR|San Antonio Spurs~Spurs~San Antonio~SAS|Houston Rockets~Rockets~Houston~HOU",
      "Minnesota Timberwolves~Timberwolves~Minnesota~Wolves~T Wolves~Minnesota Wolves~MIN|Indiana Pacers~Pacers~Indiana~IND|Detroit Pistons~Pistons~Detroit~DET|Orlando Magic~Magic~Orlando~ORL|Memphis Grizzlies~Grizzlies~Grizz~Memphis~MEM|Atlanta Hawks~Hawks~Atlanta~ATL|Sacramento Kings~Kings~Sacramento~SAC",
      "Washington Wizards~Wizards~Washington~WAS~Wiz|Utah Jazz~Jazz~Utah~UTA|Portland Trail Blazers~Trail Blazers~Blazers~Portland~Portland Blazers~POR|Charlotte Hornets~Hornets~Charlotte~CHA|New Orleans Pelicans~Pelicans~New Orleans~Pels~NOLA Pelicans~NOP"
    ]
  },
  {
    id: "culture-nfl", starter: true, group: "sports", topic: "Football", family: "football",
    prompt: "Name an NFL team from the 2024 season.",
    tiers: [
      "Kansas City Chiefs~Chiefs~KC Chiefs~Kansas City~KC|Dallas Cowboys~Cowboys~Dallas~DAL|Philadelphia Eagles~Eagles~Philly Eagles~Philadelphia~Philly~PHI|New England Patriots~Patriots~New England~Pats~NE Patriots~NE Pats",
      "San Francisco 49ers~49ers~Niners~SF 49ers~SF Niners~Forty Niners~San Francisco~San Francisco Forty Niners|Buffalo Bills~Bills~Buffalo~BUF|Green Bay Packers~Packers~Green Bay~GB Packers|Pittsburgh Steelers~Steelers~Pittsburgh~PIT|Miami Dolphins~Dolphins~Miami~MIA|Baltimore Ravens~Ravens~Baltimore~BAL|Detroit Lions~Lions~Detroit~DET",
      "New York Giants~Giants~NY Giants~NYG|New York Jets~Jets~NY Jets~NYJ|Las Vegas Raiders~Raiders~Las Vegas~LV Raiders~Vegas Raiders|Chicago Bears~Bears~Chicago~CHI|Seattle Seahawks~Seahawks~Seattle~SEA|Cincinnati Bengals~Bengals~Cincinnati~CIN|Los Angeles Rams~Rams~LA Rams~LAR|Denver Broncos~Broncos~Denver~DEN",
      "Minnesota Vikings~Vikings~Minnesota~MIN|Tampa Bay Buccaneers~Buccaneers~Tampa Bay~Bucs~Tampa Bay Bucs~TB Bucs~Buccs|New Orleans Saints~Saints~New Orleans~NO Saints|Los Angeles Chargers~Chargers~LA Chargers~LAC|Atlanta Falcons~Falcons~Atlanta~ATL|Cleveland Browns~Browns~Cleveland~CLE|Washington Commanders~Commanders~Washington~WAS~Washington DC Commanders|Houston Texans~Texans~Houston~HOU",
      "Arizona Cardinals~Cardinals~Arizona~ARI|Jacksonville Jaguars~Jaguars~Jacksonville~Jags~Jacksonville Jags~JAX|Indianapolis Colts~Colts~Indianapolis~Indy Colts~Indy~IND|Carolina Panthers~Panthers~Carolina~CAR|Tennessee Titans~Titans~Tennessee~TEN"
    ]
  },
  {
    id: "culture-mlb", group: "sports", topic: "Baseball", family: "baseball",
    prompt: "Name a Major League Baseball team from the 2025 season.",
    tiers: [
      "New York Yankees~Yankees~NY Yankees~Yanks~NYY|Los Angeles Dodgers~Dodgers~LA Dodgers~LAD|Boston Red Sox~Red Sox~Boston~Red Socks~BOS|Chicago Cubs~Cubs~CHC",
      "New York Mets~Mets~NY Mets~NYM|Philadelphia Phillies~Phillies~Philadelphia~Philly~PHI|Atlanta Braves~Braves~Atlanta~ATL|Houston Astros~Astros~Houston~HOU|Toronto Blue Jays~Blue Jays~Jays~Toronto~TOR|San Francisco Giants~Giants~San Francisco~SF Giants~SFG",
      "San Diego Padres~Padres~San Diego~SD Padres|St. Louis Cardinals~Cardinals~St Louis~Saint Louis Cardinals~Cards~STL|Los Angeles Angels~Angels~LA Angels~Anaheim Angels~Los Angeles Angels of Anaheim~LA Angels of Anaheim~LAA|Chicago White Sox~White Sox~White Socks~CWS~CHW|Seattle Mariners~Mariners~Seattle~SEA|Texas Rangers~Rangers~Texas~TEX|Detroit Tigers~Tigers~Detroit~DET",
      "Baltimore Orioles~Orioles~Baltimore~Os~BAL|Cleveland Guardians~Guardians~Cleveland~CLE|Tampa Bay Rays~Rays~Tampa Bay~TB Rays|Arizona Diamondbacks~Diamondbacks~Arizona~D Backs~Arizona D Backs~ARI|Cincinnati Reds~Reds~Cincinnati~CIN|Milwaukee Brewers~Brewers~Milwaukee~MIL|Washington Nationals~Nationals~Washington~Nats~Washington Nats~WSH|Pittsburgh Pirates~Pirates~Pittsburgh~PIT",
      "Colorado Rockies~Rockies~Colorado~COL|Kansas City Royals~Royals~Kansas City~KC Royals|Minnesota Twins~Twins~Minnesota~MIN|Miami Marlins~Marlins~Miami~MIA|Athletics~A's~Sacramento Athletics~Sacramento A's~Oakland A's~Oakland Athletics~ATH"
    ]
  },
  {
    id: "culture-nhl", group: "sports", topic: "Hockey", family: "hockey",
    prompt: "Name an NHL team from the 2025–26 season.",
    tiers: [
      "Toronto Maple Leafs~Maple Leafs~Leafs~Toronto~TOR|Boston Bruins~Bruins~Boston~BOS|New York Rangers~Rangers~NY Rangers~NYR|Pittsburgh Penguins~Penguins~Pens~Pittsburgh~PIT",
      "Edmonton Oilers~Oilers~Edmonton~EDM|Florida Panthers~Panthers~Florida~FLA|Chicago Blackhawks~Blackhawks~Hawks~Chicago~CHI|Montréal Canadiens~Canadiens~Montreal~Habs~Montreal Canadians~Canadians~MTL|Detroit Red Wings~Red Wings~Wings~Detroit~DET|Vegas Golden Knights~Golden Knights~Vegas~Knights~Las Vegas Golden Knights~VGK",
      "Tampa Bay Lightning~Lightning~Tampa Bay~Bolts~TBL|Washington Capitals~Capitals~Washington~Caps~WSH|Vancouver Canucks~Canucks~Vancouver~VAN|Colorado Avalanche~Avalanche~Colorado~Avs~COL|Philadelphia Flyers~Flyers~Philadelphia~Philly~PHI|Los Angeles Kings~Kings~LA Kings~Los Angeles~LAK|Dallas Stars~Stars~Dallas~DAL|Seattle Kraken~Kraken~Seattle~SEA",
      "New Jersey Devils~Devils~NJ Devils~New Jersey~NJD|San Jose Sharks~Sharks~San Jose~SJ Sharks~SJS|New York Islanders~Islanders~NY Islanders~Isles~NYI|Carolina Hurricanes~Hurricanes~Carolina~Canes~CAR|St. Louis Blues~Blues~Saint Louis Blues~St Louis~STL|Calgary Flames~Flames~Calgary~CGY|Anaheim Ducks~Ducks~Anaheim~Mighty Ducks~ANA|Minnesota Wild~Wild~Minnesota~MIN",
      "Columbus Blue Jackets~Blue Jackets~Jackets~Columbus~CBJ|Utah Mammoth~Mammoth~Utah~UTA|Nashville Predators~Predators~Nashville~Preds~NSH|Ottawa Senators~Senators~Ottawa~Sens~OTT|Buffalo Sabres~Sabres~Buffalo~Sabers~BUF|Winnipeg Jets~Jets~Winnipeg~WPG"
    ]
  },
  {
    id: "culture-epl", group: "sports", topic: "Soccer", family: "soccer",
    prompt: "Name an English Premier League club from 2024–25.",
    tiers: [
      "Manchester United~Man United~Man U~Man Utd~Manchester Utd~MUFC~Manchester United FC~Red Devils|Manchester City~Man City~MCFC~Manchester City FC~City|Liverpool~Liverpool FC~LFC|Arsenal~Arsenal FC~Gunners",
      "Chelsea~Chelsea FC~CFC|Tottenham Hotspur~Tottenham~Spurs~Tottenham Hotspur FC~Tottenham Hotspurs~THFC|Newcastle United~Newcastle~Newcastle Utd~NUFC~Newcastle United FC",
      "Aston Villa~Villa~Aston Villa FC~AVFC|Everton~Everton FC|West Ham United~West Ham~West Ham Utd~WHUFC~West Ham United FC~Hammers|Leicester City~Leicester~LCFC~Leicester City FC",
      "Nottingham Forest~Nottingham~Forest~Nottm Forest~Nottingham Forest FC~NFFC|Brighton & Hove Albion~Brighton~Brighton and Hove Albion FC~BHAFC|Crystal Palace~Palace~Crystal Palace FC~CPFC|Wolverhampton Wanderers~Wolverhampton~Wolves~Wolverhampton Wanderers FC|Fulham~Fulham FC",
      "Brentford~Brentford FC|Southampton~Southampton FC|AFC Bournemouth~Bournemouth~Bournemouth FC|Ipswich Town~Ipswich~Ipswich Town FC~ITFC"
    ]
  },
  {
    id: "culture-fifa", group: "sports", topic: "Soccer", family: "soccer",
    prompt: "Name a country that won a men’s FIFA World Cup by 2022.",
    tiers: [
      "Brazil~Brasil~BRA|Argentina~ARG",
      "France~FRA|Germany~West Germany~Deutschland~GER~Federal Republic of Germany",
      "Spain~Espana~ESP|Italy~Italia~ITA",
      "England~ENG",
      "Uruguay~URU"
    ]
  },
  {
    id: "culture-nba-mvp", group: "sports", topic: "Basketball", family: "basketball",
    prompt: "Name an NBA regular-season MVP from 2000 to 2025.",
    tiers: [
      "LeBron James~LeBron~King James~LBJ|Stephen Curry~Steph Curry~Curry~Steph~Chef Curry|Kobe Bryant~Kobe~Bryant~Black Mamba",
      "Nikola Jokić~Jokic~Joker~The Joker|Giannis Antetokounmpo~Giannis~Antetokounmpo~Greek Freak~Giannis A|Shaquille O’Neal~Shaq~Shaq O'Neal~O'Neal~Shaquille|Kevin Durant~KD~Durant|Shai Gilgeous-Alexander~SGA~Shai~Gilgeous Alexander",
      "Allen Iverson~Iverson~AI~The Answer~Allen I|Derrick Rose~Rose~D Rose|Russell Westbrook~Westbrook~Russ~Brodie|James Harden~Harden~The Beard",
      "Joel Embiid~Embiid|Dirk Nowitzki~Dirk~Nowitzki|Tim Duncan~Duncan~Timmy D~Big Fundamental",
      "Kevin Garnett~Garnett~KG~The Big Ticket|Steve Nash~Nash"
    ]
  },
  {
    id: "culture-super-bowl", group: "sports", topic: "Football", family: "football",
    prompt: "Name a player who won Super Bowl MVP in 2000–2025.",
    tiers: [
      "Tom Brady~Brady~TB12~Tommy Brady|Patrick Mahomes~Pat Mahomes~Mahomes~Patrick Mahomes II~Patrick Mahomes 2",
      "Jalen Hurts~Hurts|Peyton Manning~Peyton~P Manning|Eli Manning~Eli~E Manning|Aaron Rodgers~Rodgers",
      "Drew Brees~Brees|Cooper Kupp~Kupp|Nick Foles~Foles|Ray Lewis~Lewis|Kurt Warner~Warner",
      "Julian Edelman~Edelman|Von Miller~Miller|Joe Flacco~Flacco|Hines Ward~Ward",
      "Dexter Jackson~Jackson|Santonio Holmes~Holmes|Malcolm Smith~Smith|Deion Branch~Branch"
    ]
  },
  {
    id: "culture-f1", group: "sports", topic: "Formula 1", family: "motorsport",
    prompt: "Name a Formula 1 drivers’ world champion from 1980 to 2025.",
    tiers: [
      "Lewis Hamilton~Hamilton~Lewis~Sir Lewis Hamilton|Max Verstappen~Verstappen~Max~Super Max|Michael Schumacher~Schumacher~Schumi",
      "Lando Norris~Norris~Lando|Ayrton Senna~Senna~Ayrton|Sebastian Vettel~Vettel~Seb|Fernando Alonso~Alonso~Fernando",
      "Alain Prost~Prost|Kimi Räikkönen~Kimi~Raikkonen~Iceman|Niki Lauda~Lauda|Nico Rosberg~Nico",
      "Jenson Button~Button~Jenson|Damon Hill~Hill|Nigel Mansell~Mansell|Mika Häkkinen~Mika~Hakkinen",
      "Keke Rosberg~Keke~Keijo Rosberg|Jacques Villeneuve~Villeneuve|Nelson Piquet~Piquet~Nelson Piquet Sr|Alan Jones~Jones"
    ]
  },
  {
    id: "culture-paris", starter: true, group: "sports", topic: "Olympics", family: "olympics",
    prompt: "Name a sport or discipline at the 2024 Paris Olympics.",
    tiers: [
      "Swimming~Swim~Aquatics|Athletics~Track and Field~Track~Running~Sprint~Sprinting~100m~100 meters~100m sprint~100m dash~200m~400m~800m~1500m~5k~10k~Marathon~Relay~Hurdles~Steeplechase~Race Walking~Pole Vault~High Jump~Long Jump~Triple Jump~Discus~Discus Throw~Hammer Throw~Javelin~Javelin Throw~Shot Put~Decathlon~Heptathlon|Gymnastics~Artistic Gymnastics~Floor Exercise~Balance Beam~Vault~Gymnastics Artistic|Basketball~Basketball 5x5~5x5 Basketball",
      "Soccer~Football~Association Football|Tennis|Volleyball~Indoor Volleyball|Diving~Synchronised Diving~Synchronized Diving|Boxing|Beach Volleyball|Cycling~Biking~Road Cycling~Cycling Road~Road Race~Bike Racing|Skateboarding~Skateboard",
      "Surfing~Surf|Golf|Archery|Table Tennis~Ping Pong|Fencing|Rowing~Sculling|Badminton|Water Polo|Wrestling~Freestyle Wrestling~Greco Roman Wrestling~Greco Roman|Weightlifting~Olympic Weightlifting|Breaking~Break Dancing~Breakdance|Artistic Swimming~Synchronized Swimming~Synchronised Swimming|Equestrian~Horse Riding~Horseback Riding~Jumping~Show Jumping~Dressage~Eventing~Equestrian Jumping~Equestrian Dressage~Equestrian Eventing",
      "Sailing~Windsurfing~Kitesurfing~Kiteboarding|Triathlon|Rugby Sevens~Rugby~Rugby 7s~Rugby 7|Judo|Taekwondo~TKD|Shooting~Sport Shooting~Skeet~Skeet Shooting~Trap Shooting|Field Hockey~Hockey|Handball~Team Handball|Sport Climbing~Rock Climbing~Climbing~Bouldering~Speed Climbing~Lead Climbing|Rhythmic Gymnastics~Gymnastics Rhythmic|BMX Racing~BMX~Cycling BMX Racing|3x3 Basketball~3x3~Basketball 3x3~3 on 3 Basketball~Three on Three Basketball",
      "Modern Pentathlon~Pentathlon|Canoe Slalom~Canoeing~Canoe~Kayak~Kayaking~Kayak Cross~Slalom Canoeing|Canoe Sprint~Sprint Canoeing~Kayak Sprint|Marathon Swimming~Open Water Swimming~Open Water Swim|Trampoline~Trampolining~Trampoline Gymnastics|BMX Freestyle~Freestyle BMX~Cycling BMX Freestyle|Mountain Biking~Mountain Bike~Mountain Bike Cycling~Cycling Mountain Bike|Track Cycling~Cycling Track~Velodrome Cycling"
    ]
  },

  {
    id: "culture-goty", group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name a Game of the Year winner at The Game Awards, 2014–2025.",
    tiers: [
      "Elden Ring|God of War~God of War 2018~God of War 4~GoW~GoW 2018|Clair Obscur: Expedition 33~Clair Obscur~Expedition 33~E33~COE33",
      "The Legend of Zelda: Breath of the Wild~Breath of the Wild~Zelda Breath of the Wild~BOTW~TLOZ BOTW~Zelda BOTW|Baldur’s Gate 3~BG3~Baldur's Gate III~Baldur's Gate Three|Astro Bot",
      "The Last of Us Part II~Last of Us 2~The Last of Us 2~The Last of Us II~The Last of Us Part 2~TLOU2~TLOU Part 2~TLOU II|The Witcher 3: Wild Hunt~The Witcher 3~The Witcher III~The Witcher III Wild Hunt~Wild Hunt~TW3",
      "Sekiro: Shadows Die Twice~Sekiro~Shadows Die Twice|Overwatch~Overwatch 1~OW",
      "Dragon Age: Inquisition~Dragon Age Inquisition 2014~DAI~Dragon Age 3|It Takes Two~It Takes 2"
    ]
  },
  {
    id: "culture-planks", group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name a type of plank in Minecraft Java 1.21.4.",
    tiers: [
      "Oak~Oak Plank~Oak Planks~Oak Wood~Oak Wood Planks~Oak Wooden Planks|Birch~Birch Plank~Birch Planks~Birch Wood~Birch Wood Planks",
      "Spruce~Spruce Plank~Spruce Planks~Spruce Wood~Spruce Wood Planks|Dark Oak~Dark Oak Plank~Dark Oak Planks~Dark Oak Wood~Dark Oak Wood Planks",
      "Jungle~Jungle Plank~Jungle Planks~Jungle Wood~Jungle Wood Planks|Acacia~Acacia Plank~Acacia Planks~Acacia Wood~Acacia Wood Planks|Cherry~Cherry Plank~Cherry Planks~Cherry Wood~Cherry Wood Planks~Cherry Blossom~Cherry Blossom Planks",
      "Bamboo~Bamboo Plank~Bamboo Planks~Bamboo Wood~Bamboo Wood Planks|Mangrove~Mangrove Plank~Mangrove Planks~Mangrove Wood~Mangrove Wood Planks|Pale Oak~Pale Oak Plank~Pale Oak Planks~Pale Oak Wood~Pale Oak Wood Planks",
      "Crimson~Crimson Plank~Crimson Planks~Crimson Wood~Crimson Wood Planks|Warped~Warped Plank~Warped Planks~Warped Wood~Warped Wood Planks"
    ]
  },
  {
    id: "culture-among-us", starter: true, group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name one of the 18 player colors in Among Us.",
    tiers: [
      "Red|Blue~Dark Blue|Green~Dark Green",
      "Black|White|Yellow|Pink~Hot Pink|Purple",
      "Orange|Brown|Cyan~Light Blue~Aqua|Lime~Light Green~Lime Green",
      "Maroon~Dark Red|Gray~Grey|Rose~Light Pink",
      "Tan~Beige|Coral~Salmon|Banana~Light Yellow"
    ]
  },
  {
    id: "culture-kart", group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name a race track in Mario Kart Wii, including retro tracks.",
    tiers: [
      "Rainbow Road~Wii Rainbow Road|Coconut Mall~Wii Coconut Mall|Mario Circuit~Wii Mario Circuit|Bowser’s Castle~Bowser Castle~Wii Bowsers Castle",
      "Luigi Circuit~Wii Luigi Circuit|Moo Moo Meadows~Wii Moo Moo Meadows|Mushroom Gorge~Wii Mushroom Gorge|DK Summit~Donkey Kong Summit~DK Snowboard Cross~Wii DK Summit~Wii DK Snowboard Cross|Maple Treeway~Wii Maple Treeway",
      "Toad’s Factory~Toad Factory~Wii Toads Factory|Koopa Cape~Wii Koopa Cape|Wario’s Gold Mine~Wario Gold Mine~Wii Warios Gold Mine|Grumble Volcano~Wii Grumble Volcano|Daisy Circuit~Wii Daisy Circuit|GCN DK Mountain~DK Mountain~Donkey Kong Mountain~GameCube DK Mountain|GCN Waluigi Stadium~Waluigi Stadium~GameCube Waluigi Stadium|GCN Peach Beach~Peach Beach~GameCube Peach Beach",
      "Dry Dry Ruins~Wii Dry Dry Ruins|Moonview Highway~Wii Moonview Highway|DS Peach Gardens~Peach Gardens|DS Delfino Square~Delfino Square|DS Yoshi Falls~Yoshi Falls|N64 Sherbet Land~Sherbet Land|N64 Mario Raceway~Mario Raceway|GBA Shy Guy Beach~Shy Guy Beach|SNES Ghost Valley 2~Ghost Valley 2~Ghost Valley",
      "N64 DK’s Jungle Parkway~DKs Jungle Parkway~DK Jungle Parkway~Donkey Kong's Jungle Parkway~N64 DK Jungle Parkway|DS Desert Hills~Desert Hills|SNES Mario Circuit 3~Mario Circuit 3|GBA Bowser Castle 3~Bowser Castle 3~Bowser's Castle 3~GBA Bowser's Castle 3|N64 Bowser’s Castle~N64 Bowser Castle~Bowser's Castle 64|GCN Mario Circuit~GameCube Mario Circuit~GC Mario Circuit"
    ]
  },
  {
    id: "culture-resort", group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name a sport in the original Wii Sports Resort.",
    tiers: [
      "Bowling~100 Pin Bowling~100 Pin Game~100 Pin|Basketball~3 Point Contest~Pickup Game|Golf",
      "Swordplay~Sword Fighting~Sword Fight~Duel~Speed Slice~Showdown|Table Tennis~Ping Pong|Archery",
      "Frisbee~Frisbee Golf~Frisbee Dog~Disc Golf|Cycling~Biking~Bike Riding~Bicycle Racing~Road Race",
      "Air Sports~Skydiving~Island Flyover~Flying~Plane Flying~Dogfight~Airplane|Wakeboarding~Wakeboard",
      "Canoeing~Canoe|Power Cruising~Jet Skiing~Jet Ski~Power Cruise"
    ]
  },
  {
    id: "culture-fortnite", group: "culture", topic: "Gaming", family: "gaming",
    prompt: "Name a location labeled on Fortnite OG’s Season 1 map (2024).",
    tiers: [
      "Pleasant Park~Pleasant|Loot Lake~Loot|Salty Springs~Salty",
      "Retail Row~Retail|Dusty Depot~Dusty|Tomato Town~Tomato",
      "Greasy Grove~Greasy|Fatal Fields~Fatal|Wailing Woods~Wailing",
      "Moisty Mire~Moisty|Anarchy Acres~Anarchy",
      "Lonely Lodge~Lonely|Flush Factory~Flush"
    ]
  },
);
