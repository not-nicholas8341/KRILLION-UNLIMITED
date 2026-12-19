'use strict'

// Expand the already selected roster. A larger list must never activate a retired clue.
;(() => {
  const {normalize}=Deepdrop
  const cards=new Map(DIVE_BANK.map(q=>[q.id,q]))
  const additions=new Map()
  function include(ids,...lists) {
    for(const id of ids.split(' ')) {
      if(!cards.has(id)) throw new Error('Unknown question '+id)
      if(!additions.has(id)) additions.set(id,[])
      for(const list of lists) additions.get(id).push(...list.split('|'))
    }
  }
  function combinations(left,right) {
    return left.split('|').flatMap(a=>right.split('|').map(b=>a+' '+b)).join('|')
  }
  function names(id) {
    return cards.get(id).tiers.join('|').split('|').filter(Boolean)
  }
  // Alias-only groups never introduce a new country, state or other closed-set member.
  function aliases(ids,list) {
    for(const id of ids.split(' ')) {
      const keys=new Set(names(id).flatMap(row=>row.split('~').map(normalize)))
      for(const row of list.split('|')) {
        if(row.split('~').some(name=>keys.has(normalize(name)))) include(id,row)
      }
    }
  }
  // US Census Bureau, sub-est2024.csv. Incorporated cities with at least 30,000 residents.
  include("easy-u-s-cities easy-city-break",
    "Abilene|Adelanto|Aiken|Akron|Alabaster|Alameda|Alamogordo|Albany|Albuquerque|Alexandria|Alhambra|Aliso Viejo|Allen|Allentown|Alpharetta",
    "Altamonte Springs|Altoona|Amarillo|American Fork|Ames|Amherst Town|Anaheim|Anderson|Andover|Ankeny|Ann Arbor|Anna|Annapolis|Antioch|Apache Junction",
    "Apopka|Apple Valley|Appleton|Arcadia|Arlington|Arvada|Asheville|Athens|Atlanta|Atlantic City|Attleboro|Atwater|Auburn|Aurora|Austin",
    "Aventura|Avondale|Azusa|Bakersfield|Baldwin Park|Ballwin|Baltimore|Bangor|Banning|Barnstable Town|Bartlesville|Bartlett|Baton Rouge|Battle Creek|Bay City",
    "Bayonne|Baytown|Beaumont|Beavercreek|Beaverton|Bedford|Bell|Bell Gardens|Bella Vista|Belleville|Bellevue|Bellflower|Bellingham|Beloit|Bend",
    "Benton|Bentonville|Berkeley|Berwyn|Bethlehem|Bettendorf|Beverly|Beverly Hills|Billings|Biloxi|Binghamton|Birmingham|Bismarck|Bixby|Blaine",
    "Bloomington|Blue Springs|Boca Raton|Boise City|Bonita Springs|Bossier City|Boston|Bothell|Boulder|Bountiful|Bowie|Bowling Green|Boynton Beach|Bozeman|Bradenton",
    "Braintree Town|Brea|Bremerton|Brentwood|Bridgeport|Brighton|Bristol|Brockton|Broken Arrow|Brookfield|Brookhaven|Brooklyn Center|Brooklyn Park|Broomfield|Brownsville",
    "Brunswick|Bryan|Buckeye|Buena Park|Buffalo|Bullhead City|Burbank|Burien|Burleson|Burlingame|Burlington|Burnsville|Caldwell|Calexico|Calumet City",
    "Camarillo|Cambridge|Camden|Campbell|Canton|Cape Coral|Cape Girardeau|Carlsbad|Carmel|Carrollton|Carson|Casa Grande|Casper|Casselberry|Cathedral City",
    "Cedar City|Cedar Falls|Cedar Hill|Cedar Park|Cedar Rapids|Celina|Centennial|Central|Ceres|Cerritos|Chamblee|Champaign|Chandler|Charleston|Charlotte",
    "Charlottesville|Chaska|Chattanooga|Chelsea|Chesapeake|Chester|Chesterfield|Cheyenne|Chicago|Chico|Chicopee|Chino|Chino Hills|Chula Vista|Cibolo",
    "Cincinnati|Citrus Heights|Claremont|Clarksville|Clearfield|Clearwater|Cleburne|Clermont|Cleveland|Cleveland Heights|Clifton|Clovis|Coachella|Coconut Creek|Coeur d'Alene",
    "College Park|College Station|Colorado Springs|Colton|Columbia|Columbus|Commerce City|Compton|Concord|Conroe|Converse|Conway|Cookeville|Coon Rapids|Cooper City",
    "Coppell|Copperas Cove|Coral Gables|Coral Springs|Corona|Corpus Christi|Corvallis|Costa Mesa|Cottage Grove|Cottonwood Heights|Council Bluffs|Covina|Covington|Cranston|Crestview",
    "Crown Point|Crystal Lake|Culver City|Cupertino|Cuyahoga Falls|Cypress|Dallas|Dalton|Daly City|Dana Point|Danbury|Dania Beach|Danville|Daphne|Davenport",
    "Davis|Dayton|Daytona Beach|DeKalb|DeLand|DeSoto|Dearborn|Dearborn Heights|Decatur|Deer Park|Deerfield Beach|Del Rio|Delano|Delaware|Delray Beach",
    "Deltona|Denton|Denver|Des Moines|Des Plaines|Desert Hot Springs|Detroit|Diamond Bar|Doral|Dothan|Douglasville|Dover|Downey|Draper|Dublin",
    "Dubuque|Duluth|Duncanville|Dunedin|Dunwoody|Durham|Eagan|Eagle|Eagle Mountain|East Lansing|East Orange|East Point|East Providence|Easton|Eastpointe",
    "Eastvale|Eau Claire|Eden Prairie|Edina|Edinburg|Edmond|Edmonds|El Cajon|El Centro|El Mirage|El Monte|El Paso|El Paso de Robles~Paso Robles|Elgin|Elizabeth",
    "Elizabethtown|Elk Grove|Elkhart|Elmhurst|Elyria|Encinitas|Englewood|Enid|Enterprise|Erie|Escondido|Euclid|Eugene|Euless|Evanston",
    "Evansville|Everett|Fairbanks|Fairborn|Fairfield|Fall River|Fargo|Farmers Branch|Farmington|Farmington Hills|Fayetteville|Federal Way|Findlay|Fishers|Fitchburg",
    "Flagstaff|Flint|Florence|Florissant|Folsom|Fond du Lac|Fontana|Forney|Fort Collins|Fort Lauderdale|Fort Myers|Fort Pierce|Fort Smith|Fort Wayne|Fort Worth",
    "Foster City|Fountain Valley|Framingham|Franklin|Franklin Town|Frederick|Fremont|Fresno|Fridley|Friendswood|Frisco|Fullerton|Fulshear|Gadsden|Gahanna",
    "Gainesville|Gaithersburg|Gallatin|Galveston|Garden Grove|Gardena|Garfield|Garland|Gary|Gastonia|Georgetown|Germantown|Gillette|Gilroy|Glendale",
    "Glendora|Gloucester|Goldsboro|Goleta|Goodyear|Goose Creek|Goshen|Grand Forks|Grand Island|Grand Junction|Grand Prairie|Grand Rapids|Grants Pass|Grapevine|Great Falls",
    "Greeley|Green Bay|Greenacres|Greenfield|Greensboro|Greenville|Greenwood|Greer|Gresham|Grove City|Gulfport|Hackensack|Hagerstown|Haines City|Hallandale Beach",
    "Haltom City|Hamilton|Hammond|Hampton|Hanford|Harker Heights|Harlingen|Harrisburg|Harrisonburg|Hartford|Hattiesburg|Haverhill|Hawthorne|Hayward|Hazleton",
    "Helena|Hemet|Henderson|Hendersonville|Herriman|Hesperia|Hialeah|Hickory|High Point|Highland|Highland Park|Hilliard|Hillsboro|Hinesville|Hobbs",
    "Hoboken|Holladay|Holland|Hollister|Hollywood|Holyoke|Homestead|Hoover|Hopkinsville|Hot Springs|Houma|Houston|Huber Heights|Huntington|Huntington Beach",
    "Huntington Park|Huntsville|Hurst|Hutchinson|Hutto|Idaho Falls|Independence|Indio|Inglewood|Inver Grove Heights|Iowa City|Irvine|Irving|Issaquah|Ithaca",
    "Jackson|Jacksonville|Janesville|Jefferson City|Jeffersonville|Jersey City|Johns Creek|Johnson City|Joliet|Jonesboro|Joplin|Jurupa Valley|Kalamazoo|Kalispell|Kannapolis",
    "Kansas City|Kaysville|Kearney|Keizer|Keller|Kenner|Kennesaw|Kennewick|Kenosha|Kent|Kentwood|Kettering|Killeen|Kingman|Kingsport",
    "Kirkland|Kissimmee|Knoxville|Kokomo|Kyle|La Crosse|La Habra|La Mesa|La Mirada|La Porte|La Puente|La Quinta|La Vergne|La Verne|LaGrange",
    "Lacey|Lafayette|Laguna Hills|Laguna Niguel|Lake Charles|Lake Elsinore|Lake Forest|Lake Havasu City|Lake Oswego|Lake Stevens|Lake Worth Beach|Lakeland|Lakeville|Lakewood|Lancaster",
    "Lansing|Laramie|Laredo|Largo|Las Cruces|Las Vegas|Lathrop|Lauderdale Lakes|Lauderhill|Laurel|Lawndale|Lawrence|Lawrenceville|Lawton|Layton",
    "League City|Leander|Leavenworth|Leawood|Lebanon|Lee's Summit|Leesburg|Lehi|Lenexa|Leominster|Lewiston|Lewisville|Liberty|Lima|Lincoln",
    "Lincoln Park|Linden|Little Elm|Little Rock|Littleton|Livermore|Livonia|Lodi|Logan|Lompoc|Long Beach|Long Branch|Longmont|Longview|Lorain",
    "Los Altos|Los Angeles|Los Banos|Loveland|Lowell|Lubbock|Lufkin|Lynchburg|Lynn|Lynnwood|Lynwood|Mableton|Madera|Madison|Malden",
    "Manassas|Manchester|Manhattan|Manhattan Beach|Manitowoc|Mankato|Mansfield|Manteca|Maple Grove|Maplewood|Margate|Maricopa|Marietta|Marion|Marlborough",
    "Martinez|Marysville|Maryville|Mason|Massillon|McAllen|McDonough|McKinney|McMinnville|Medford|Melbourne|Memphis|Menifee|Menlo Park|Mentor",
    "Merced|Meriden|Meridian|Mesa|Mesquite|Methuen|Miami|Miami Beach|Miami Gardens|Michigan City|Middletown|Midland|Midlothian|Midvale|Midwest City",
    "Millcreek|Milpitas|Milton|Milwaukee|Minneapolis|Minnetonka|Minot|Miramar|Mishawaka|Mission|Mission Viejo|Missoula|Missouri City|Mobile|Modesto",
    "Moline|Monroe|Monrovia|Montclair|Montebello|Monterey Park|Montgomery|Moore|Moorhead|Moorpark|Moreno Valley|Morgan Hill|Morgantown|Morristown|Mount Juliet",
    "Mount Vernon|Mountain View|Muncie|Murfreesboro|Murray|Murrieta|Muskegon|Muskogee|Myrtle Beach|Nacogdoches|Nampa|Napa|Naperville|Nashua|National City",
    "New Albany|New Bedford|New Berlin|New Bern|New Braunfels|New Britain|New Brunswick|New Haven|New Orleans|New Rochelle|New Smyrna Beach|New York|Newark|Newnan|Newport Beach",
    "Newport News|Newton|Niagara Falls|Nicholasville|Noblesville|Norfolk|Norman|North Attleborough Town|North Charleston|North Chicago|North Las Vegas|North Lauderdale|North Little Rock|North Miami|North Miami Beach",
    "North Olmsted|North Port|North Richland Hills|North Ridgeville|North Royalton|Northampton|Northglenn|Northport|Norwalk|Norwich|Novato|Novi|O'Fallon|Oak Creek|Oak Ridge",
    "Oakdale|Oakland|Oakland Park|Oakley|Ocala|Oceanside|Ocoee|Odessa|Ogden|Oklahoma City|Olathe|Olive Branch|Olympia|Omaha|Ontario",
    "Opelika|Orange|Oregon City|Orem|Orlando|Ormond Beach|Oshkosh|Overland Park|Oviedo|Owasso|Owensboro|Oxnard|Pacifica|Palm Bay|Palm Beach Gardens",
    "Palm Coast|Palm Desert|Palm Springs|Palmdale|Palo Alto|Panama City|Paragould|Paramount|Park Ridge|Parkland|Parma|Pasadena|Pasco|Passaic|Paterson",
    "Pawtucket|Peabody|Peachtree City|Peachtree Corners|Pearland|Pekin|Pembroke Pines|Pensacola|Peoria|Perris|Perth Amboy|Petaluma|Petersburg|Pflugerville|Pharr",
    "Phenix City|Philadelphia|Phoenix|Pico Rivera|Pine Bluff|Pinellas Park|Pittsburg|Pittsburgh|Pittsfield|Placentia|Plainfield|Plano|Plant City|Plantation|Pleasant Grove",
    "Pleasant Hill|Pleasanton|Plymouth|Pocatello|Pomona|Pompano Beach|Pontiac|Pooler|Port Arthur|Port Orange|Port St. Lucie|Portage|Porterville|Portland|Portsmouth",
    "Post Falls|Poughkeepsie|Poway|Prattville|Prescott|Princeton|Providence|Provo|Pueblo|Pullman|Puyallup|Quincy|Racine|Rahway|Raleigh",
    "Rancho Cordova|Rancho Cucamonga|Rancho Palos Verdes|Rancho Santa Margarita|Randolph Town|Rapid City|Reading|Redding|Redlands|Redmond|Redondo Beach|Redwood City|Reno|Renton|Revere",
    "Rexburg|Reynoldsburg|Rialto|Richardson|Richfield|Richland|Richmond|Rio Rancho|Riverside|Riverton|Riviera Beach|Roanoke|Rochester|Rochester Hills|Rock Hill",
    "Rock Island|Rockford|Rockledge|Rocklin|Rockville|Rockwall|Rocky Mount|Rogers|Rohnert Park|Rome|Rosemead|Rosemount|Rosenberg|Roseville|Roswell",
    "Round Rock|Rowlett|Roy|Royal Oak|Sachse|Sacramento|Saginaw|Salem|Salina|Salinas|Salisbury|Salt Lake City|Sammamish|San Angelo|San Antonio",
    "San Bernardino|San Bruno|San Buenaventura~Ventura|San Clemente|San Diego|San Dimas|San Francisco|San Gabriel|San Jacinto|San Jose|San Juan|San Juan Capistrano|San Leandro|San Luis|San Luis Obispo",
    "San Marcos|San Mateo|San Pablo|San Rafael|San Ramon|Sandy|Sandy Springs|Sanford|Santa Ana|Santa Barbara|Santa Clara|Santa Clarita|Santa Cruz|Santa Fe|Santa Maria",
    "Santa Monica|Santa Paula|Santa Rosa|Santee|Sarasota|Saratoga|Saratoga Springs|Savage|Savannah|Schenectady|Schertz|Scottsdale|Scranton|SeaTac|Seaside",
    "Seattle|Seguin|Shakopee|Shawnee|Sheboygan|Shelton|Sherman|Sherwood|Shoreline|Shreveport|Sierra Vista|Simi Valley|Sioux City|Sioux Falls|Smyrna",
    "Socorro|Somerville|South Bend|South Fulton|South Gate|South Jordan|South San Francisco|Southaven|Southfield|Southlake|Spanish Fork|Sparks|Spartanburg|Spokane|Spokane Valley",
    "Spring Hill|Springdale|Springfield|Springville|St. Charles|St. Clair Shores|St. Cloud|St. George|St. Joseph|St. Louis|St. Louis Park|St. Paul|St. Peters|St. Petersburg|Stamford",
    "Stanton|Statesboro|Statesville|Sterling Heights|Stillwater|Stockbridge|Stockton|Stonecrest|Stow|Strongsville|Suffolk|Sugar Land|Sumter|Sun Prairie|Sunnyvale",
    "Sunrise|Surprise|Syracuse|Tacoma|Tallahassee|Tamarac|Tampa|Taunton|Taylor|Taylorsville|Temecula|Tempe|Temple|Temple City|Terre Haute",
    "Texarkana|Texas City|The Colony|Thornton|Thousand Oaks|Tigard|Titusville|Toledo|Tooele|Topeka|Torrance|Torrington|Tracy|Trenton|Troy",
    "Tucker|Tucson|Tulare|Tulsa|Tupelo|Turlock|Tuscaloosa|Tustin|Twin Falls|Tyler|Union City|University City|University Place|Upland|Upper Arlington",
    "Urbana|Urbandale|Utica|Vacaville|Valdosta|Vallejo|Valparaiso|Vancouver|Vestavia Hills|Victoria|Victorville|Vineland|Virginia Beach|Visalia|Vista",
    "Waco|Walla Walla|Walnut Creek|Waltham|Warner Robins|Warren|Warwick|Washington|Waterbury|Waterloo|Watertown|Watsonville|Waukee|Waukegan|Waukesha",
    "Wausau|Wauwatosa|Waxahachie|Weatherford|Wenatchee|Wentzville|Weslaco|West Allis|West Bend|West Covina|West Des Moines|West Fargo|West Haven|West Hollywood|West Jordan",
    "West Lafayette|West Melbourne|West Palm Beach|West Sacramento|West Valley City|Westerville|Westfield|Westlake|Westland|Westminster|Weston|Weymouth Town|Wheat Ridge|Wheaton|White Plains",
    "Whittier|Wichita|Wichita Falls|Wildomar|Wildwood|Wilkes-Barre|Wilmington|Wilson|Winston-Salem|Winter Garden|Winter Haven|Winter Park|Winter Springs|Woburn|Woodburn",
    "Woodbury|Woodland|Woodstock|Woonsocket|Worcester|Wylie|Wyoming|Yakima|Yonkers|Yorba Linda|York|Youngstown|Yuba City|Yucaipa|Yuma")
  include('easy-u-s-cities easy-city-break',['Paso Robles|Ventura|Moab|Aspen|Telluride|Cody|Sedona|Key West|Monterey|Carmel by the Sea|Beverly Hills|Park City',
    'Bar Harbor|Santa Fe|St Augustine|Juneau|Orem|Riverton|Lehi|Brigham City|Ogden|Cedar City|Heber City|Spanish Fork',
    'Hurricane|North Salt Lake|Alpine|Bountiful|Vernal|Tooele|Cottonwood Heights|American Fork|Eagle Mountain|Santa Clara',
    'Holladay|Midvale|Herriman|Draper'].join('|'))
  include('easy-city-break',['Barcelona|Seville~Sevilla|Granada|Malaga|Bilbao|Valencia|Palma|Porto|Faro|Cork|Galway|Limerick|Belfast|Bruges|Antwerp',
    'Rotterdam|Utrecht|The Hague|Cologne~Koln|Stuttgart|Dresden|Leipzig|Dusseldorf|Nuremberg|Munich~Munchen|Krakow|Wroclaw',
    'Gdansk|Salzburg|Innsbruck|Geneva|Lausanne|Lucerne|Bern|Interlaken|Basel|Florence~Firenze|Verona|Turin|Pisa|Bologna',
    'Milan~Milano|Naples~Napoli|Venice~Venezia|Palermo|Genoa|Sorrento|Cannes|Marseille|Strasbourg|Toulouse|Bordeaux|Lille',
    'Monaco|Split|Dubrovnik|Thessaloniki|Heraklion|Tallinn|Sofia|Riga|Tbilisi|Baku|Yerevan|Istanbul|Ankara|Antalya|Izmir',
    'Bodrum|Riyadh|Mecca|Jeddah|Muscat|Amman|Beirut|Damascus|Baghdad|Tehran|Kuwait City|Doha|Dubai|Abu Dhabi|Lahore|Karachi',
    'Islamabad|Kabul|Kathmandu|Colombo|Male|Chennai|Hyderabad|Jaipur|New Delhi|Varanasi|Surat|Agra|Pune|Amritsar|Kochi',
    'Kolkata|Dhaka|Mandalay|Yangon|Da Nang|Chiang Mai|Phnom Penh|Siem Reap|Hanoi|Ho Chi Minh City~Saigon|Hua Hin|Busan',
    'Incheon|Taipei|Kaohsiung|Guangzhou|Shenzhen|Hangzhou|Chengdu|Macau~Macao|Xi’an|Nanjing|Wuhan|Chongqing|Hiroshima',
    'Sapporo|Fukuoka|Kobe|Nara|Nagasaki|Yokohama|Nagoya|Manila|Cebu City|Denpasar|Johor Bahru|Cairns|Canberra|Brisbane|Perth',
    'Adelaide|Darwin|Hobart|Gold Coast|Queenstown|Christchurch|Rotorua|Dunedin|Suva|Apia|Papeete|Port Moresby|La Paz|Sucre',
    'Santiago|Quito|Guayaquil|Cusco~Cuzco|Cartagena|Medellin|Cali|Caracas|Asuncion|Brasilia|Recife|Salvador|Curitiba|Manaus',
    'Montevideo|Havana|Panama City|Nassau|San Juan|Punta Cana|Montego Bay|Kingston|Santo Domingo|Oranjestad|Bridgetown',
    'Guatemala City|Managua|San Salvador|Belize City|Tijuana|Cabo San Lucas|Tulum|Guadalajara|Monterrey|Puerto Vallarta',
    'Oaxaca|Playa del Carmen|Cancun|Rabat|Tangier|Casablanca|Fez|Marrakesh~Marrakech|Giza|Luxor|Tunis|Algiers|Kampala|Accra',
    'Nairobi|Lagos|Abuja|Mombasa|Dakar|Addis Ababa|Kigali|Durban|Pretoria|Johannesburg|Windhoek|Harare|Zanzibar City',
    'Dar es Salaam'].join('|'))
  include('easy-canada easy-city-break',['Belleville|Brantford|Brockville|Cornwall|Greater Sudbury|Sault Ste Marie|Sarnia|North Bay|Peterborough|Orillia|Welland',
    'Windsor|St Thomas|Thunder Bay|Timmins|Oshawa|Niagara Falls|St Catharines|Stratford|Barrie|Vaughan|Brampton|Mississauga',
    'Kelowna|West Kelowna|Penticton|Vernon|Prince George|Nanaimo|Chilliwack|Langley|New Westminster|North Vancouver',
    'Coquitlam|Port Coquitlam|Port Moody|Burnaby|White Rock|Maple Ridge|Revelstoke|Campbell River|Prince Rupert|Airdrie',
    'Medicine Hat|Red Deer|Leduc|St Albert|Spruce Grove|Grande Prairie|Brooks|Fort Saskatchewan|Prince Albert|Moose Jaw',
    'Swift Current|Thompson|Brandon|Winnipeg|Saguenay|Lévis|Granby|Drummondville|Longueuil|Brossard|Sherbrooke|Rimouski',
    'Gatineau|Terrebonne|Dieppe|Bathurst|Corner Brook|Mount Pearl|Summerside|Fredericton|Whitehorse|Iqaluit|Yellowknife'].join('|'))
  include('easy-great-britain easy-city-break',['Bangor|St Asaph|St Davids|Newport|Wrexham|Dunfermline|Stirling|Perth|Inverness|Dundee|Aberdeen',
    'Brighton and Hove~Brighton|Kingston upon Hull~Hull|Newcastle upon Tyne~Newcastle|Stoke on Trent~Stoke',
    'Southend on Sea~Southend|St Albans~Saint Albans|Westminster|Milton Keynes|Colchester|Doncaster|York|Manchester',
    'Birmingham|Edinburgh|Glasgow|London|Oxford|Cambridge|Leeds|Swansea|Chester|Sheffield|Liverpool|Bristol|Cardiff'].join('|'))
  include('easy-pacific','Taiwan|Brunei|Palau|Micronesia~Federated States of Micronesia|Marshall Islands|Nauru|Timor Leste~East Timor|France|United Kingdom~UK')
  include('easy-europe','Kazakhstan|Georgia|Azerbaijan')
  include('easy-asia','Egypt')
  include('easy-european-capitals','Edinburgh|Cardiff|Belfast|Tbilisi|Baku')
  aliases('easy-european-capitals easy-city-break',['Rome~Roma|Vienna~Wien|Lisbon~Lisboa|Athens~Athina|Moscow~Moskva|Brussels~Bruxelles~Brussel|Prague~Praha|Warsaw~Warszawa',
    'Copenhagen~Kobenhavn|Kyiv~Kiev|Pristina~Prishtina|Luxembourg City~Luxembourg|Bern~Berne|Belgrade~Beograd',
    'Bucharest~Bucuresti|Bratislava~Pressburg|Reykjavik~Reykjavík'].join('|'))
  aliases('world-un world-africa world-eu-members easy-europe easy-asia easy-pacific easy-island-countries easy-passport',['United States~USA~US~America~United States of America|United Kingdom~UK~Great Britain~Britain|Russia~Russian Federation',
    'South Korea~Republic of Korea~ROK|North Korea~DPRK|South Africa~RSA~Republic of South Africa|New Zealand~NZ~Aotearoa',
    'Australia~Aus|Papua New Guinea~PNG|United Arab Emirates~UAE|Czechia~Czech Republic|Turkey~Türkiye',
    'Netherlands~Holland~The Netherlands~Nederland|Germany~Deutschland|Italy~Italia|Spain~España|Greece~Hellas',
    'Austria~Österreich|Switzerland~Schweiz~Suisse|Japan~Nippon~Nihon|China~PRC|India~Bharat|Myanmar~Burma|Brazil~Brasil',
    'Ireland~Republic of Ireland~Eire|Timor Leste~East Timor|Cabo Verde~Cape Verde',
    'Bosnia and Herzegovina~Bosnia~Bosnia Herzegovina|Vatican City~Vatican|North Macedonia~Macedonia',
    'Micronesia~Federated States of Micronesia~FSM|Dominican Republic~DR|Eswatini~Swaziland',
    'Tanzania~United Republic of Tanzania|Ivory Coast~Côte d’Ivoire',
    'Democratic Republic of the Congo~DR Congo~DRC~Congo Kinshasa|Republic of the Congo~Congo Brazzaville',
    'Central African Republic~CAR|Gambia~The Gambia|Egypt~Arab Republic of Egypt|Finland~Suomi|Croatia~Hrvatska',
    'Sweden~Sverige|Poland~Polska|Denmark~Danmark|Norway~Norge|Hungary~Magyarország|Malta~Republic of Malta',
    'Jamaica~Jamaica WI|Madagascar~Republic of Madagascar|Iceland~Ísland~Republic of Iceland'].join('|'))
  aliases('world-us-states',['Pennsylvania~Penn|Massachusetts~Mass|Connecticut~Conn|California~Cal|Indiana~Ind|Tennessee~Tenn|Michigan~Mich',
    'Oregon~Ore|Washington~Wash~Washington State|Nevada~Nev|Alabama~Ala|Arizona~Ariz|Arkansas~Ark|Colorado~Colo|Florida~Fla',
    'Illinois~Ill|Kansas~Kans|Minnesota~Minn|Mississippi~Miss|Montana~Mont|Nebraska~Nebr|North Dakota~N Dak',
    'South Dakota~S Dak|Oklahoma~Okla|South Carolina~S Carolina|North Carolina~N Carolina|Wisconsin~Wis|Wyoming~Wyo'].join('|'))
  aliases('world-us-capitals',['Salt Lake City~SLC|Oklahoma City~OKC|Atlanta~ATL|Indianapolis~Indy|Sacramento~Sac Town|Saint Paul~St Paul',
    'Nashville~Music City|Honolulu~HNL|Phoenix~PHX|Denver~Mile High City|Boston~Beantown|Columbus~Cbus|Little Rock~LR',
    'Austin~ATX|Richmond~RVA|Carson City~Carson|Raleigh~City of Oaks|Frankfort~Frankfort Kentucky'].join('|'))
  aliases('culture-pixar',['Monsters Inc~Monster Inc|Monsters University~MU|Cars~Cars One|Inside Out~Inside Out One|Toy Story~Toy Story One',
    'Incredibles 2~The Incredibles Two|The Incredibles~Incredibles 1|A Bugs Life~A Bug Life'].join('|'))
  include('easy-islands',['Great Britain~Britain|Ireland|Isle of Mull|Islay|Lewis and Harris|Isle of Arran|Isle of Bute|Lundy|Sark|Alderney',
    'Barbuda|Antigua|Saint Martin~Sint Maarten|Saint Barthelemy~St Barts|Martinique|Dominica|Grenada|Saint Vincent',
    'Saint Kitts|Nevis|Saint Thomas|Saint John|Saint Croix|Tortola|Grand Cayman|Cozumel|Roatan|Galveston Island',
    'South Padre Island|Fire Island|Block Island|Mackinac Island|Hilton Head Island|Amelia Island|Key Largo|Ellis Island',
    'Liberty Island|Angel Island|Prince Edward Island~PEI|Cape Breton Island|Ellesmere Island|Victoria Island|Molokai|Lanai',
    'Niihau|Tahiti|Bora Bora|Moorea|Viti Levu|Vanua Levu|Upolu|Savaii|Efate|Guadalcanal|Stewart Island|Lord Howe Island',
    'Christmas Island|Singapore|Phuket|Koh Samui|Penang|Langkawi|Sulawesi|Timor|Bintan|Batam|Bohol|Negros|Leyte|Samar|Hainan',
    'Tsushima|Mahe|Praslin|Djerba|São Tomé|Principe|Bioko|Elba|Capri|Ischia|Minorca~Menorca|Formentera|Fuerteventura',
    'La Palma|Gotland|Zealand|Funen|Bornholm|Spitsbergen|Naxos|Paros|Zakynthos|Lesbos|Kefalonia|Chios|Hvar|Brač|Chiloé'].join('|'))
  include('easy-rivers',['Platte|North Platte|South Platte|Rio Negro|San Juan|Green|Salt|Gunnison|Yampa|Provo|Bear|Weber|Truckee|Los Angeles',
    'San Joaquin|Feather|Kern|Russian|Klamath|Rogue|Deschutes|Yakima|Boise|Salmon|Yellowstone|Bighorn|Kansas|Illinois',
    'Chicago|Wisconsin|Iowa|Minnesota|Des Moines|Detroit|Niagara|Wabash|Kentucky|Cumberland|Alabama|Mobile|Pearl|Atchafalaya',
    'Savannah|Chattahoochee|Rappahannock|Shenandoah|Schuylkill|Harlem|Housatonic|Kennebec|Saint John|Rideau|Bow|Peace',
    'North Saskatchewan|South Saskatchewan|Red Deer|Nelson|Churchill|Kootenay|Paraguay|Madeira|Tapajos|Xingu|São Francisco',
    'Tocantins|Cauca|Napo|Ucayali|Marañón|Marne|Garonne|Dordogne|Saone|Durance|Ruhr|Weser|Spree|Isar|Inn|Neckar|Drava|Sava',
    'Dniester|Ural|Neva|Daugava|Guadalquivir|Arno|Adige|Rubicon|Ouse|Tees|Wear|Dee|Spey|Forth|Wye|Godavari|Krishna|Yamuna',
    'Narmada|Kaveri|Sutlej|Chenab|Jhelum|Ravi|Beas|Chao Phraya|Han|Yalu|Huangpu|Yarra|Brisbane|Swan|Clutha|Waitaki|Benue',
    'Gambia|Volta|Vaal'].join('|').split('|').map(n=>n+'~'+n+' River~River '+n).join('|'))
  include('easy-world-landmarks easy-photography',['Old Faithful|Grand Teton|Zion National Park|Bryce Canyon|Antelope Canyon|Monument Valley|Horseshoe Bend|Mount Rainier',
    'Denali|Alcatraz|Willis Tower~Sears Tower|Gateway Arch|Freedom Tower|US Capitol~Capitol Building|Independence Hall',
    'Las Vegas Strip|Bellagio Fountains|Universal Studios|Big Sur|Teotihuacan|Iguazu Falls|Angel Falls|Galapagos Islands',
    'Amazon Rainforest|Sugarloaf Mountain|Easter Island|Moai|Banff National Park|Lake Louise|Petronas Towers',
    'Marina Bay Sands|Merlion|Red Fort|Gateway of India|Golden Temple|Terracotta Army|Tokyo Skytree|Shibuya Crossing',
    'Himeji Castle|Ha Long Bay|Grand Palace|Borobudur|Burj Al Arab|Palm Jumeirah|Western Wall|Dome of the Rock|Serengeti',
    'Sahara Desert|Valley of the Kings|Abu Simbel|Grand Bazaar|Mount Etna|Piazza San Marco|Rialto Bridge|Grand Canal',
    'Milan Cathedral|Florence Cathedral|Roman Forum|Spanish Steps|Windsor Castle|British Museum|The Shard|Mona Lisa',
    'Champs Elysees|Sacré Coeur|Mont Saint Michel|Reichstag|Cologne Cathedral|Anne Frank House|Rijksmuseum|Charles Bridge',
    'Prague Castle|Park Guell|Casa Batllo|St Basils Cathedral|Matterhorn|Mont Blanc|Swiss Alps|Giants Causeway|Bondi Beach',
    'Milford Sound|Hobbiton'].join('|'))

  const berries=['Blackcurrant|Redcurrant|White currant|Huckleberry|Gooseberry|Mulberry|Boysenberry|Cloudberry|Loganberry|Marionberry',
    'Golden berry|Honeyberry|Lingonberry|Black raspberry|Wild strawberry|Blood orange|Clementine|Tangerine|Satsuma|Pomelo',
    'Persimmon|Jackfruit|Breadfruit|Cherimoya|Rambutan|Mangosteen|Lychee|Pluot|Aprium|Pomegranate seeds|Red grapes',
    'Green grapes|Cotton candy grapes|Honeycrisp apple|Granny Smith apple|Gala apple|Fuji apple|Pink Lady apple|Asian pear',
    'Prickly pear|Yellow watermelon|Sugar apple|White peach|Nectarine|Pineberry|Star apple|Sugar plum|Mango slices',
    'Dried pineapple|Dried cranberries|Dried cherries|Dried apricots|Apple slices|Apple chips|Banana chips|Frozen grapes',
    'Coconut chunks|Medjool dates|Dragon fruit~pitaya|Kiwi~kiwifruit|Passion fruit~passionfruit|Star fruit~carambola'].join('|')
  include('easy-fruit-bowl easy-supermarket',berries)
  const munch=['Beef sticks|Pepperoni sticks|Slim Jim|Salami sticks|Cheese sticks|Cheese cubes|Cheese crackers|Cheese balls',
    'Cheese curls|Graham crackers|Animal crackers|Ritz|Wheat Thins|Saltines|Triscuits|Rice Krispies treats|Rice crisps',
    'Pork rinds|Corn nuts|Banana chips|Apple chips|Vegetable chips|Veggie straws|Kale chips|Honey roasted peanuts',
    'Pumpkin seeds|Pecans|Walnuts|Macadamia nuts|Hazelnuts|Dried cranberries|Dried apricots|Dates|Figs|Dried apples',
    'Coconut chips|Chocolate covered almonds|Chocolate covered peanuts|Chocolate pretzels|Chocolate chip muffins|Donut holes',
    'Mini donuts|Rice pudding|Fruit cups|Fruit roll ups|Fruit strips|Jelly beans|Applesauce|Yogurt bites|Nutter Butter',
    'Nutella|Peanut butter crackers|Peanut butter sandwich|Oatmeal cookies|Fig Newtons|Cereal bars|Clif Bar|Kind bar',
    'Poptarts|Ramen|Bagel chips|Chex Mix|Gardettos|Bugles|Funyuns|Fritos|Lays|Ruffles|Tostitos|Hot Cheetos',
    'Flamin Hot Cheetos|Sunchips|Cheese popcorn|Caramel popcorn|White cheddar popcorn|Smartfood|Mini pretzels',
    'Chocolate covered raisins|Granola bites|Energy bites|Sunflower kernels|Roasted almonds|Popchips|Fruit gummies',
    'Rice balls|Cinnamon rolls|Pita bread|Biscotti|Shortbread|Pretzel sticks|Chocolate chips|Gummy candy|Animal cookies',
    'Cracker Jacks|Cheerios|Cinnamon Toast Crunch'].join('|')
  include('casual-snacks easy-snack-attack easy-picnic easy-supermarket',munch)
  const candy=['Hershey bar~Hersheys|Hershey kisses|Reeses pieces|Reeses cups|Crunch bar|Butterfinger|Baby Ruth|Milky Way',
    'Three Musketeers~3 Musketeers|Almond Joy|Mounds|Whoppers|Maltesers|Kinder Bueno|Toblerone|Cadbury|Dairy Milk|Lindt',
    'Ferrero Rocher|York peppermint patty|Jolly Ranchers|Sour Skittles|Peanut M&Ms|Swedish Fish|Red Vines|Mike and Ike',
    'Hot Tamales|Nerds|Nerds gummy clusters|Sour belts|Sour gummy worms|Haribo|Gummy sharks|Gummy rings|Peach rings|Airheads',
    'Tootsie rolls|Laffy Taffy|Warheads|Candy corn|Chocolate truffles|Andes mints|Sour straws|Smarties|Sour Patch Watermelon',
    'Sweet Tarts|Lemonheads|Candy necklace|Chocolate coins|Jawbreakers|Bubble gum|Candy hearts|Rolos|Milk Duds|Jelly Babies',
    'Wine gums'].join('|')
  include('easy-movies easy-snack-attack easy-sweet-tooth casual-snacks easy-birthday-cake easy-supermarket',candy)
  const bakery=['Chocolate chip pancakes|Blueberry pancakes|Pancakes|Crepes|Belgian waffles|Banana pancakes|Protein pancakes',
    'Cinnamon toast|Raisin toast|French toast sticks|Blueberry muffin|Bran muffin|English muffin|Bagel with cream cheese',
    'Everything bagel|Cinnamon raisin bagel|Cinnamon bun|Honey bun|Cheese danish|Apple turnover|Apple fritter',
    'Pain au chocolat|Chocolate croissant|Almond croissant|Toast with butter|Toast with jam|Peanut butter toast|Fruit toast',
    'Banana bread|Sourdough toast|Rye toast|Multigrain toast|Cornbread|Corn muffins|Crumpets|Biscuits and gravy',
    'Breakfast biscuits|Granola cereal|Corn flakes|Frosted flakes|Rice Krispies|Lucky Charms|Fruit Loops~Froot Loops',
    'Shredded wheat|Raisin Bran|Muesli|Porridge|Steel cut oats|Oats|Overnight oats|Yogurt parfait|Greek yogurt|Chia pudding',
    'Protein shake|Smoothie bowl|Acai bowl|Cottage cheese|Scrambled eggs|Poached eggs|Boiled egg|Soft boiled egg|Egg whites',
    'Sunny side up eggs|Fried eggs|Egg sandwich|Breakfast tacos|Breakfast wrap|Breakfast pizza|Breakfast casserole',
    'Breakfast potatoes|Home fries|Potato pancakes|Hash brown|Sausage links|Sausage patty|Turkey bacon|Smoked salmon|Lox',
    'Beans on toast|Baked beans|Black pudding|Full English breakfast|Breakfast sandwich|Egg McMuffin|McGriddle',
    'Breakfast bagel|Breakfast quesadilla|Congee|Dosa|Idli|Paratha|Naan|Rice|Fried rice|Miso soup|Shakshuka|Huevos rancheros',
    'Chilaquiles|Arepas'].join('|')
  include('casual-breakfast easy-supermarket',bakery)
  const flavors=['Black cherry|Sweet cream|Mint chocolate chip|Salted caramel|Salted caramel brownie|Chocolate fudge brownie',
    'Brownie batter|Brown butter|Cookie butter|Biscoff|Cotton candy|Bubble gum|Butter pecan|Maple walnut|Peanut butter cup',
    'Honeycomb|Cinnamon roll|Orange creamsicle|Pumpkin spice|Coconut cream|Coconut pineapple|Mango sorbet|Pineapple sherbet',
    'Rainbow sherbet|Lemon sorbet|Blue raspberry|Blue moon|Tiger tail|Ube|Taro|Black sesame|Matcha green tea|Red bean',
    'Green apple|White chocolate raspberry|Chocolate peanut butter|Chocolate marshmallow|Chocolate malt|Chocolate brownie',
    'Dark chocolate|Mexican chocolate|Moose tracks|Cherry Garcia|Chunky Monkey|Half baked|Phish food|Chocolate therapy',
    'Rocky road|Birthday cake|Cake batter|Chocolate cake|Red velvet cake|Carrot cake|Cheesecake|Strawberry cheesecake',
    'Key lime pie|Apple pie|Peach cobbler|Coffee toffee|Dulce de leche|Horchata|Pina colada|Malted milk|Earl Grey|Thai tea',
    'French vanilla|Vanilla bean|Rum raisin|Stracciatella|Spumoni|Fudge ripple|Tin roof|Banana split|Banana pudding',
    'Cereal milk|Chocolate chip cookie dough|Cookies and cream~cookies n cream|Chocolate chip mint|Mint chip',
    'Raspberry ripple|Espresso chip|Butterscotch ripple|Honey lavender|Chocolate hazelnut|Chocolate orange',
    'Pralines and cream|Peaches and cream|Strawberries and cream|Berries and cream|Lemon custard|Watermelon|Lychee|Guava',
    'Passion fruit|Dragon fruit|Kiwi|Durian|Apricot|Blackcurrant|Plum|Cantaloupe|Honeydew|Fig|Grape|Toasted coconut',
    'Roasted almond|Toasted marshmallow|Marshmallow|Nutella|Speculoos|Gingerbread|Eggnog|Chai|Peppermint bark|Butterfinger',
    'Snickers|Reeses|M&Ms|Kit Kat|Dairy milk|Honey|Rose|Rosewater|Orange blossom|Ginger|Olive oil|Avocado|Sea salt',
    'Sweet corn|Caramel swirl|Mango sticky rice'].join('|')
  include('casual-ice-cream',flavors)
  const desserts=combinations('Chocolate|Vanilla|Strawberry|Lemon|Raspberry|Coconut|Banana|Caramel|Coffee|Pistachio|Mango|Peach|Blueberry|Orange|Peanut butter','cake|cupcake|cheesecake|pudding|mousse|ice cream|tart|gelato|parfait')
  include('easy-dessert easy-sweet-tooth',desserts,['Boston cream pie|Banana cream pie|Coconut cream pie|Cherry pie|Blueberry pie|Blackberry pie|Chocolate cream pie',
    'Sweet potato pie|Pecan pie|Fruit tart|Portuguese egg tart|Apple crisp|Apple crumble|Rhubarb crumble|Fruit crumble',
    'Cherry cobbler|Bread and butter pudding|Plum pudding|Sticky toffee pudding|Rice pudding|Flan|Creme caramel',
    'Tres leches cake|Black forest cake|German chocolate cake|Victoria sponge|Sponge cake|Pound cake|Angel food cake',
    'Lava cake|Ice cream cake|Oreo cake|Ice cream sandwich|Ice cream sundae|Sundae|Chocolate fondue',
    'Chocolate dipped strawberries|Chocolate covered strawberries|Churros|Funnel cake|Panna cotta|Gelatin~Jello',
    'Mille feuille|Cream puff|Eclair|Choux pastry|Swiss roll|Cannoli|Pavlova|Blondies|Meringue|Eton mess|Trifle|Macaroons',
    'Cake pops|Rice Krispie treats|Chocolate chip cookies|Sugar cookies|Peanut butter cookies|Oatmeal raisin cookies',
    'Gingerbread cookies|Snickerdoodle|Mochi ice cream|Dango|Gulab jamun|Kheer|Kulfi|Halva|Kunafa|Mango sticky rice',
    'Shaved ice|Snow cone|Slushie'].join('|'))
  include('easy-drinks',combinations('Iced|Hot|Caramel|Vanilla|Hazelnut|Cinnamon|Lavender|Honey|Oat milk|Almond milk|Soy|Coconut|Decaf|Iced vanilla|Iced caramel|Pumpkin spice|Salted caramel|White chocolate','latte|coffee|mocha|cappuccino'),combinations('Strawberry|Banana|Mango|Blueberry|Peach|Pineapple|Strawberry banana|Raspberry|Mixed berry|Avocado|Chocolate|Vanilla|Peanut butter','smoothie|shake|milkshake'),['Ginger tea|Lemon tea|Lemon iced tea|Peach iced tea|Mango iced tea|Raspberry iced tea|Iced green tea|Black iced tea',
    'Iced black coffee|Milk coffee|Mocha latte|Caffe latte|Cafe mocha|Caramel coffee|Cold coffee|Condensed milk coffee',
    'Flat black|Turmeric latte|Golden milk|Matcha lemonade|Iced matcha tea|Strawberry matcha|Spanish coffee|Irish coffee',
    'Iced chocolate|Hot chocolate with marshmallows|Hot water|Mineral water|Water with lemon|Hot apple cider|Orange soda',
    'Dr Pepper|Mountain Dew|Italian soda|Root beer|Red Bull|Arnold Palmer|Fresh juice|Grapefruit juice|Carrot juice',
    'Pineapple juice|Grape juice|Mango juice|Coconut water|Chai tea|Thai iced tea|Green smoothie|Vanilla cold brew',
    'Iced macchiato|Coffee with milk|Coffee with cream|Decaf latte|Long black|Short black|Espresso shot|Double shot',
    'Doppio espresso'].join('|'))
  const savory=['Mozzarella cheese|Fresh mozzarella|Parmesan cheese|Cheddar cheese|Swiss cheese|Blue cheese|Goat cheese|Monterey jack',
    'Pepper jack|Provolone|Smoked gouda|Brie|Burrata|Fontina|Gorgonzola|Feta cheese|Ricotta|Cream cheese|Vegan cheese',
    'Roasted garlic|Garlic powder|Fresh garlic|Olive oil|Chili oil|Basil leaves|Fresh basil|Rosemary|Thyme|Thyme leaves',
    'Oregano|Parsley|Cilantro|Chives|Dill|Spinach leaves|Baby spinach|Arugula|Sun dried tomato|Cherry tomato|Tomato slices',
    'Roasted tomatoes|Red bell pepper|Yellow pepper|Sweet peppers|Chili peppers|Roasted red pepper|Sliced jalapenos',
    'Pepperoncini|Poblano|Habanero|Banana peppers|White onion|Red onion|Fried onion|Pickled onions|Caramelized onions',
    'Grilled onions|Green onion|Scallion|Black olives|Green olives|Kalamata olives|Artichoke hearts|Roasted vegetables',
    'Zucchini|Eggplant|Avocado|Broccoli|Corn|Grilled mushrooms|Portobello mushrooms|Shiitake mushrooms|Button mushrooms',
    'Sliced mushrooms|Asparagus|Chicken breast|Chicken strips|Grilled chicken|Fried chicken|Chicken nuggets|Chicken tenders',
    'Barbecue chicken|Shredded chicken|Beef|Pulled pork|Minced meat|Ground pork|Chicken sausage|Italian sausage|Chorizo',
    'Pancetta|Bacon bits|Turkey bacon|Salami|Smoked ham|Roast beef|Steak strips|Meatballs|Turkey pepperoni|Pepperoni slices',
    'Smoked salmon|Crab|Shrimp|Hot sauce|Pesto sauce|Ranch|BBQ sauce|Buffalo sauce|Chipotle sauce|Garlic sauce',
    'Balsamic glaze|Sriracha|Black pepper|Red pepper|Sea salt'].join('|')
  include('casual-pizza easy-sandwiches easy-supermarket',savory)
  include('easy-sandwiches easy-salad-bowl',['Bacon|Prawns|Tofu|Sliced turkey|Turkey breast|Roast chicken|Shredded beef|Chopped egg|Boiled egg|Hard boiled egg',
    'Tuna fish|Chicken salad|Tuna salad|Egg salad|Chickpeas|Bean sprouts|Cucumber slices|Sweetcorn|Pickled cucumber',
    'Dill pickles|Shredded lettuce|Iceberg lettuce|Romaine lettuce|Coleslaw|Shredded carrots|Cabbage|Radishes|Watercress',
    'Crispy onions|Lemon juice|Apple slices|Pear slices|Pine nuts|Sunflower seeds|Dijon mustard|Honey mustard',
    'Mayonnaise~mayo|Caesar dressing|Italian dressing|Balsamic vinegar|Hummus|Guacamole|Yogurt|Greek yogurt|Sour cream',
    'Avocado slices'].join('|'))
  include('easy-vegetables easy-supermarket',['Russet potato|Red potato|Yukon gold potato|Baby potato|Purple potato|Purple cabbage|Purple carrot|Baby carrot',
    'Green cabbage|Savoy cabbage|Chinese cabbage|Garlic cloves|Fava beans|Broad beans|Butter beans|Pinto beans',
    'Black eyed peas|Split peas|Runner beans|French beans|Yellow beans|Wax beans|String beans|Mung beans|Adzuki beans',
    'Green peas|Garden peas|Fresh peas|Baby spinach|Collards|Turnip greens|Beet greens|Radicchio|Chicory|Garlic scapes',
    'Dandelion greens|Yellow squash|Summer squash|Winter squash|Delicata squash|Kabocha|Gourd|Bottle gourd|Lotus root|Yuca',
    'Yucca|Celery root|Chinese broccoli|Portobello|Shiitake|Oyster mushroom|Button mushroom|Enoki mushroom',
    'King oyster mushroom|Banana pepper|Sweet onion|White onion|Yellow onion|Pearl onion|Poblano|Chili|Jicama',
    'Jerusalem artichoke|Marrow|Fiddleheads|Seaweed|Nori|Bamboo shoot'].join('|'))
  include('easy-dip-platter',['Pita wedges|Pitta bread|Pitta|Tortilla|Tortilla strips|Corn chips|Nachos|Rice crackers|Rye crackers|Saltines',
    'Wheat crackers|Multigrain crackers|Pretzel chips|Pretzel sticks|Carrot chips|Sliced cucumber|Cucumber sticks',
    'Pepper strips|Bell pepper strips|Red bell pepper|Yellow pepper|Green pepper|Sweet peppers|Sugar snap peas|Snow peas',
    'Broccoli florets|Cauliflower florets|Cherry tomato|Raw carrots|Raw vegetables|Veggies|Celery stalk|Bagel chips',
    'Potato chips|Crisps|Roasted potatoes|Sweet potato fries|French fries|Chicken nuggets|Grilled chicken|Kebab|Lamb',
    'Chickpeas|Pita crackers|Sourdough|Garlic bread|Naan bread|Radishes|Crispbread|Bread sticks|Croissant'].join('|'))
  include('easy-birthday-cake',['Chocolate frosting|Vanilla icing|Whipped topping|Frosting flowers|Fondant figures|Sugar flowers|Buttercream roses',
    'Chocolate curls|Chocolate sprinkles|Rainbow sprinkles|Sugar pearls|Nonpareils|Candy melts|Edible paint|Edible ink',
    'Edible paper|Edible image|Edible gold leaf|Chocolate ganache|Drip icing|Food dye|Macaroons|Cake pops|Marshmallow fluff',
    'Caramel sauce|Strawberry sauce|Fruit slices|Fresh strawberries|Blueberries|Raspberries|Chopped nuts|Pecans',
    'Shredded coconut|Oreo crumbs|Crushed cookies|Cookie dough|Crushed candy|Chocolate buttons|Birthday candles|Sparklers',
    'Mini flags|Plastic toys|Figurines|Spray cream|Happy birthday sign'].join('|'))
  include('everyday-pasta',['Spaghettini|Spaghettoni|Penne lisce|Penne rigate|Mezze penne|Penne piccole|Mezzi rigatoni|Rigatoni rigati|Tortiglioni',
    'Fusilli bucati|Fusilli lunghi|Fusilli corti|Fusilli giganti|Farfalle rigate|Farfalline|Farfalloni|Conchigliette',
    'Conchiglioni|Lumaconi|Lumachine|Stortini|Maccheroni|Maccheroncini|Ditaloni|Tubetti|Tubettini|Tubettoni|Quadretti',
    'Quadrucci|Filini|Stelline|Stelle|Anellini|Anelli|Acini di pepe|Fregola sarda|Malloreddus|Culurgiones|Casoncelli',
    'Tortelloni|Ravioloni|Agnolotti del plin|Fazzoletti|Taglierini|Tagliolini|Tagliatelline|Lasagnette|Lasagnoni|Pappardelle',
    'Scialatielli|Calamarata|Mezze maniche|Casarecce|Trenette|Bavette|Pici|Busiate|Reginette|Garganelli|Paccheri rigati',
    'Zitoni|Cannolicchi|Corzetti|Lorighittas|Bigoli|Maltagliati|Gramigna|Fettuccelle|Capellini~angel hair pasta',
    'Farfalle~bow tie pasta|Conchiglie~shell pasta|Rotini~spiral pasta|Fusilli~corkscrew pasta|Orzo~rice pasta'].join('|'))

  const dogs=['Australian cattle dog~blue heeler~red heeler|Australian shepherd~Aussie shepherd',
    'Miniature American shepherd~mini Aussie|Golden retriever~golden retriever dog~golden~goldie',
    'Labrador retriever~black lab~yellow lab~chocolate lab~labrador dog|German shepherd~GSD~Alsatian',
    'Boston terrier~Boston bull|Cavalier King Charles spaniel~Cavalier~Cav|Pembroke Welsh corgi~Pembroke corgi',
    'Cardigan Welsh corgi~Cardigan corgi|Shetland sheepdog~Sheltie|Bichon frise~Bichon|Chihuahua~Chi|Shih Tzu~Shih Tzu dog',
    'Doberman pinscher~Dobie|Rottweiler~Rottie|Yorkshire terrier~Yorkie|West Highland white terrier~Westie',
    'Scottish terrier~Scottie|Staffordshire bull terrier~Staffy|American Staffordshire terrier~Amstaff',
    'Dachshund~sausage dog~wiener dog~doxie|Old English sheepdog~OES|German shorthaired pointer~GSP',
    'Great Pyrenees~Pyrenean mountain dog|French bulldog~Frenchie|Siberian husky~husky|Alaskan malamute~malamute',
    'Newfoundland~Newfie|Miniature pinscher~min pin|Basset hound~Basset|Pomeranian~Pom|Bernese mountain dog~Berner',
    'Pekingese~Peke|Dalmatian~Dalmatian dog|Australian terrier~Aussie terrier|Weimaraner~Weim|Papillon~butterfly dog',
    'Chow Chow~Chow|Shiba Inu~Shiba|Japanese Chin~Japanese spaniel|Great Dane~German mastiff|Chinese shar pei~shar pei',
    'German wirehaired pointer~GWP|Wirehaired pointing griffon~Korthals griffon|Belgian Malinois~Malinois',
    'Rhodesian ridgeback~ridgeback|Brittany~Brittany spaniel|Xoloitzcuintli~Mexican hairless dog~Xolo'].join('|')
  aliases('science-dog-breeds easy-dogs',dogs)
  include('easy-dogs',['American pit bull terrier|Pitsky|American bulldog|Cockalier|Cavachon|Chorkie|Shorkie|Chiweenie|Pomchi|Corgipoo',
    'Cockerpoo|Cavoodle|Yorkiepoo|Sheepadoodle|Whoodle|Saint Berdoodle|Newfypoo|Great Pyredoodle|Boxador|Labrabull|Dorgi',
    'Gerberian Shepsky|Goldador|Jackapoo|Chug|Bull Arab|English shepherd|Dutch shepherd|Alaskan husky|Alaskan Klee Kai',
    'Miniature husky|White Swiss shepherd|King shepherd|Shiloh shepherd|Carolina dog|Northern Inuit dog|Silken windhound',
    'Mountain cur|Black mouth cur|Catahoula leopard dog|Kangal|Lurcher|Australian kelpie|Borderdoodle|Miniature dachshund',
    'Standard poodle|Toy poodle|Miniature poodle|Standard schnauzer|American cocker spaniel|English cream golden retriever',
    'Long haired chihuahua|Short haired chihuahua|Teacup poodle|Miniature bull terrier'].join('|'))
  const parrots=['African grey parrot~African gray|Budgerigar~budgie|Cockatiel|Cockatoo|Amazon parrot|Scarlet macaw|Blue and gold macaw',
    'Hyacinth macaw|Macaw|Parakeet|Lovebird|Conure|Sun conure|Green cheek conure|Eclectus parrot|Ringneck parakeet',
    'Quaker parrot|Parrotlet|Rainbow lorikeet|Finch|Canary|Zebra finch|Diamond dove|Java sparrow'].join('|')
  const reptiles=['Leopard gecko|Crested gecko|Tokay gecko|Day gecko|Gargoyle gecko|African fat tailed gecko|Green iguana|Blue iguana',
    'Marine iguana|Bearded dragon|Frilled lizard|Frilled dragon|Water dragon|Chinese water dragon|Blue tongued skink',
    'Green anole|Brown anole|Anole|Skink|Legless lizard|Slow worm|Gila monster|Horned lizard|Thorny devil|Basilisk lizard',
    'Tegu|Savannah monitor|Nile monitor|Water monitor|Lace monitor|Desert tortoise|Russian tortoise|Sulcata tortoise',
    'Aldabra giant tortoise|Galapagos tortoise|Red footed tortoise|Box turtle|Eastern box turtle|Painted turtle|Pond turtle',
    'Red eared slider|Softshell turtle|Alligator snapping turtle|Diamondback terrapin|Green sea turtle',
    'Leatherback sea turtle|Loggerhead sea turtle|Hawksbill sea turtle|Olive ridley turtle|Caiman|Black caiman',
    'American alligator|Chinese alligator|Nile crocodile|Saltwater crocodile|American crocodile|Mugger crocodile|Gharial',
    'Ball python|Burmese python|Reticulated python|Green tree python|Carpet python|Corn snake|Milk snake|King snake',
    'California kingsnake|King cobra|Spitting cobra|Egyptian cobra|Green anaconda|Yellow anaconda|Boa constrictor',
    'Red tailed boa|Emerald tree boa|Sand boa|Water moccasin~cottonmouth|Diamondback rattlesnake|Timber rattlesnake',
    'Black mamba|Green mamba|Taipan|Inland taipan|Copperhead|Adder|Puff adder|Bush viper|Pit viper|Gaboon viper|Sea krait',
    'Coral snake|Garter snake|Rat snake|Hognose snake|Water snake|Sidewinder|Ribbon snake|Tuatara'].join('|')
  include('easy-reptiles easy-zoo-day',reptiles)
  include('casual-pets',parrots,['Tabby cat|Persian cat|Siamese cat|Maine coon|Sphynx|Bengal cat|Ragdoll|British shorthair|Scottish fold|Holland lop',
    'Dwarf rabbit|Netherland dwarf|Angora rabbit|Mini lop|Syrian hamster|Dwarf hamster|Russian dwarf hamster',
    'Roborovski hamster|Fancy mouse|Fancy rat|Dumbo rat|African pygmy hedgehog|Ferret|Chinchilla|Degu|Gerbil|Sugar glider',
    'Prairie dog|Potbellied pig~mini pig|Pygmy goat|Miniature horse|Pony|Donkey|Llama|Alpaca|Goose|Chicken|Duck|Pigeon',
    'Peacock|Quail|Homing pigeon|Hermit crab|Fiddler crab|Shrimp|Cherry shrimp|Crayfish|Sea monkey|Freshwater snail',
    'Mystery snail|African dwarf frog|Pacman frog|Tree frog|Poison dart frog|Fire bellied toad|Salamander|Newt|Crested gecko',
    'Gargoyle gecko|Skink|Green anole|Iguana|Green iguana|Water dragon|Russian tortoise|Box turtle|Painted turtle',
    'Red eared slider|Ball python|Corn snake|Boa constrictor|Milk snake|King snake|Hognose snake|Tarantula|Jumping spider',
    'Scorpion|Stick bug|Praying mantis|Isopod|Millipede|Ant|Madagascar hissing cockroach|Betta fish~Siamese fighting fish',
    'Clownfish|Tetra|Neon tetra|Angelfish|Zebra danio|Molly|Cichlid|Pleco|Koi fish|Guppy|Oscar fish|Discus|Pufferfish',
    'Lionfish|Sea horse'].join('|'))
  include('casual-farm-animals easy-zoo-day',['Dairy cow|Milk cow|Jersey cow|Highland cattle|Holstein|Angus cow|Longhorn|Steer|Bullock|Yak|Water buffalo|Oxen|Bison',
    'Brahman cattle|Bantam|Broiler chicken|Baby chick|Peahen|Turkey hen|Gander|Drake|Mallard|Guinea fowl|Pheasant|Emu',
    'Ostrich|Rhea|Quail|Pigeon|Dove|Billy goat|Nanny goat|Baby goat|Pygmy goat|Mountain goat|Alpine goat|Cashmere goat',
    'Merino sheep|Bighorn sheep|Dairy goat|Wild boar|Mini pig|Potbellied pig|Colt|Filly|Gelding|Draft horse|Miniature horse',
    'Shetland pony|Mustang|Zebu|Alpaca|Llama|Mule|Burro|Reindeer|Elk|Red deer|Rabbit|Hare|Barn swallow|Barn cat|Tabby cat',
    'Cattle dog|Border collie|Sheep dog|Guard dog|Farm dog|Hound|Honeybee|Bumblebee|Grasshopper|Cricket|Mouse|Barn owl|Hawk',
    'Crow|Swallow|Raccoon|Skunk|Weasel|Badger|Groundhog|Gopher|Mole|Chipmunk|Opossum|Woodchuck|Fox|Coyote|Garter snake',
    'Lizard|Frog|Toad'].join('|'))
  const birds=['American crow|Common raven|Carolina chickadee|Tufted titmouse|Bluebird|Mountain bluebird|Western bluebird',
    'American kestrel|Western meadowlark|European starling|Northern flicker|Brown thrasher|Gray catbird|Dark eyed junco',
    'American robin|House finch|Northern cardinal|Eastern phoebe|House sparrow|Red tailed hawk|Great horned owl|Barn owl',
    'Barred owl|Screech owl|Eastern screech owl|Coopers hawk|Sharp shinned hawk|Red shouldered hawk|Red bellied woodpecker',
    'Red headed woodpecker|Yellow bellied sapsucker|Northern mockingbird|Hermit thrush|Baltimore oriole|Orchard oriole',
    'Song sparrow|White crowned sparrow|White throated sparrow|Field sparrow|Tree sparrow|Fox sparrow|House wren|Winter wren',
    'Common grackle|Eastern towhee|Spotted towhee|White breasted nuthatch|Red breasted nuthatch|Scarlet tanager',
    'Western tanager|Purple finch|Indigo bunting|Painted bunting|Rose breasted grosbeak|Evening grosbeak|Tree swallow',
    'Barn swallow|Cliff swallow|Chimney swift|Yellow warbler|Yellow rumped warbler|American redstart|Yellow finch',
    'American goldfinch|Pine warbler|Red crossbill|Anna’s hummingbird|Rufous hummingbird|California quail|Steller’s jay',
    'Scrub jay|Black billed magpie|Sandhill crane|Great egret|Snowy egret|Green heron|Common starling|Rock pigeon',
    'Eurasian collared dove|White winged dove|Wild turkey|Belted kingfisher|Killdeer|Red winged blackbird|Gull|Osprey',
    'Common nighthawk'].join('|')
  include('casual-backyard-birds easy-flying-animals easy-wings',birds)
  const insects=['Honey bee|Queen bee|Worker bee|Carpenter bee|Bumblebee|Mason bee|Leafcutter bee|Sweat bee|Paper wasp|Mud dauber|Hornet',
    'Bald faced hornet|European hornet|Yellow jacket|Horse fly|Deer fly|House fly|Bluebottle fly|Blowfly|Hoverfly|Fruit fly',
    'Mosquito|Cranefly|Firefly|Dragonfly|Damselfly|Lacewing|Mayfly|Cicada|Locust|Flying ant|Flying termite|Dung beetle',
    'Scarab beetle|Ground beetle|Longhorn beetle|Stag beetle|Lady beetle|Tiger beetle|Rhinoceros beetle|Goliath beetle',
    'June beetle|Click beetle|Japanese beetle|Potato beetle|Bark beetle|Weevil|Firebug|Leafhopper|Lanternfly|Stink bug',
    'Shield bug|Monarch butterfly|Painted lady|Red admiral|Viceroy butterfly|Blue morpho|Swallowtail butterfly',
    'Cabbage butterfly|Luna moth|Atlas moth|Silk moth|Hummingbird moth|Sphinx moth|Hawk moth|Gypsy moth|Emperor moth'].join('|')
  include('easy-bugs easy-flying-animals easy-wings',insects)
  include('easy-bugs',['Antlion|Worker ant|Queen ant|Army ant|Sugar ant|Pavement ant|Wood ant|Harvester ant|Bed bug|Louse|Booklouse|Head lice',
    'Barklouse|Flea|Silverfish|Firebrat|Mole cricket|Field cricket|Camel cricket|Cave cricket|Leaf insect',
    'Walking stick insect|Water boatman|Backswimmer|Giant water bug|Diving beetle|Whirligig beetle|Mealworm|Grub|Maggot',
    'Woolly bear caterpillar|Cutworm|Hornworm|Tent caterpillar|Inchworm|Cankerworm|Sawfly|Mealybug|Scale insect|Thrips',
    'Whitefly|Earwig|Cockroach|German cockroach|American cockroach'].join('|'))
  include('easy-wings easy-flying-animals',parrots,['Golden eagle|Harpy eagle|Peregrine falcon|Puffin|Albatross|Andean condor|California condor|Frigatebird|Pelican|Heron',
    'Flamingo|Crane|Stork|Mallard duck|Canada goose|Tern|Arctic tern|Toucan|Hornbill|Hoopoe|Kookaburra|Ibis|Kingfisher',
    'Cuckoo|Swift|Nightingale|Skylark|Lark|Sandpiper|Snipe|Plover|Magpie|Osprey|Secretary bird|Cockatiel|Dove|Vulture',
    'Peafowl|Peacock|Flying fox|Fruit bat|Vampire bat|Little brown bat|Big brown bat|Horseshoe bat|Bumblebee bat',
    'Long eared bat|Microbat|Megabat'].join('|'))
  include('easy-wings',['Kiwi|Ostrich|Emu|Rhea|Cassowary|Penguin|King penguin|Emperor penguin|Adelie penguin|Gentoo penguin|Rockhopper penguin',
    'African penguin|Flightless cormorant|Kakapo|Chicken|Rooster|Hen|Duckling|Chick'].join('|'))
  const water=['River otter|Mink|Nutria|Muskrat|Water vole|American beaver|Bullfrog|Froglet|Water frog|Tree frog|Common toad',
    'Red spotted newt|Tiger salamander|Water moccasin|Water snake|Grass snake|Water dragon|Alligator snapping turtle|Cooter',
    'Slider turtle|Terrapin|Mallard duck|Mandarin duck|Wood duck|Canada goose|Mute swan|Snow goose|Great blue heron',
    'Little blue heron|White egret|Green heron|Sandhill crane|Wood stork|Cormorant|American coot|Pied billed grebe',
    'Pond skater|Diving beetle|Water boatman|Backswimmer|Whirligig beetle|Water flea|Water mite|Water snail|Mosquito larva',
    'Mosquito larvae|Dragonfly larva|Water spider|Duck mussel|Freshwater mussel|Freshwater crab|Crawdad|Mudpuppy|Guppy',
    'Bluegill|Brim|Catfish|Rainbow trout|Brown trout|Brook trout|Black bass|Smallmouth bass|Rock bass|Grass carp|Common carp',
    'Koi carp|Channel catfish|Yellow perch|Pumpkinseed|Gar|Pike|Crappie|Eel|Loach|Bullhead|Stickleback|Sucker fish|Tilapia',
    'Mosquitofish|White cloud mountain minnow'].join('|')
  include('easy-freshwater',water)
  const mammals=['North Pacific right whale|Southern right whale|Bowhead|Humpback|Blue whale|Minke|Beluga whale|Narwhal',
    'Common minke whale|Antarctic minke whale|Finback whale|Long finned pilot whale|Short finned pilot whale',
    'Pygmy sperm whale|Dwarf sperm whale|Cuvier’s beaked whale|Baird’s beaked whale|Northern bottlenose whale',
    'Southern bottlenose whale|Melon headed whale|Pygmy killer whale|Gray whale|Sperm whale|Right whale|Bryde’s whale',
    'Risso’s dolphin|Atlantic spotted dolphin|Pantropical spotted dolphin|Dusky dolphin|Hector’s dolphin',
    'Pacific white sided dolphin|Atlantic white sided dolphin|White beaked dolphin|Fraser’s dolphin|Rough toothed dolphin',
    'Common bottlenose dolphin|Short beaked common dolphin|Irrawaddy dolphin|Dall’s porpoise|Finless porpoise',
    'Spectacled porpoise|Harbour porpoise|Grey seal|Gray seal|Harbour seal|Northern elephant seal|Southern elephant seal',
    'Crabeater seal|Ross seal|Spotted seal|Ribbon seal|Bearded seal|Hawaiian monk seal|Mediterranean monk seal',
    'Northern fur seal|Antarctic fur seal|Cape fur seal|Galapagos sea lion|Australian sea lion|South American sea lion',
    'New Zealand sea lion|Florida manatee|West Indian manatee|Northern sea otter|Southern sea otter|Pacific walrus',
    'Atlantic walrus'].join('|')
  include('easy-sea-mammals casual-ocean-animals',mammals)
  include('casual-ocean-animals',['Oceanic whitetip shark|Lemon shark|Blue shark|Sand tiger shark|Zebra shark|Leopard shark|Catshark|Dogfish|Spiny dogfish',
    'Wobbegong|Cookiecutter shark|Blacktip reef shark|Whitetip reef shark|Shortfin mako|Great hammerhead|Bonnethead shark',
    'Frilled shark|Megamouth shark|Sawshark|Angel shark|Sawfish|Electric ray|Giant manta ray|Spotted eagle ray|Moray',
    'Conger eel|Ribbon eel|Electric torpedo ray|Oarfish|Viperfish|Lanternfish|Dragonfish|Fangtooth|Hatchetfish|Goby|Wrasse',
    'Bluefin tuna|Yellowfin tuna|Bonito|Mahi mahi|Dorado|Albacore|Sardine|Anchovy|Haddock|Hake|Atlantic cod|Halibut|Sole',
    'Plaice|Mackerel|Marlin|Swordfish|Grouper|Red snapper|Barracuda|Bream|Mullet|Kingfish|Gurnard|Rock cod|Scorpionfish',
    'Stonefish|Mandarin fish|Butterflyfish|Hogfish|Damselfish|Moorish idol|Yellow tang|Regal blue tang|Pipefish|Frogfish',
    'Fluke|Sea bass|Sea bream|Atlantic salmon|Crown of thorns starfish|Sunflower sea star|Abalone|Limpet|Whelk|Conch',
    'Periwinkle|Scallop|Mussel|Clam|Giant clam|Krill|Copepod|Amphipod|Isopod|Giant isopod|Barnacle|Sand flea|Pistol shrimp',
    'Cleaner shrimp|Tiger prawn|Spiny lobster|American lobster|Fiddler crab|Snow crab|Coconut crab|Ghost crab|Hermit crab',
    'Decorator crab|Arrow crab|Octopus|Blue ringed octopus|Mimic octopus|Humboldt squid|Reef squid|Firefly squid|Sea nettle',
    'Lion’s mane jellyfish|Moon jellyfish|Sea wasp|Sea pen|Tube worm|Christmas tree worm|Bristle worm|Sea squirt|Salp',
    'Sea butterfly|Sea anemone|Sea lily|Coral polyp|Staghorn coral|Sea krait|Marine iguana|Atlantic puffin|Emperor penguin',
    'African penguin'].join('|'))

  const plains=['African bush elephant|African forest elephant|African buffalo|Cape buffalo|Black rhinoceros|White rhinoceros',
    'Southern white rhino|African leopard|African wild dog~painted dog|Spotted hyena|Striped hyena|Brown hyena|African lion',
    'Cheetah cub|Lion cub|Baby elephant|Plains zebra|Grevy’s zebra|Mountain zebra|Reticulated giraffe|Masai giraffe',
    'Blue wildebeest|Black wildebeest|Greater kudu|Lesser kudu|Common eland|Bongo|Sable antelope|Roan antelope',
    'Thomson’s gazelle|Grant’s gazelle|Hartebeest|Bontebok|Gerenuk|Warthog|Bushpig|Pygmy hippo|Wildebeest|Jackal',
    'Black backed jackal|Aardwolf|African civet|African wildcat|African golden cat|Serval|Hyrax|Rock hyrax|Porcupine',
    'Vervet monkey|Colobus monkey|Olive baboon|Mandrill|Mountain gorilla|Bushbaby|Mongoose|Dwarf mongoose|Bat eared fox',
    'Fennec fox|Ground squirrel|Meerkat|Honey badger|Leopard tortoise|African rock python|Puff adder|Nile monitor',
    'Nile crocodile|Flamingo|Marabou stork|Lilac breasted roller|Guineafowl|Secretarybird|African fish eagle|Hornbill',
    'Weaver bird|Grey crowned crane|Kori bustard|Oxpecker|Ostrich|Dung beetle'].join('|')
  include('easy-safari easy-zoo-day',plains)
  include('easy-stripes',['Grevy’s zebra|Plains zebra|Mountain zebra|Sumatran tiger|Malayan tiger|South China tiger|Indochinese tiger|Golden tiger',
    'Thylacine|Striped polecat|Striped mongoose|Banded mongoose|Banded palm civet|Eastern chipmunk|Striped ground squirrel',
    'Striped hyena|Bongo antelope|Greater kudu|Lesser kudu|Zebra duiker|Zebra finch|Barred owl|Woodpecker|Hoopoe|Chipmunk',
    'Tiger salamander|Banded krait|Striped skink|Banded sea snake|Striped marlin|Zebrafish|Zebra moray|Sergeant major fish',
    'Tiger barb|Bumblebee goby|Convict cichlid|Zebra mussel|Zebra snail|Banded shrimp|Banded coral shrimp|Tiger mosquito',
    'Colorado potato beetle|Striped cucumber beetle|Hoverfly|Bald faced hornet|European hornet|Yellow jacket',
    'Humbug damselfish|Tiger moth|Swallowtail caterpillar|Tabby|Bengal cat'].join('|'))
  include('easy-cold-places',['Arctic char|Atlantic puffin|Polar fox|White fox|Arctic lemming|Collared lemming|Arctic ground squirrel|Arctic shrew',
    'Alaskan hare|Snow bunting|Long tailed duck|Snowy owl|Rock ptarmigan|Willow ptarmigan|Arctic skua|Peregrine falcon',
    'Golden eagle|Gyrfalcon|Common raven|Tundra swan|Barnacle goose|Brent goose|Canada goose|Eider duck|King eider',
    'Common eider|Ivory gull|Glaucous gull|Black guillemot|Little auk|Razorbill|Reindeer|Muskox|Svalbard reindeer',
    'Arctic wolf|Gray wolf|Grey wolf|Red fox|Brown bear|Polar bear cub|Snowshoe hare|Wolverine|Stoat|Least weasel|Narwhal',
    'Beluga|Bowhead|Minke whale|Humpback whale|Fin whale|Gray whale|Killer whale|Harbour seal|Hooded seal|Ringed seal',
    'Spotted seal|Ribbon seal|Atlantic walrus|Pacific walrus|Sea otter|Greenland halibut|Polar cod|Atlantic cod|Capelin',
    'Snow crab|King crab|Sea butterfly|Zooplankton'].join('|'))
  const nocturnal=['Barn owl|Tawny owl|Great horned owl|Screech owl|Barred owl|Eagle owl|Nightjar|Common nighthawk|Kakapo|Kiwi bird',
    'Fruit bat|Flying fox|Microbat|Vampire bat|Brown bat|Long eared bat|Raccoon dog|Red fox|Gray fox|Fennec fox',
    'Striped skunk|Spotted skunk|European badger|Honey badger|Striped hyena|Spotted hyena|African civet|Genet|Kinkajou',
    'Binturong|Wild boar|Pangolin|Aardwolf|Aardvark|African wildcat|Sand cat|Fishing cat|Jaguar|Ocelot|Mountain lion',
    'Black panther|Tarsier|Night monkey|Owl monkey|Mouse lemur|Slow loris|Bushbaby|Aye aye|Tasmanian devil|Wombat|Wallaby',
    'Bandicoot|Quoll|Bilby|Opossum|Sugar glider|Flying squirrel|Dormouse|Wood mouse|House mouse|Field mouse|Brown rat',
    'Pack rat|Kangaroo rat|Syrian hamster|Dwarf hamster|Jerboa|Hedgehog|Porcupine|Beaver|Chinchilla|Leopard gecko',
    'Crested gecko|Boa constrictor|Ball python|Rattlesnake|Tree frog|Bullfrog|Toad|Salamander|Centipede|Cockroach|Cricket',
    'Luna moth|Firefly|Tarantula|Scorpion'].join('|')
  include('easy-night-animals easy-zoo-day',nocturnal)
  include('easy-long-tails',['Ring tailed lemur|Ruffed lemur|Spider monkey|Squirrel monkey|Vervet monkey|Howler monkey|Capuchin monkey',
    'Proboscis monkey|Colobus monkey|Long tailed macaque|Tamarin|Marmoset|Kinkajou|Binturong|Genet|Civet|Coati|Meerkat',
    'Mongoose|Pangolin|Giant anteater|Tamandua|Aardvark|Armadillo|Opossum|Sugar glider|Raccoon|Red fox|Arctic fox|Cheetah',
    'Mountain lion|Puma|Ocelot|Clouded leopard|Black panther|Bengal tiger|Siberian tiger|Maine coon|Siamese cat',
    'German shepherd|Golden retriever|Greyhound|Labrador|Red kangaroo|Tree kangaroo|Chinchilla|Flying squirrel|Chipmunk',
    'Gerbil|Jerboa|Kangaroo rat|Muskrat|Nutria|Peafowl|Bird of paradise|Quetzal|Magpie|Parakeet|Scarlet macaw|Monitor lizard',
    'Green iguana|Water dragon|Basilisk|Skink|Anole|Nile crocodile|American alligator|Caiman|Diplodocus|Apatosaurus',
    'Velociraptor|Stegosaurus|Whiptail lizard|Long tailed grass lizard'].join('|'))
  include('casual-minecraft',['Baby piglin|Baby villager|Baby zombie villager|Baby husk|Baby drowned|Baby cow~calf|Baby pig~piglet|Baby chicken~chick',
    'Baby sheep~lamb|Baby wolf~wolf pup|Baby cat~kitten|Baby horse~foal|Baby donkey|Baby llama|Baby rabbit|Baby panda',
    'Baby fox|Baby polar bear|Baby turtle|Baby zombie piglin|Baby hoglin|Baby strider|Charged creeper~powered creeper',
    'Brown mooshroom|Red mooshroom|Pink sheep|Blue axolotl|Snowy fox|Arctic fox|Screaming goat|Mountain goat',
    'Snow golem~snowman|Iron golem~golem|Skeleton horseman|Skeleton trap horse|Stray jockey|Zombie jockey',
    'Farmer villager~farmer|Librarian villager~librarian|Armorer villager~armorer|Cleric villager~cleric|Nitwit',
    'Fletcher villager~fletcher|Toolsmith|Weaponsmith|Leatherworker|Butcher villager|Fisherman villager',
    'Cartographer villager|Shepherd villager|Mason villager|Sheep~white sheep|Black sheep|Gray sheep|Brown sheep|Orange cat',
    'Black cat|Tabby cat|Tamed wolf~dog|Pale wolf|Snowy wolf|Black wolf|Rusty wolf|Striped wolf|Woods wolf|Ashen wolf',
    'Spotted wolf|Chestnut wolf|Warm frog|Cold frog|Temperate frog|Clownfish|Ender dragon~dragon|Enderman~endermen',
    'Cave spider~poison spider|Wither~wither boss|Pufferfish~puffer fish|Wandering trader~trader'].join('|'))
  aliases('world-africa',['Sudan~Republic of the Sudan|Ethiopia~Federal Democratic Republic of Ethiopia|Nigeria~Federal Republic of Nigeria',
    'Niger~Republic of Niger|Kenya~Republic of Kenya|Algeria~People’s Democratic Republic of Algeria',
    'Morocco~Kingdom of Morocco|Namibia~Republic of Namibia|Botswana~Republic of Botswana|Uganda~Republic of Uganda',
    'South Sudan~Republic of South Sudan|Lesotho~Kingdom of Lesotho|Senegal~Republic of Senegal',
    'Madagascar~Republic of Madagascar|Ghana~Republic of Ghana'].join('|'))

  const layers=['Fleece pullover|Fleece vest|Flannel shirt|Long sleeve shirt|Long sleeved shirt|Long underwear|Thermal top|Thermal shirt',
    'Thermal leggings|Thermal pants|Wool scarf|Knit scarf|Cashmere sweater|Wool sweater|Cable knit sweater',
    'Turtleneck sweater|Crewneck|Crewneck sweatshirt|Zip up hoodie|Hooded sweatshirt|Puffer jacket|Puffer coat|Ski jacket',
    'Ski pants|Snow jacket|Snow suit|Winter coat|Winter jacket|Winter hat|Base layer|Fleece pants|Wool socks|Thick socks',
    'Knee high socks|Boot socks|Thermal socks|Cotton socks|Ski socks|Hiking socks|Ski mask|Balaclava|Neck gaiter|Ear warmer',
    'Knit hat|Wool hat|Beanie hat|Wool gloves|Ski gloves|Fingerless gloves|Snow gloves|Wool mittens|Leg warmers|Wool tights',
    'Sweat pants|Tracksuit bottoms|Tracksuit top|Hooded jacket|Running jacket|Down vest|Sweater vest|Hooded sweater',
    'Long johns|Trench coat|Rain jacket|Windbreaker|Cardigan sweater|Hoodie~hooded jumper'].join('|')
  include('easy-winter casual-laundry easy-suitcase easy-lost-luggage',layers)
  const packing=['Thong|Bikini|Swim shorts|Board shorts|Bikini top|Swimming trunks|One piece swimsuit|Rash guard|Tankini|Sarong',
    'Bathing suit cover up|Bathrobe|Dressing gown|Boxer briefs|Button up shirt|Dress pants|Suit jacket|Suit pants',
    'Sweat shorts|Running shorts|Gym shorts|Athletic shorts|Denim shorts|Jean jacket|Denim jacket|Khakis|Chinos|Linen pants',
    'Jogging bottoms|Jogging pants|Capris|Cargo shorts|Skinny jeans|Blue jeans|Black jeans|Overalls|Dungarees|Tunic|Sundress',
    'Wedding dress|Maxi dress|Miniskirt|Pleated skirt|Pajama pants|Pajama top|Nightshirt|Crop top|Sports jersey',
    'Football jersey|Soccer jersey|Undershirt|V neck shirt|White shirt|Cotton shirt|Tanktop|Camisole|Halter neck|Vest top',
    'Long skirt|Romper|Baseball cap|Bandana|Headband|Scrunchie|Handkerchief|Tie|Bow tie|Necktie|School uniform|Uniform shirt',
    'Sports uniform|Dance tights|Bodysuit|Onesie|Baby clothes|Baby bib|Cloth diaper|Overcoat|Bathing costume|Yoga top',
    'Gym clothes|Workout clothes'].join('|')
  include('casual-laundry easy-suitcase easy-lost-luggage casual-bedroom',packing)
  const bag=['Phone case|Charging brick|USB charger|Charging cord|Laptop charger|Lightning cable|USB C cable|Power adapter',
    'Wireless charger|Portable battery|Battery pack|Power bank|Backup battery|Travel adapter|Earphones|Wireless headphones',
    'Bluetooth headphones|Wired headphones|Noise cancelling headphones|Ear pods|Ear buds|AirPods case|iPhone|Android phone',
    'Mobile|Game console|Handheld console|Nintendo Switch|Steam Deck|Camera lens|Memory card|SD card|USB stick|GoPro',
    'Digital camera|Kindle|MacBook|iPad mini|Apple Watch|Sunglasses case|Glasses case|Reading glasses|Prescription glasses',
    'Contact case|Contact solution|Eye drops|Mask|Face mask|Dental floss|Mouthwash|Hand cream|Moisturizer|Hand lotion',
    'Lip gloss|Lipstick|Compact mirror|Hair ties|Hair clips|Bobby pins|Nail file|Nail clippers|Hair band|Face wipes',
    'Baby wipes|Makeup wipes|Sanitizer|Wipes|Tissue pack|Band aid|First aid supplies|Inhaler|EpiPen|Insulin',
    'Prescription medication|Painkillers|Ibuprofen|Tylenol|Vitamins|Toiletries|Toiletry bag|Makeup bag|Pencil pouch',
    'Coin purse|Change|Coins|Debit card|Bank card|Identification card|Drivers license|House keys|Car keys|Lanyard|Keychain',
    'Gift card|Paperback|Comic book|Sketchbook|Notebook|Diary|Journal|Sticky notes|Marker|Pencil|Mechanical pencil|Pen',
    'Ballpoint pen|Pencil case|Snack bar|Granola bar|Sandwich|Crackers|Candy|Chocolate|Gum|Chewing gum|Breath mints',
    'Protein bar|Trail mix|Empty water bottle|Reusable bottle|Hydro Flask|Thermos|Sunglasses|Small umbrella',
    'Foldable umbrella|Waterproof bag|Ziplock bag|Plastic bags|Hand towel|Extra socks|Change of clothes|Extra shirt',
    'Light jacket|Hat|Cap|Rain poncho'].join('|')
  include('casual-carry-on easy-suitcase easy-lost-luggage casual-school-day',bag)
  include('casual-carry-on easy-suitcase easy-lost-luggage',['Boarding pass|Travel itinerary|Visa|Passport holder|Travel wallet|Travel insurance|Hotel reservation|Plane ticket',
    'Foreign currency|Travel money|Travel guide|Luggage tag|Luggage lock|Packing cubes|Laundry bag|Travel size shampoo',
    'Travel toothbrush|Travel blanket|Compression socks|Warm socks|Travel socks|Spare clothes|Spare underwear|Travel mug',
    'Tea bags|Ear plugs|Sleep aid|Melatonin|Motion sickness pills|Neck cushion|Inflatable pillow|Sudoku book|Puzzle book',
    'Crossword puzzle|Coloring book|Deck of cards|Travel games|Work laptop|Personal computer|Power cord|Wall charger',
    'Portable fan|Portable speaker|Bluetooth speaker|Spare glasses|Face moisturizer|Rings|Watch charger|Hearing aids',
    'Retainer|Mouth guard|Baby food|Baby bottle|Diapers|Pacifier|Plush toy|Comfort item|Teddy bear'].join('|'))
  const beach=['Swimming goggles|Swim goggles|Goggles case|Swimsuit cover up|Swim bag|Swim diaper|Bikini|Swimwear|Swim shorts',
    'Board shorts|Swimming trunks|Tankini|Bikini top|Rash guard|Wet suit|Swim shirt|Bathing cap|Shower cap|Nose plugs',
    'Ear plugs|Swim vest|Floatation device~flotation device|Water wings|Arm bands|Pool float|Inflatable tube|Float ring|Lilo',
    'Air mattress|Blow up toy|Inflatable ball|Rubber ball|Football|Volleyball|Frisbee|Water gun|Squirt gun|Water toys',
    'Swim fins|Water shoes|Sandals|Shower shoes|Flipflops|Slides|Beach bag|Beach mat|Towel clips|Extra towel|Dry clothes',
    'Spare clothes|Sunglasses|Sunscreen lotion|Sun cream|Suntan lotion|Sunblock|Sunscreen spray|Lip balm|Aloe vera|Hair tie',
    'Waterproof phone case|Phone charger|Camera|GoPro|Underwater camera|Portable speaker|Headphones|Book|Magazine|Cooler',
    'Lunch|Sandwich|Ice packs|Fruit|Chips|Drinks|Juice box|Sports drink|Gatorade|Reusable water bottle|Money|Cash|Phone|Keys',
    'Car keys|Dry bag|Plastic bag|First aid kit|Hand sanitizer|Wipes|Plastic bottle|Snorkel mask|Diving mask|Beach chair',
    'Folding chair'].join('|')
  include('casual-beach-day easy-at-the-pool',beach)
  const camping=['Sleeping mat|Bedroll|Sleeping bag liner|Pillowcase|Inflatable pillow|Folding bed|Camping cot|Foam pad|Sleeping mattress',
    'Air pump|Tent poles|Tent pegs|Ground sheet|Rain fly|Tent footprint|Guy lines|Bungee cords|Carabiner|Tent repair kit',
    'Gear bag|Stuff sack|Rain gear|Hiking poles|Trekking poles|Walking stick|Compass|Survival kit|Pocket knife',
    'Swiss army knife|Camping knife|Folding knife|Fire starter kit|Waterproof matches|Matches|Tinder|Kindling|Logs',
    'Charcoal briquettes|Campfire grill|Camping stove|Gas burner|Fuel canister|Propane tank|Butane|Camping chair',
    'Camping table|Camp kitchen|Cooking utensils|Mess kit|Camp mug|Coffee pot|Coffee maker|Kettle|Pot|Frying pan',
    'Cast iron skillet|Cutting board|Can opener|Bottle opener|Plates|Bowls|Cups|Spork|Tongs|Skewers|Aluminum foil',
    'Paper towels|Napkins|Dish soap|Trash bags|Garbage bags|Ziploc bags|Bear canister|Canteen|Water bladder|Water jug',
    'Cool box|Water purification tablets|Water purifier|Waterproof boots|Sunglasses|Sun hat|Insect repellent',
    'Citronella candle|Tick remover|Bug net|Mosquito repellent|First aid supplies|Antiseptic|Emergency blanket',
    'Emergency radio|Head torch|LED lantern|Solar lantern|Camping lantern|Spare batteries|Battery pack',
    'Portable power station|Hiking backpack|Dry clothes|Food supplies|Canned food|Canned beans|Soup|Instant noodles',
    'Granola bars|Trail mix|Chocolate|Graham crackers|S’mores|Guitar|Books|Frisbee|Fishing pole|Tackle box|Fishing line|Bait',
    'Kayak|Canoe|Life vest'].join('|')
  include('casual-camping',camping)
  include('casual-rainy-day',['Brolly|Rain umbrella|Travel umbrella|Golf umbrella|Clear umbrella|Rain cape|Rain slicker~slicker|Rain shell',
    'Shell jacket|Waterproof clothing|Water resistant jacket|Rainproof coat|Waterproof poncho|Plastic raincoat',
    'Plastic rain poncho|Waterproof hoodie|Hooded jacket|Hooded coat|Hooded sweatshirt|Anorak|Waterproof hat|Bucket hat',
    'Wide brimmed hat|Hooded raincoat|Waterproof trousers|Waterproof overalls|Waders|Fishing waders|Gumboots|Galoshes',
    'Wellingtons|Rubber shoes|Waterproof shoe covers|Shower curtain|Plastic sheet|Tarpaulin|Rain tarp|Bin bag|Bin liner',
    'Garbage sack|Ziplock|Zip top bag|Shopping bag|Plastic cover|Waterproof pouch|Waterproof backpack cover|Bag cover',
    'Laptop sleeve|Phone case|Waterproof phone case|Waterproof box|Plastic container|Sealed container|Waterproof luggage',
    'Waterproof fabric spray|Water repellent|Tent fly|Rainfly|Carport|Garage|Patio umbrella|Bus shelter|Covered walkway',
    'Pavilion|Tree canopy|Bus|Taxi|Vehicle|Covered patio|Doorway|Hooded poncho|Roof overhang'].join('|'))
  const stationery=['Colored pencil|Colouring pencils|Color pencils|Coloring pens|Washable markers|Permanent marker|Dry erase markers',
    'Whiteboard pen|Fine tip marker|Felt pen|Felt tip marker|Gel pens|Ink pen|Rollerball pen|Mechanical pencils|Red pen',
    'Blue pen|Black pen|Green pen|Sharpies|Graphite|Lead|Extra lead|Pencil refills|Colored markers|Glitter pens|Chalk marker',
    'Highlighters|Paint pen|Calligraphy pen|Sketch pencil|Charcoal stick|Oil pastel|Chalk pastels|Watercolour pencils',
    'Watercolor brush|Brushes|Glue pen|Super glue|Liquid glue|School glue|Clear tape|Masking tape|Scotch tape',
    'Double sided tape|Correction pen|White out tape|Eraser cap|Kneaded eraser|Pencil eraser|Pink eraser|Rubber band',
    'Spare eraser|Plastic ruler|Small ruler|Triangle ruler|Scissors|Safety scissors|Stickers|Labels|Sticky tabs|Page markers',
    'Post its|Notecards|Paperclip|Small stapler|Staple remover|Pushpins|Thumbtacks|Safety pins|Binder clip|Clip|Ribbon',
    'String|Twine|Thread|Beads|Feathers|Googly eyes|Glitter|Sequins|Stamps|Mini stamps|Pencil topper|Pencil sharpener blades'].join('|')
  include('casual-pencil-case casual-school-day easy-desk easy-group-work easy-crafts',stationery)
  include('casual-art-supplies easy-crafts easy-group-work',['Watercolour paint|Acrylic paints|Paint brushes|Paint markers|Gel pens|Sharpies|Crayola crayons|Wax crayons|Crayon',
    'Colored chalk|Pastels|Chalk pastels|Charcoal sticks|Pastel pencils|Oil paints|Fabric paint|Finger paints|Poster paint',
    'Tempera paint|Gouache|Watercolour brush|Paint sponge|Foam brush|Fan brush|Round brush|Flat brush|Marker pen|Felt pen',
    'Calligraphy pen|Drawing pen|Sketch pen|Drawing pencil|Lead pencil|Ink pen|Ballpoint|Pencil lead|Graphite stick',
    'Graphite powder|India ink|Sponge brush|Stamp pad|Rubber stamp|Finger|Stencil brush|Spray can|Cotton bud|Palette knife',
    'Chalk marker|Paint stick|Glitter paint|Glitter glue|Digital stylus|Colored ink|Gel ink|Brush marker|Paint dauber',
    'Colored marker|Permanent markers|Dry erase marker|Highlighter pen|Fineliners'].join('|'))
  include('easy-crafts easy-group-work',['Tissue|Felt fabric|Colored card|Card stock|Printer|Glue gun|Glitter paper|Craft foam|Construction paper|Cardboard box',
    'Scrap paper|Wrapping paper|Scrapbook paper|Magazine cutouts|Letters|Printed images|Map|Photograph|Picture|Text|Title',
    'Captions|Decorations|String lights|Stickers|Duct tape|Fabric scraps|Craft paper|Poster paper|Foam core|Large paper',
    'Computer paper|White paper|Colored tape|Pom poms|Cotton|Paper plate|Foil|Buttons|Confetti|Dried flowers|Leaves',
    'Dried leaves|Card|Patterns|Craft glue|Mod Podge|Yarn|Paint palette'].join('|'))
  const living=['Armchair|Recliner|Bean bag|Beanbag chair|Ottoman|Footstool|Throw pillow|Throw blanket|Throw rug|Area rug|Wall art',
    'Wallpaper|Ceiling light|Floor lamp|Table lamp|Light fixture|LED lights|Fairy lights|Night light|Reading light',
    'Window sill|Curtain rod|Drapes|Potted plant|Houseplant|Succulent|Flower pot|Flowers|Vase of flowers|Framed picture',
    'Family photo|Photograph|Framed photo|Artwork|Wall clock|Digital clock|Photo album|Scented candle|Air freshener|Diffuser',
    'Bookshelves|Stack of books|Novel|Magazine rack|Computer chair|Desk chair|Folding chair|Storage box|Cardboard box',
    'Storage bin|Extension cord|Power strip|Electrical outlet|Power outlet|Cable box|Soundbar|Bluetooth speaker',
    'Smart speaker|Router|WiFi router|Modem|Video game|Video game console|Controller|Game controller|TV stand|TV remote',
    'TV screen|Smart TV|DVD player|Record player|Radio|Stereo|Phone charger|Charging cable|iPhone|iPad|AirPods|Headset',
    'Remote|Laptop computer|Board games|Card game|Puzzle|Toy car|Legos|Plush toy|Teddy bear|Cat bed|Dog bed|Laundry basket',
    'Trash basket|Coffee mug|Drinking glass|Coaster|Water glass|Cup|Cushions|Photo frames|Air purifier|Dehumidifier',
    'Humidifier|Space heater|Portable fan|Box fan|Car keys|Wallet|Bag|Backpack|Clothes|Socks|People|Child|Baby'].join('|')
  include('casual-bedroom easy-living-room',living)
  include('easy-bathroom',['Hand soap dispenser|Liquid hand soap|Bar of soap|Shower gel|Bubble bath|Body scrub|Bathrobe|Hair gel|Styling gel',
    'Shaving gel|Shaver|Electric razor|Razor blade|Hair spray|Curling iron|Flat iron|Hair tie|Hair clip|Bobby pins',
    'Shower cap|Shower curtain|Shower rod|Shower door|Shower drain|Tub|Bathtub plug|Bath rug|Bath sponge|Bath toys',
    'Bath pillow|Bathroom scale|Hand towels|Towel holder|Towel bar|Toilet roll|Toilet paper holder|Toilet lid|Flush handle',
    'Toilet bowl|Toilet cleaner|Air freshener|Toilet tank|Plumbing|Pipes|Drain plug|Tap water|Hot water|Water|Steam|Fog|Mold',
    'Grout|Bathroom mirror|Vanity|Counter|Countertop|Drawer|Toothpaste tube|Floss picks|Retainer|Dentures|Toothbrush cup',
    'Sunscreen|Face mask|Facial cleanser|Cotton pads|Makeup remover|Foundation|Lipstick|Eyeliner|Nail polish|Nail file',
    'Toiletries|Trash|Wipes|Wet wipes|Tissue|Paper towels|Disinfectant|Cleaning spray|Squeegee|Exhaust fan|Vent'].join('|'))
  include('easy-desk',['Monitor stand|Mouse mat|Mousepad|Desk mat|Desk lamp|Table lamp|USB hub|External hard drive|Hard drive|SSD|USB cord',
    'HDMI cable|Cable organizer|Phone stand|Laptop stand|Laptop computer|Docking station|Desktop PC|Desktop computer',
    'Gaming PC|Webcam|Microphone|Headset|Speakers|Printer|Scanner|Staple remover|Letter opener|Letter tray|Notebook paper',
    'Envelope|Envelopes|Mail|Letters|Bills|Receipts|File folder|File organizer|Desk organizer|Desk calendar|Pencil holder',
    'Pen cup|Pencil pot|Tape dispenser|Measuring tape|Clock|Alarm clock|Toy|Figurine|Photo frame|Picture frame|Succulent',
    'Plant pot|Flowers|Coffee|Coffee cup|Tea|Glass of water|Coaster|Drink|Lunch|Snacks|Hand cream|Tissue box|Stress ball',
    'Rubiks cube'].join('|'))
  const tools=['Crosshead screwdriver|Flat screwdriver|Torx screwdriver|Precision screwdriver|Phillips head screwdriver|Socket set',
    'Socket driver|Nut driver|Allen wrench set|Hex wrench|Hex keys|Hex driver|Adjustable spanner|Combination wrench',
    'Open end wrench|Crescent wrench|Monkey wrench|Box wrench|Ring spanner|Pipe cutter|Tubing cutter|Hacksaw blade',
    'Coping saw|Wood saw|Pruning saw|Hand plane|Block plane|Cold chisel|Wood chisel|Center punch|Nail punch|Nail puller',
    'Claw hammer|Ball peen hammer|Dead blow hammer|Sledge hammer|Wooden mallet|Utility blade|Stanley knife|Carpet knife',
    'Razor knife|Pocket knife|Swiss army knife|Wire brush|Sandpaper|Sanding block|C clamp|Vice~vise|Bench vise',
    'Slip joint pliers|Long nose pliers|Channel locks|Lineman pliers|Diagonal cutters|Side cutters|Nippers|Bolt cutter',
    'Cable cutters|Crimping tool|Strippers|Measuring stick|Steel ruler|Carpenters square|Speed square|Combination square',
    'Bubble level|Chalk line|Plumb bob|Box knife|Putty scraper|Trowel|Hand shovel|Pruners|Secateurs|Garden shears|Loppers',
    'Hand axe|Hatchet|Machete|Wood file|Metal file|Scissors|Paint scraper|Paint roller|Rivet gun|Glue gun|Soldering iron',
    'Voltage tester|Multimeter|Magnet|Inspection mirror|Adjustable pliers|Pliers set|Wood rasp|Hand sander'].join('|')
  include('casual-fixing-things easy-garage',tools)
  include('casual-kitchen',['Frying pan~fry pan|Cast iron pan|Cast iron skillet|Nonstick pan|Sauté pan|Sauce pan|Baking dish|Baking pan|Baking tray',
    'Cookie sheet|Oven tray|Roasting tray|Roaster|Stock pot|Soup pot|Boiling pot|Crockpot|Grill pan|Kitchen tongs',
    'Serving tongs|Pasta tongs|Pasta spoon|Slotted spatula|Rubber spatula|Silicone spatula|Fish spatula|Turner|Soup ladle',
    'Sauce ladle|Soup spoon|Tablespoon|Teaspoon|Dinner fork|Carving fork|Bread knife|Steak knife|Kitchen shears|Chefs knife',
    'Serrated knife|Carving knife|Boning knife|Butcher knife|Santoku|Meat cleaver|Kitchen timer|Meat tenderizer|Meat hammer',
    'Food thermometer|Candy thermometer|Kitchen torch|Blowtorch|Kitchen scales|Pot lid|Mixing spoon|Mixing bowls|Glass bowl',
    'Measuring cups|Garlic crusher|Lemon press|Juicer|Salad spinner|Veggie peeler|Vegetable peeler|Apple corer|Pizza wheel',
    'Pizza stone|Pasta maker|Noodle maker|Steamer basket|Pressure pot|Electric kettle|Electric stove|Gas burner|Cooktop',
    'Hot plate|Burner|Outdoor grill|Smoker|Toaster oven|Electric mixer|Electric whisk|Hand blender|Stick blender',
    'Coffee grinder|Spice grinder|Pepper mill|Cheese slicer|Pot holder|Oven gloves|Apron|Parchment paper|Tin foil|Spatulas'].join('|'))

  include('easy-drinks',['Lungo|Ristretto|Doppio|Breve|Gibraltar|Cortadito|Marocchino|Bicerin|Bombon|Kopi|Cafe|Decaffeinated|Frappuccino|Mocha',
    'Milo|Ovaltine|Horlicks|Hojicha|Genmaicha|Sencha|Oolong|Rooibos|Darjeeling|Assam|Chamomile|Peppermint|Hibiscus|Kombucha',
    'Horchata|Lassi|Chai|Boba|Smoothies|Lemonade|Limeade|Orangina|Fanta|Seltzer'].join('|'))
  const colors=['Scarlet|Crimson|Vermilion|Brick|Brick red|Cherry red|Maroon|Ruby red|Oxblood|Wine red|Raspberry|Watermelon',
    'Candy apple red|Tomato red|Coral pink|Rose pink|Baby pink|Blush pink|Bubblegum pink|Fuchsia|Magenta|Orchid|Peony',
    'Salmon pink|Dusty pink|Flamingo pink|Cotton candy pink|Peach pink|Violet|Amethyst|Lilac|Wisteria|Grape|Aubergine',
    'Eggplant|Mulberry|Periwinkle|Iris|Royal purple|Plum|Lavender purple|Lapis|Cobalt|Cobalt blue|Cerulean|Electric blue',
    'Ice blue|Steel blue|Robin egg blue|Ocean blue|Powder blue|Duck egg blue|Denim|Midnight blue|Sapphire blue|Indigo',
    'Ultramarine|Cornflower blue|Marine blue|Prussian blue|Peacock blue|Blue green|Aqua blue|Seafoam green|Turquoise blue',
    'Tiffany blue|Aquamarine|Mint|Moss|Moss green|Pistachio|Lime green|Pear|Jade|Pine green|Hunter green|Fern green',
    'Olive drab|Kelly green|Sea green|Emerald green|Chartreuse|Bottle green|Avocado green|Khaki green|Neon green',
    'Lemon yellow|Daffodil|Golden yellow|Sunflower yellow|Butter yellow|Canary yellow|Banana yellow|Amber|Honey|Mustard',
    'Saffron|Apricot|Tangerine|Pumpkin|Burnt orange|Rust orange|Copper|Bronze|Ochre|Marigold|Sunset orange|Caramel|Cinnamon',
    'Chocolate brown|Mocha|Espresso|Coffee|Walnut|Chestnut|Hazelnut|Camel|Sandstone|Oatmeal|Wheat|Biscuit|Parchment|Stone',
    'Linen|Bone|Vanilla|Alabaster|Pearl|Porcelain|Ivory white|Chalk white|Snow white|Pure white|Antique white|Cool white',
    'Silver grey|Ash grey|Slate|Graphite|Pebble|Greige|Storm grey|Charcoal gray|Jet black|Onyx|Matte black'].join('|')
  include('casual-colors',colors,combinations('Pale|Light|Dark|Soft|Pastel|Muted|Bright|Deep|Dusty|Warm|Cool','blue|green|yellow|purple|pink|orange|violet|red|grey|gray|brown|teal|lavender|turquoise'))
  // Accept explicit CSS notation for the named colors while retaining all 148 identities.
  for(const name of names('science-colors')) {
    const color=name.split('~')[0]
    include('science-colors',color+'~color: '+color+'~background-color: '+color+'~CSS '+color)
  }
  include('casual-round-objects',['Tennis ball|Baseball|Soccer ball|Basketball|Volleyball|Bowling ball|Bouncy ball|Ping pong ball|Ping pong paddle',
    'Stress ball|Beach ball|Foam ball|Toy ball|Balloon|Globe|Crystal ball|Snow globe|Bath bomb|Gumball|Candy|Mints',
    'Bottle cap|Jar lid|Pan lid|Pot lid|Milk cap|Water bottle cap|Mason jar lid|Mirror|Round mirror|Hand mirror|Dining table',
    'Coffee table|Round table|Stool|Cushion|Pillow|Bean bag|Rug|Doorknob|Drawer knob|Doorbell|Key ring|Bracelet|Earring',
    'Watch|Watch face|Wristwatch|Alarm clock|Wall clock|Clock face|Compass|Wreath|Hula hoop|Ring light|Ceiling light',
    'Lamp shade|Ceiling fan|Speaker|Smart speaker|Robot vacuum~Roomba|Washing machine door|Fan|Fan blade hub|Tape roll',
    'Duct tape|Scotch tape|Toilet paper|Paper towel|Yarn ball|Ball of yarn|Thread spool|Vinyl record|Frisbee|DVD disc',
    'CD disc|Checkers piece|Poker chip|Coin|Penny|Dime|Nickel|Quarter|Screw head|Washer|Rubber band|Hair tie|Candle holder',
    'Light fixture|Frying pan|Skillet|Saucepan|Cooking pot|Saucer|Dinner plate|Paper plate|Teacup|Glass|Drinking glass|Mug',
    'Can|Tin can|Soda can|Bowl|Mixing bowl|Pie dish|Cake pan|Cake|Pie|Pancake|Tortilla|Bagel|Donut|Muffin|Biscuit|Cracker',
    'Cookie|Meatball|Chocolate truffle|Pea|Grape|Cherry|Watermelon|Melon|Peach|Grapefruit|Clementine|Tangerine|Lime|Tomato',
    'Onion|Cabbage|Orange slice|Cucumber slice|Egg yolk'].join('|'))
  const ride=['Bicycle~cycle|BMX bike|Road bike|Dirtbike|Mountain bicycle|Electric bicycle|Electric motorbike|E scooter|Motorbike',
    'Motor scooter|Vespa|Cruiser|Recumbent bike|Quad|Four wheeler|Side by side|Utility vehicle~UTV|Pickup|Sedan|Coupe',
    'Hatchback|Station wagon|Convertible|Sports car|Supercar|Minibus|Camper van|Cargo van|Moving truck|Dump truck',
    'Monster truck|Tow truck|Garbage truck|Semi truck|Box truck|Tractor trailer|Delivery truck|Forklift|Bulldozer|Excavator',
    'Backhoe|Combine harvester|Riding lawn mower|Dune buggy|Sand rail|Snowcat|Snowplow|Racecar|Formula 1 car~F1 car',
    'Stock car|Rally car|Police motorcycle|Patrol car|Fire engine|Taxi cab|Shuttle bus|Transit bus|Tour bus|Trolleybus',
    'Horse carriage|Horse and buggy|Chariot|Stagecoach|Covered wagon|Dog sled|Ski lift|Chairlift|Funicular|Passenger train',
    'Freight train|Steam train|Light rail|Maglev|Locomotive|Subway train|High speed train|Tramcar|Trolley car',
    'Passenger plane|Airliner|Private jet|Fighter jet|Seaplane|Biplane|Jumbo jet|Hang glider|Paraglider|Helicopter~chopper',
    'Spacecraft|Space capsule|Rocket ship|Zeppelin|Lifeboat|Fishing boat|Houseboat|Pontoon boat|Motor boat|Jet boat',
    'Paddle boat|Pedal boat|Sail boat|Catamaran|Dinghy|Ship|Barge|Tugboat|Speed boat|Paddleboard|Surfboard|Raft|Submersible',
    'Water taxi|Hovercraft|Rickshaw|Pedicab|Roller coaster|Ferris wheel|Bumper car|Shopping cart'].join('|')
  include('casual-getting-around',ride)
  const places=['Grocery shop|Super market|Corner store|Corner shop|Department store|Convenience shop|Shopping mall|Shopping centre',
    'Outlet mall|Shopping plaza|Bookstore|Toy store|Electronics store|Phone store|Furniture store|Clothing store',
    'Clothes shop|Shoe store|Pet store|Hardware store|Dollar Tree|Home Depot|Lowes|Best Buy|Costco|Sams Club|Kroger|Aldi',
    'Trader Joes|Whole Foods|Safeway|Publix|Tesco|Walmart|Target|Ikea|Walgreens|CVS|Drug store|Chemist|Florist|Flower shop',
    'Butcher|Fish market|Farmers market|Fruit stand|Bakery|Bagel shop|Coffee stand|Coffee house|Sandwich shop',
    'Fast food place|Pizzeria|Pizza shop|Dessert shop|Ice cream parlor|Donut shop|Deli|Takeout restaurant|Drive through',
    'Food court|Cafeteria|Food market|Convenience mart|Car dealership|Auto shop|Auto parts store|Garage|Tire shop',
    'Auto repair shop|Service station|Filling station|Truck stop|Petrol pump|Car rental|Charging station|Train station',
    'Taxi stand|Bus stop|School|Daycare|College|University|Public library|Clinic|Medical center|Doctors office|Dentist',
    'Veterinarian~vet|Animal hospital|Dry cleaners|Laundromat|Laundry|Barbershop|Hair salon|Nail salon|Gym|Pool',
    'Community center|Recycling center|Church|Mosque|Temple|Office|Work|Hotel|Mail box|Post office|UPS store|FedEx',
    'Courthouse|City hall|Police station|Town hall|Credit union'].join('|')
  include('casual-around-town easy-road-trip',places)
  include('easy-airport',['Planes|Aeroplane|Airliner|Passenger plane|Private jet|Fighter jet|Jumbo jet|Small plane|Propeller plane|Airbus|Boeing',
    'Baggage truck|Luggage trolley|Cart|Suitcases|Baggage|Luggage|Check in desk|Check in line|Ticket desk|Boarding gate',
    'Boarding line|Arrival board|Arrivals|Departures|Flight board|Flight information display|TV|Baggage carousel',
    'Passport scanner|Passport check|Border control|Security line|Security officer|Guard|Body scanner|X ray machine',
    'Luggage scanner|Scanning machine|Bags|Carry on bag|Hand luggage|Roller bag|Briefcase|Travel bag|Ticket agent|Gate agent',
    'Cabin crew|Air hostess|Stewardess|Steward|Flight crew|Captain|Flight attendant|Traveler|Families|Children|Soldier',
    'Service dog|Sniffer dog|Pilot uniform|Carpet|Windows|Glass|Food court|Fast food|Coffee|Starbucks|McDonalds|Bar',
    'Bookstore|Newsstand|Kiosk|ATM|Currency exchange|Water fountain|Restaurant|Duty free|Escalators|Walkway|Corridor',
    'Waiting room|Chairs|Seats|Taxiway|Tarmac|Airport runway|Windsock|Radar|Tower|Jetway|Boarding bridge|Airport shuttle',
    'Rental cars|Parking garage|Air traffic controller|Ground crew|Fuel tanker|Fire engine|Airplane wing|Plane engine'].join('|'))
  include('easy-garden',['Rose bush|Rosebush|Roses|Wildflowers|Daisies|Marigold|Poppy|Daffodil|Iris|Petunia|Dahlia|Carnation|Peony|Orchid|Violet',
    'Dianthus|Lilac|Hibiscus|Hydrangea|Azalea|Geranium|Chrysanthemum|Gardenia|Bluebell|Jasmine|Honeysuckle|Dandelions|Clover',
    'Bamboo|Succulents|Lavender plant|Rosemary|Basil plant|Cilantro|Thyme|Sage|Parsley|Chives|Oregano|Dill|Mint plant',
    'Tomato plant|Potatoes|Cabbage|Onions|Garlic|Lemon tree|Orange tree|Vegetable patch|Strawberry plant|Blackberries',
    'Raspberries|Blueberries|Peas|Beans|Zucchini|Squash|Kale|Corn|Peppers|Bell peppers|Fruit tree|Maple tree|Oak tree',
    'Sapling|Sprouts|Seedlings|Flower bed|Flowerpot|Planter|Planter box|Trellis|Wood chips|Mulch|Grass clippings|Lawn',
    'Garden hose|Watering hose|Sprinkler system|Garden fork|Spade|Shovels|Hand trowel|Rake|Pickaxe|Hedge trimmer|Lawn mower',
    'Garden gloves|Gloves|Compost bin|Birdbath|Bird feeder|Worms|Earthworm|Butterflies|Bumblebee|Wasp|Beetle|Dragonfly',
    'Grasshopper|Cricket|Ladybird|Mole|Mouse|Hummingbird|Cat|Dog|Deer|Lizard|Frog|Toad|Garden snake|Snake|Garter snake',
    'Koi pond|Gazebo|BBQ|Barbecue|Outdoor furniture|Statue|Garden gnome|Stepping stones|Fallen leaves|Petals'].join('|'))
  include('easy-weather',['The sun|The moon|Star|Cloud|Dark clouds|White clouds|Storm clouds|Rain cloud|Thundercloud|Cumulus cloud|Cirrus cloud',
    'Stratus cloud|Cloud formation|Rainstorm|Thunderstorm|Thunderbolt|Lightning strike|Lightning bolts|Lightning flash',
    'Hailstones|Snowflakes|Shooting star|Meteorite|Comet|Asteroids|Constellations|Milky Way galaxy|Orion’s belt',
    'Polaris~North Star|Sirius|Pluto|Venus|Mercury|Jupiter|Neptune|Uranus|Saturn|Mars|Lunar eclipse|Partial eclipse',
    'Ring of fire|Aurora borealis|Aurora australis~Southern lights|Northern lights|Crescent|Supermoon|Blood moon|Sun rays',
    'Sunbeams|Sunshine|Daylight|Moonlight|Colors|Blue|Sunrise|Sunset|Rainbow|Vapor trail|Jet trail|Spaceship|Space station',
    'Space debris|Space shuttle|Airship|Zeppelin|Paraglider|Hang glider|Flying saucer|Airliner|Airplane banner',
    'Bunch of balloons|Party balloon|Weather balloon|Sky lantern|Paper airplane|Skywriting|Flag|Flock of geese|Owl',
    'Flying birds|Butterflies|Dragonfly|Mosquito|Flying insects|Smoke cloud|Kites|Firework|Parachutist|Blizzard|Sandstorm'].join('|'))

  const play=['Simon says|Red rover|Red light green light|Mother may I|Freeze tag|Blob tag|Shadow tag|Flashlight tag|Tunnel tag',
    'Zombie tag|Stuck in the mud|Tig|Sharks and minnows|Capture the flag|Hide and go seek|Hide n seek|Manhunt|Fox and hounds',
    'Follow the leader|I spy|Duck duck goose|Hot potato|Hop scotch|Hula hoop|Jump rope|Skipping rope|Double dutch',
    'Four corners|Four square|Handball|Kick the can|King of the hill|Musical chairs|Limbo|Horseshoes|Ladder golf',
    'Bean bag toss|Ring toss|Bocce ball|Lawn bowling|Water balloon toss|Water fight|Water gun fight|Snowball fight',
    'Frisbee golf|Ultimate|KanJam|Jenga|Outdoor chess|Giant chess|Kickball|Tee ball|Wiffle ball|Baseball|Softball|Lacrosse',
    'Field hockey|Street hockey|Polo|Paddleball|Rounders|Spikeball|Pickleball|Catch|Flag football|Touch football|Tennis',
    'Cricket|Football|Volleyball|Rugby|Beach volleyball|Badminton|Scavenger hunt|Treasure hunt|Relay race|Foot race',
    'Three legged race|Obstacle course|Sack race|Tug of war|Horse|Kick the ball|Dodge ball|Gaga ball|Water polo',
    'Blind mans bluff|Tag football|Kick the wicket|Geocaching'].join('|')
  include('easy-outdoor-games',play)
  include('easy-park',['Picnicking~have picnics|Go for a walk~take a walk|Take a stroll~stroll|Go jogging|Go running|Go hiking|Go biking',
    'Bike~ride bicycles|Ride a bicycle|Ride scooters|Ride a skateboard|Skateboarding|Roller skating|Rollerblading',
    'Play sports|Play games|Playing games|Play outside|Play with dogs|Play with kids|Play with children|Play on swings',
    'Play on the swings|Swinging|Sliding|Go down the slide|Ride the swings|Play on the slide|Play at the playground',
    'Monkey bars|Use the playground|Climb a tree|Climbing|Sit on grass|Sit down|Sit on benches|Sit on a bench',
    'Sitting on a bench|Eat lunch|Eat food|Eating lunch|Eat ice cream|Barbecue~BBQ|Grill|Grill food|Feed the birds',
    'Feed pigeons|Feed squirrels|Walk their dog|Walk your dog|Walk the dogs|Walk my dog|Play fetch|Fetch|Throw a frisbee',
    'Play frisbee|Throw a football|Play football|Kick a ball|Play soccer|Play tag|Play hide and seek|Play pickleball',
    'Play badminton|Play softball|Play volleyball|Play chess|Fly kites|Have fun|Take a nap|Sunbathe|Sun bathing|Lie down',
    'Enjoy nature|Watch birds|Bird watching|Take a photo|Take a picture|Listen to music|Read books|Read a newspaper|Exercise',
    'Work out|Do exercises|Practice yoga|Jogging|People watching|Have a party|Hang out with friends|Meet friends|Go fishing',
    'Watch the sunset|Drink water|Talk to friends|Dance|Sing|Take a break|Rest|Explore|Chill|Get fresh air|Take selfies'].join('|'))
  include('casual-playground',['Swing~swing set|Swingset|Tire swings|Rope swings|Baby swings|Basket swing|Glider|Glider swing|Nest swing|Saucer swing',
    'Double slide|Twisty slide|Tube slide|Curly slide|Tunnel slide|Metal slide|Plastic slide|Big slide|Twisting slide',
    'Climbing ropes|Climbing ladder|Climbing bars|Climbing structure|Climbing dome|Climbing rock|Rock climbing wall',
    'Rope bridge|Suspension bridge|Rope ladder|Rope net|Cargo net|Spider web|Jungle gym|Monkey bar|Hanging rings',
    'Gymnastic rings|Pull up bar|Horizontal bars|Balance bar|Stepping stones|Balance logs|Wooden beam|Boulders|Rocks',
    'Tree stump|Treehouse|Play fort|Pirate ship|Play castle|Play equipment|Playground equipment|Play set|Playground set',
    'Playground slide|Monkey rings|Firemans pole|Pole|Roundabout|Spinning wheel|Spinning chair|Spinning cup|Spinner',
    'Bouncy horse|Rocking horse|Spring horse|Spring rocker|Teeter totter|Seesaw|Sand box|Sand pit|Water fountain|Splash park',
    'Sprinkler|Outdoor gym|Trampoline|Hopscotch|Basketball hoop|Basketball court|Field|Tennis court|Football field',
    'Baseball field|Soccer pitch|Tetherball|Skate ramp|Skate park|Picnic table|Train|Toy car'].join('|'))
  include('casual-amusement-parks',['Go on a roller coaster~ride roller coasters~ride a rollercoaster~rollercoasters',
    'Go on a ride~go on the rides~ride the rides|Ride the Ferris wheel|Go on a Ferris wheel|Ride the carousel',
    'Play arcade games|Play carnival games|Go to the arcade|Play ring toss|Ring toss|Throw darts|Shoot hoops|Win a prize',
    'Win a stuffed animal|Buy tickets|Get tickets|Buy merchandise|Go shopping|Buy souvenirs|Get food|Buy snacks|Eat snacks',
    'Eat fries|Eat a burger|Eat pizza|Eat hot dogs|Eat candy|Eat a churro|Eat churros|Get ice cream|Drink water|Get a drink',
    'Ride bumper cars|Drive bumper cars|Go karting|Ride go karts|Go on a water ride|Go on water rides|Ride a log ride',
    'Visit a haunted house|Go in a haunted house|Go swimming|Swim|Get soaked|Watch shows|See a show|See fireworks',
    'Meet a mascot|Take a picture|Take a selfie|Take selfies|Walk around|Walk around the park|Hang out with friends',
    'Wait in a queue|Wait in lines|Stand in a queue|Go on rides with friends|Get sick|Vomit|Puke|Cry|Get lost|Dance|Smile',
    'Yell|Shout|Laugh|Have a good time|Play mini golf|Ride a drop tower|Get face paint|Get your face painted|Ride a train',
    'See a parade|Ride a water slide|Play laser tag'].join('|'))
  include('casual-sports-gear',['8 ball~eight ball|Nine ball|Billiards|Pool|Snooker|English billiards|Bowls|Lawn bowls|Bocce ball|Ten pin bowling',
    'Duckpin bowling|Candlepin bowling|Nine pin bowling|Five pin bowling|Tetherball|Paddleball|Wallball|Squash tennis',
    'Platform tennis|Soft tennis|Beach tennis|Real tennis|Padel tennis|Racquet ball|Table tennis~pingpong|Teqball|Footgolf',
    'Miniature golf|Beach soccer|Indoor soccer|Five a side football|Indoor football|Arena football|Touch rugby|Rugby sevens',
    'Rugby league|Rugby union|Canadian football|Rounders|Stickball|Slow pitch softball|Fastpitch softball|T ball|Tee ball',
    'Beach volleyball|Indoor volleyball|Sitting volleyball|Beach handball|Team handball|Gaelic handball',
    'Wheelchair basketball|Wheelchair rugby|Wheelchair tennis|Goalball|Blind football|Boccia|Dodge ball|Kick ball|Gaga',
    'Quidditch~quadball|Cycle ball|Bike polo|Water basketball|Roller hockey|Ball hockey|Floorball|Bandy|Hurling|Camogie',
    'Shinty|Korfball|Bossaball|Fistball|Pesäpallo'].join('|'))
  include('casual-card-games',['Texas Holdem poker|Omaha hold em|Seven card stud poker|Five card stud|Five card poker|Draw poker|Stud',
    'Black Jack~twenty one|Baccarat|Punto banco|Casino war|Red dog|Screw your neighbor|Chase the ace|Beggar my neighbour',
    'Snap|Slap jack|Slapjack~Slaps|Egyptian ratscrew~ERS~Egyptian rat slap|Cheat~I doubt it~bluff|Crazy eights~crazy eight',
    'Kings corner|Kings corners|Kemps|Palace|Switch|Whist|Bid whist|German whist|Knockout whist|Oh hell|Prediction whist',
    'Spite and malice|Thirty one~31|Scat|California speed|Double solitaire|Spider solitaire|Pyramid solitaire|TriPeaks',
    'Golf solitaire|Clock solitaire|Accordion|Patience|Klondike solitaire|Free cell|Russian bank|Canfield|Gin rummy',
    'Oklahoma gin|Rummy 500~500 rummy|Liverpool rummy|Shanghai rummy|Contract rummy|Indian rummy|Rummy 51|Trash~garbage',
    'James Bond|Cheat|Spoons|Go fish~fish|Pigs|Old maid|Kings cup~ring of fire|Ride the bus|Higher or lower~high low',
    'Irish snap|Sevens~fan tan|Crazy 8|Cabo|Big two|President|Hearts~black lady|Eights|Piquet|Bezique|Durak|Brag',
    'Three card brag|Napoleon|Whiskey poker|Thirty one'].join('|'))
  include('casual-board-games',['Monopoly Deal|Monopoly Junior|Disney Monopoly|Clue Junior|Scrabble Junior|Chess|Checkers|Chinese chess~xiangqi|Shogi',
    'Go board game|Backgammon|Ludo|Pachisi|Parcheesi|Othello|Connect 4|Connect Four|Guess Who|Jenga|Dominoes|Triominos',
    'Rummikub|Mah Jongg|Risk Legacy|Risk Europe|Mouse Trap|Operation|Boggle|Bananagrams|Cranium|Family Feud|Wheel of Fortune',
    'Jeopardy|Pictionary Air|Telestrations|Apples to Apples|Dixit|Herd Mentality|Just One|Wits and Wagers|Wavelength',
    'Articulate|The Logo Game|Blank Slate|Splendor Duel|Carcassonne|Ticket to Ride Europe|Catan Junior',
    'Catan Cities and Knights|Catan Seafarers|7 Wonders Duel|Pandemic Legacy|Kingdomino|Queendomino|Cascadia|Calico|Sagrada',
    'Patchwork|Azul Summer Pavilion|Wyrmspan|Everdell|Parks|Flamecraft|Heat Pedal to the Metal|Camel Up|Santorini|Clank',
    'Dominion|Small World|Power Grid|Root|Spirit Island|Agricola|Brass Birmingham|The Castles of Burgundy|Dune Imperium',
    'Twilight Imperium|Twilight Struggle|Ark Nova|Terraforming Mars|Scythe|Mansions of Madness|Arkham Horror|Eldritch Horror',
    'Dead of Winter|Zombicide|Frosthaven|HeroQuest|Dungeon Quest|Dungeons and Dragons|Betrayal at House on the Hill',
    'Mysterium|Decrypto|Scotland Yard|Labyrinth|Tsuro|Quoridor|Quarto|Hive|Sequence|Qwirkle|Forbidden Island',
    'Forbidden Desert|Battleships|Carrom|Crokinole|Sorry Sliders|Trouble|Kerplunk|Perfection|Dont Break the Ice',
    'Guess Who Am I|Hedbanz|Chutes and Ladders|Candyland'].join('|'))
  include('easy-video-games',['EA FC|FIFA 23|FC 24|FC 25|Madden 24|NBA 2K25|WWE 2K|WWE 2K24|MLB The Show|NHL 24|Rocket League|F1 24|Forza Motorsport',
    'Forza Horizon 4|Gran Turismo 7|Mario Kart Wii|Mario Kart World|Mario Kart 7|Mario Party Superstars',
    'Super Mario Party Jamboree|Super Mario 3D World|New Super Mario Bros Wii|Super Smash Bros Melee|Super Smash Bros Brawl',
    'Mario Tennis Aces|Mario Golf Super Rush|Wii Sports Resort|Wii Play|Splatoon 2|Donkey Kong Country',
    'Kirby and the Forgotten Land|Animal Crossing New Horizons|Luigis Mansion 3|Pokemon Scarlet|Pokemon Violet|Pokemon Sword',
    'Pokemon Shield|Pokemon Go|Tetris 99|Pico Park|Stick Fight|Castle Crashers|Lovers in a Dangerous Spacetime|Moving Out 2',
    'Keep Talking and Nobody Explodes|Ultimate Chicken Horse|Apex|Call of Duty Black Ops 6|Black Ops 2|Modern Warfare',
    'Modern Warfare 2|Call of Duty Zombies|PUBG Battlegrounds|Counter Strike Source|CS GO|Team Fortress|Battlefront 2',
    'Battlefield 1|Battlefield 2042|Halo 3|Halo Reach|Destiny|Left 4 Dead|Borderlands|Borderlands 2|Borderlands 3|Far Cry 5',
    'Payday 2|Rainbow Six Extraction|The Finals|The Division|Escape from Tarkov|Day of Defeat|Squad|Arma 3|War Thunder',
    'World of Tanks|World of Warships|Warcraft 3|Age of Empires|Age of Empires 2|Civilization 6~Civ 6|Starcraft|Starcraft 2',
    'Teamfight Tactics~TFT|Smite|Heroes of the Storm|Wild Rift|Mobile Legends|Free Fire|Stumble Guys|Bloons TD 6~BTD6',
    'Hay Day|Runescape|Old School Runescape|Final Fantasy 14|Guild Wars 2|Elder Scrolls Online|Path of Exile|Diablo 3',
    'Monster Hunter World|Monster Hunter Rise|Sea of Thieves|No Mans Sky|Dont Starve Together|Minecraft Java',
    'Minecraft Bedrock Edition|Minecraft Legends|Lego Fortnite|Fortnite Battle Royale|Fortnite Creative|Roblox Bedwars',
    'Grow a Garden|Steal a Brainrot|Fisch|Tower of Hell|Arsenal|Natural Disaster Survival|Piggy|MeepCity|Pet Simulator X',
    'Bee Swarm Simulator|Slap Battles|The Strongest Battlegrounds|Rivals|Evade|Blade Ball|Dead Rails|Brookhaven RP|Bloxburg',
    'Royale High|Gorilla Tag|Rec Room|VRChat|Beat Saber|The Forest|Human Fall Flat|Gang Beasts|Pummel Party|Content Warning',
    'REPO|Peak|Chained Together|Risk of Rain 2|Deep Rock Galactic|Satisfactory|Factorio|Astroneer|Core Keeper|Terraria',
    'Starbound|Stardew Valley|Farming Simulator|Trackmania|SpeedRunners|Brawlhalla|Mortal Kombat 11|Street Fighter 6',
    'Tekken 8|Marvel vs Capcom|Injustice 2|MultiVersus|Chess.com|Lichess|Gartic.io|Draw Something|Words With Friends',
    '8 Ball Pool|Plato|Jackbox Party Pack|Quiplash|Kahoot|Blooket|Gimkit'].join('|'))

  const sounds=['Drum set~drum kit|Drum machine|Snare drum|Bass drum|Floor tom|Tom tom|Cymbals|Crash cymbal|Hi hat|Cowbell|Hand drum',
    'Bongo drums|Congas|Djembe|Tabla|Steel pan|Gong|Triangle|Tambourine|Whistle|Bell|Handbell|Party horn|Horn|Vuvuzela',
    'Air horn|Kazoo|Maracas|Shaker|Electric guitar|Bass guitar|Electric bass|Electric piano|Synthesizer|Keyboard|Piano',
    'Grand piano|Tuba|French horn|Trumpet|Trombone|Saxophone|Alto saxophone|Tenor saxophone|Bagpipes|Accordion|Harmonica',
    'Violin|Clarinet|Flute|Banjo|Acoustic guitar'].join('|')
  include('casual-music easy-party-sound',sounds)
  include('casual-music',['Pianoforte|Upright piano|Baby grand piano|Digital piano|Player piano|Harpsichord|Clavichord|Celesta|Keytar|Organ',
    'Church organ|Hammond organ|Reed organ|Theremin|Ondes Martenot|MIDI keyboard|Sampler|Double bass~upright bass',
    'Viola da gamba|Electric violin|Electric cello|Violin~fiddle|Cello~violoncello|Harp|Concert harp|Lyre|Mandolin|Balalaika',
    'Sitar|Sarod|Veena|Tanpura|Oud|Lute|Theorbo|Kora|Erhu|Guzheng|Pipa|Koto|Shamisen|Dulcimer|Hammered dulcimer|Autoharp',
    'Zither|Bouzouki|Hurdy gurdy|Lap steel guitar|Steel guitar|Pedal steel guitar|Resonator guitar|Twelve string guitar',
    'Spanish guitar|Classical guitar|Baritone guitar|Ukulele~uke|Banjo ukulele|Piccolo|Alto flute|Bass flute|Recorder',
    'Tin whistle|Pan flute~panpipes|Shakuhachi|Ocarina|Penny whistle|Soprano saxophone|Baritone saxophone|Bass saxophone',
    'Bass clarinet|Contrabassoon|English horn~cor anglais|Bass trombone|Cornet|Euphonium|Flugelhorn|Sousaphone|Baritone horn',
    'Bugle|Mellophone|Bassoon|Oboe|Didgeridoo|Shofar|Melodica|Jaw harp|Harmonium|Bandoneon|Celeste|Vibraphone|Marimba',
    'Xylophone|Glockenspiel|Chimes|Tubular bells|Timpani~kettledrums|Cajon|Wood block|Claves|Guiro|Taiko|Castanets|Rainstick',
    'Handpan|Steel tongue drum|Bodhran|Darbuka|Talking drum|Electronic drums|Kick drum|Dhol|Kalimba~thumb piano'].join('|'))
  include('easy-party-sound',['DJ booth|Sound system|Subwoofer|Stereo system|Boom box|Bluetooth speaker|Loudspeaker|Megaphone|Speaker system',
    'Karaoke machine|Amplifier|Live music|Live band|Screaming|Shouting|Kids screaming|Applause|Cheering|Dancers|Stomping',
    'Jumping|Dancing feet|Firework|Firecrackers|Popping balloon|Balloon pop|Party poppers|Confetti popper|Popping champagne',
    'Cork|Bottle breaking|Glasses clinking|Clinking glasses|Door slamming|Fire alarm|Smoke alarm|Alarm|Siren|TV|Game',
    'Barking dog|People talking|People laughing|Crowd cheering|Phone ringing|Loud music'].join('|'))
  include('casual-party-supplies',['Birthday banner|Happy birthday banner|Party decorations|Helium balloons|Balloon arch|Number balloons|Foil balloons',
    'Paper lanterns|Fairy lights|Streamers|Birthday sign|Centerpieces|Table decorations|Plastic tablecloth|Party favors',
    'Favor bags|Treat bags|Loot bags|Goodies|Gift boxes|Birthday cards|Birthday presents|Birthday hats|Party blowers',
    'Party poppers|Party horns|Confetti cannon|Karaoke machine|Bluetooth speaker|Music player|Playlist|Photo booth props',
    'Props|Crowns|Costumes|Face paint|Games|Playing cards|Board games|Pin the tail on the donkey|Bounce house|Bouncy castle',
    'Ice cream cake|Cake pops|Chocolate cake|Cake topper|Cake candles|Birthday candles|Cake plates|Dessert plates',
    'Disposable plates|Plastic cups|Paper cups|Red cups|Party cups|Plastic forks|Plastic utensils|Plastic spoons',
    'Serving spoon|Serving tray|Fruit tray|Veggie tray|Snack bowls|Punch bowl|Food table|Drinks table|Juice boxes',
    'Water bottles|Lemonade|Fruit punch|Soft drinks|Bottled water|Iced tea|Coke|Pepsi|Sprite|Cooler|Ice cubes|Popcorn',
    'Pretzels|Crisps|Potato chips|Tortilla chips|Salsa|Nuts|Cheese|Crackers|Candy bowl|Candy bags|Gummy bears|Marshmallows',
    'Lollipops|Chocolate bars|Donuts|Fruit salad|Chicken wings|Burgers|Fries|Pizza slices|Hot dogs|Party snacks|Goody bag',
    'Disco lights'].join('|'))
  include('casual-costumes',['Pumpkin head|Jack Skellington|Sally|Corpse bride|Zombie bride|Bride of Frankenstein|Frankenstein monster|Dracula',
    'Count Dracula|Vampire bat|Vampire hunter|Witch doctor|Wicked witch|Good witch|Black witch|Witch hat|Ghostbuster',
    'Ghostbusters|Casper|Sheet ghost|Scary clown|Evil clown|Killer clown|Zombie clown|Circus clown|Mime|Joker|Harlequin',
    'Grim Reaper~death|Skeleton bride|Skeleton pirate|Skeleton king|Grave digger|Gravedigger|Creepy doll|Haunted doll',
    'Voodoo doll|Annabelle|Demon|Devil girl|Fallen angel|Dark angel|Goth|Goth girl|Monster|Sea monster|Loch Ness monster',
    'Bigfoot|Yeti|Troll|Ogre|Goblin|Goblin king|Orc|Werecat|Black widow|Spider|Spider web|Moth|Butterfly|Bee keeper',
    'Bumblebee|Ladybug|Cheshire cat|Catwoman|Batgirl|Supergirl|Wonder Woman|Flash~the flash|Aquaman|Green Lantern',
    'Black Panther|Robin|Captain Marvel|Loki|Thanos|Doctor Strange|Venom|Hawkeye|Wanda|Scarlet Witch|Indiana Jones',
    'James Bond|Sherlock Holmes|Jack Sparrow|Captain Hook|Peter Pan|Tinker Bell|Robin Hood|Zorro|King Arthur|Vampire queen',
    'Queen of hearts|Alice in Wonderland|Little Red Riding Hood~red riding hood|Dorothy|Tin Man|Cowardly Lion',
    'Wicked Witch of the West|Mad Hatter|White Rabbit|Pinocchio|Shrek|Fiona|Minion|Gru|SpongeBob|Patrick Star|Scooby Doo',
    'Shaggy|Velma|Daphne|Mickey Mouse|Minnie Mouse|Donald Duck|Winnie the Pooh|Buzz Lightyear|Woody|Jessie|Snow White',
    'Cinderella|Sleeping Beauty|Rapunzel|Belle|Ariel|Jasmine|Moana|Anna|Olaf|Princess Peach|Yoshi|Link|Zelda|Ash Ketchum',
    'Charizard|Steve|Minecraft creeper|Master Chief|Darth Maul|Yoda|Baby Yoda|Mandalorian|Princess Leia|Jedi|Luke Skywalker',
    'Hermione|Ron Weasley|Voldemort|Gandalf|Legolas|Wednesday|Morticia Addams|Gomez Addams|Cousin It|Jason Voorhees',
    'Leatherface|Jigsaw|Slenderman|The Nun|M3GAN|Scream mask|Ghost face|Hockey player|Basketball player|Soccer player',
    'Race car driver|Referee|Pilot|Sailor|Lifeguard|Construction worker|Chef|Doctor|Surgeon|Dentist|Teacher|Scientist',
    'Rock star|Pop star|Elvis|Taylor Swift|Michael Jackson|Hippie|Disco ball|Flapper|Bride|Groom|Biker|Gangster|Prisoner',
    'Convict|Robber|Burglar|Thief|Bandit|Roman soldier|Gladiator|Spartan|Samurai|Karate kid|Sumo wrestler|Boxer|Wrestler',
    'Wizard|Sorcerer|Witch princess|Fairy princess|Unicorn|Panda|Cow|Frog|Gorilla|Monkey|Chicken|Penguin|Elephant|Giraffe',
    'Zebra|Fox|Wolf|Hedgehog|Fish|Lobster|Octopus|Turtle|Snail|Red panda|Carrot|Strawberry|Pineapple|Pizza|Pizza slice',
    'Hamburger|French fries|Avocado|Egg|Bacon|Peanut butter and jelly|Inflatable dinosaur|T rex|Traffic cone|Crayon',
    'Playing card|Rubiks cube'].join('|'))
  include('easy-school-subjects',['English language arts~ELA|Language|Language arts|English literature|British literature|American literature',
    'World literature|Grammar|Handwriting|Penmanship|Phonics|Vocabulary|Essay writing|Speech|Speech and debate',
    'Creative writing|Drama class|Theatre arts|Performing arts|Visual arts|Fine arts|Art history|Band|Orchestra|Choir|Guitar',
    'Piano|Music appreciation|Music production|Drawing|Painting|Pottery|Printmaking|Animation|Digital art|Graphic arts',
    'Media studies|Film studies|Video production|Yearbook|Newspaper|Health education|PE~physical education|Sports|Swimming',
    'Weightlifting|Fitness|Dance|Home ec|Food technology|Culinary arts|Baking|Sewing|Textiles|Carpentry|Auto shop|Wood shop',
    'Manufacturing|Welding|Design and technology|Environmental studies|Life science|Physical science|General science',
    'Earth and space science|Geography|World geography|Human geography|Geology|Meteorology|Oceanography|Ecology|Genetics',
    'Biochemistry|Microbiology|Forensic science|Physiology|Computer programming|IT|Web design|Electronics|Game design',
    'Keyboarding|Typing|Data science|Artificial intelligence|Cybersecurity|Computer applications|Business studies',
    'Entrepreneurship|Management|Financial literacy|Macroeconomics|Microeconomics|World religions|Social science',
    'Political science|American history|European history|Ancient history|Modern history|US government|Anthropology',
    'Criminal justice|African American history|Algebra 1~Algebra one|Algebra 2~Algebra two|Prealgebra|Linear algebra',
    'Number theory|Probability|Applied math|Advanced math|Discrete math|Maths|Differential equations|Calculus AB|Calculus BC',
    'Pre calc|French language|ESL|Korean|Hebrew|Hindi|Urdu|Portuguese|Swedish|Greek|Dutch|Vietnamese|Polish|German language',
    'Mandarin Chinese|American Sign Language~ASL|Classics'].join('|'))
  include('easy-dream-job',['Pro athlete|Professional soccer player|NFL player|NBA player|Rapper|Pop singer|Movie actor|Film director|Actress',
    'TV star|Voice actor|Comedian|Content creator|Video game tester|Game designer|Game streamer|Pro gamer|Esports player',
    'Vlogger|Ballet dancer|Rock singer|Pianist|Guitarist|Drummer|DJ|Magician|Princess|Superhero|Ninja|Pirate|Explorer',
    'Fire fighter|Paramedic|EMT|Detective|Policewoman|Police man|Sheriff|FBI agent|Secret agent|Military pilot|Airline pilot',
    'Fighter pilot|Racecar driver|Train conductor|Taxi driver|Delivery driver|Mailman|Postal worker|Architect|Civil engineer',
    'Mechanical engineer|Electrical engineer|Computer engineer|Aerospace engineer|Astronaut|Mathematician|Chemist|Biologist',
    'Physicist|Wildlife biologist|Botanist|Inventor|Scientist|Space scientist|Doctor of medicine|Pediatrician|Cardiologist',
    'Neurosurgeon|Orthodontist|Pharmacist|Optometrist|Medical assistant|Physical therapist|Animal doctor|Vet tech',
    'Animal rescuer|Dog trainer|Horse trainer|Zoo keeper|Park ranger|Fisherman|Construction worker|Welder|Car designer',
    'Car mechanic|Gardener|Fashion model|Makeup artist|Illustrator|Cartoonist|Graphic designer|Interior designer|Book author',
    'Novelist|Poet|Editor|Librarian|News anchor|TV presenter|Coach|Principal|Math teacher|Science teacher|Art teacher',
    'Preschool teacher|Kindergarten teacher|Camp counselor|Pastry chef|Cook|Pizza chef|Restaurant owner|Businessman',
    'Businesswoman|Store owner|Real estate agent|Banker|Politician|Law enforcement officer|Judge|Prime minister|Marine',
    'Sailor|Scuba diver|Diver|Surfer|Skier|Snowboarder|Race horse jockey|Olympian'].join('|'))
  include('easy-superpowers',['Flying powers|Superhuman strength|Superhuman speed|Super intelligence|Super agility|Super hearing|Super sight',
    'Super senses|Super stamina|Super endurance|Super jumping|Super breath|Super flexibility|Super durability',
    'Invisibility powers|Turn invisible|Being invisible|Reading minds|Control minds|Mind reader|Talking to animals',
    'Animal communication|Transform into animals|Turn into animals|Control animals|Time stop|Stopping time|Pause time',
    'Rewind time|Travel through time|Control time|Time freeze|Speed up time|Slow down time|See the future|Future sight',
    'Clairvoyance|Predicting the future|Telekinetic powers|Moving objects with your mind|Move things with my mind|Levitation',
    'Floating|Telepathy|Teleport|Teleporting|Portals|Portal making|Wall climbing|Climbing walls|Phase through walls',
    'Walk through walls|Walk on water|Breathe underwater|Swimming underwater|Super swimming|Control water|Control fire',
    'Fire powers|Shoot fire|Fire breathing|Fireballs|Fire manipulation|Pyrokinesis|Ice powers|Freeze things|Freeze breath',
    'Ice manipulation|Cryokinesis|Laser vision|Heat rays|Shoot lasers|Energy manipulation|Electric powers|Shoot lightning',
    'Lightning powers|Control lightning|Control the weather|Wind control|Earth control|Air control|Nature powers',
    'Control plants|Metal control|Magnetism|Gravity manipulation|Control gravity|Force fields|Shield|Energy shield',
    'Healing powers|Heal people|Self healing|Instant healing|Healing factor|Never die|Eternal life|Eternal youth',
    'Indestructibility|Bulletproof|Shapeshift|Transformation|Size manipulation|Grow bigger|Shrink|Duplication|Clone myself',
    'Cloning yourself|Camouflage|Stretch|Elastic limbs|Bending reality|Reality manipulation|Mind manipulation',
    'Memory manipulation|Illusions|Dream manipulation|Astral projection|Super luck|Power mimicry|Steal powers|Copy abilities',
    'Teleport objects|Summoning|Create anything|Make things appear|Wish granting|Infinite wishes|All powers|Every power',
    'Omniscience|Speak every language|Speak all languages'].join('|'))

  const lights=['Flashlight~flash light|Torch~electric torch|Pocket flashlight|Keychain flashlight|Hand crank flashlight',
    'Rechargeable flashlight|Emergency flashlight|Phone flashlight|Cell phone flashlight|Smartphone flashlight|Phone light',
    'Mobile phone|Cellphone|Smart phone|Screen|Computer screen|Laptop screen|Tablet screen|iPhone|iPad|Apple watch|Camera',
    'Digital camera|Watch light|Smart watch|LED flashlight|Battery powered lantern|Camp lantern|Camping lantern',
    'Solar lantern|Rechargeable lantern|Emergency lantern|Electric lantern|Battery operated lamp|Battery operated light',
    'Battery powered flashlight|Battery lamp|Head torch|Head light|Helmet light|Reading light|Book light|Clip on light',
    'Nightlight|Solar lamp|Solar powered light|Solar garden light|Bike headlight|Bicycle light|LED lamp|LED light|LED lights',
    'LED strip lights|Strip lights|Fairy lights|String lights|Christmas lights|Emergency lamp|Work light|Portable light',
    'Portable lamp|Desk lamp|Ring light|Light up toy|Laser pointer|Keychain light'].join('|')
  include('easy-power-went-out easy-no-batteries',lights)
  include('easy-power-went-out',['Glow sticks|Lightstick|Firefly|Fireflies|Sparklers|Fireworks|Camp fire|Open flame|Bonfire|Fire pit|Fireplace|Wood stove',
    'Gas stove|Gas burner|Gas lamp|Propane lantern|Gas lantern|Gasoline generator|Backup generator|Portable generator',
    'Battery backup|Portable power station|UPS|Emergency exit sign|Power inverter|Car battery|Car lights|Car headlights',
    'Vehicle headlights|Motorcycle headlights|Oil lantern|Hurricane lantern|Hurricane lamp|Kerosene lantern|Paraffin lamp',
    'Matches|Matchstick|Match flame|Cigarette lighter|Zippo|Butane lighter|Flare|Road flare|Signal flare|Fire torch',
    'Flaming torch|Tealight|Tea light candle|Candlelight|Candlestick|Scented candle|Birthday candle|Wax candle|Pillar candle',
    'Candelabra|Daylight|Sunshine|Natural light|Skylight|Starlight|Stars|Full moon|Lightning|Streetlight|Neighbor’s house',
    'Glow in the dark stickers|Glow tape|Solar panels|Lanterns|Outdoor lights'].join('|'))
  include('easy-no-batteries',['Smartphone|Tablet computer|Gaming laptop|Wireless mouse|Bluetooth mouse|Wireless keyboard|Wireless controller',
    'Xbox controller|PS5 controller|PlayStation controller|Joy Con|Nintendo DS|Nintendo 3DS|Gameboy advance',
    'Handheld game console|PS Vita|Nintendo Switch Lite|Portable DVD player|iPod|MP3 player|Walkman|Headset|Wireless earbuds',
    'Airpods case|Bluetooth headphones|Wireless headphones|Hearing aid|Bluetooth speaker|Portable speaker|Portable radio',
    'Boombox|Two way radio|TV remote|Remote control car|RC plane|Toy train|Toy robot|Toy truck|Remote controlled helicopter',
    'Model airplane|Drone controller|Robot dog|Tamagotchi|Electric toothbrush|Water flosser|Electric shaver|Hair clippers',
    'Beard trimmer|Electric razor|Massage gun|Blood pressure monitor|Digital thermometer|Digital scales|Bathroom scale',
    'Kitchen scale|Glucose meter|Insulin pump|Heart monitor|Pedometer|Fitness band|Fitbit|Digital watch|Wall clock|Timer',
    'Kitchen timer|Stopwatch|Wireless doorbell|Security camera|Video doorbell|Smoke alarm|Carbon monoxide detector',
    'Smart lock|Car keys|Key fob|Car remote|Cordless phone|Portable printer|Wireless microphone|GoPro|DSLR|GPS tracker',
    'AirTag|Ebook reader|Laptop battery|Chromebook|Macbook|Portable charger|Power tool|Cordless drill|Electric screwdriver',
    'Cordless vacuum|Robot vacuum|Roomba|Leaf blower|Lawn mower|Hedge trimmer|E bike|Electric motorcycle|Electric scooter',
    'Scooter|Electric skateboard|Hoverboard|Golf cart|Tesla|Hybrid car|Truck|Motorcycle|Boat|Submarine',
    'Electric guitar with active pickups'].join('|'))
  include('easy-shapes',['Line|Line segment|Ray|Angle|Right angle|Arc|Sector|Circular sector|Quarter circle|Half circle|Oval|Ellipsoid|Ovoid',
    'Annulus|Kite|Diamond|Arrowhead|Chevron|Cross|Plus sign|Minus sign|Five pointed star|Six pointed star|Pentagon',
    'Regular pentagon|Irregular pentagon|Regular hexagon|Regular octagon|Septagon|Enneagon|Hendecagon|Undecagon|Duodecagon',
    'Tridecagon|Tetradecagon|Pentadecagon|Hexadecagon|Heptadecagon|Octadecagon|Nonadecagon|Icosagon|Regular polygon',
    'Irregular polygon|Concave polygon|Convex polygon|Right triangle|Right angled triangle|Isosceles right triangle',
    'Equiangular triangle|Obtuse angled triangle|Acute angled triangle|Isosceles trapezoid|Right trapezoid|Rhomboid',
    'Trapezium|Oblong|Deltoid|Parabola|Hyperbola|Spiral|Helix|Hemisphere|Spheroid|Triangular pyramid|Square based pyramid',
    'Pentagonal pyramid|Hexagonal pyramid|Octagonal pyramid|Frustum|Rectangular pyramid|Rectangular solid',
    'Right circular cone|Elliptic cone|Circular cylinder|Prism|Square prism|Pentagonal prism|Hexagonal prism|Octagonal prism',
    'Parallelepiped|Polyhedron|Hexahedron|Octahedron|Dodecahedron|Icosahedron|Tetrahedron|Platonic solid',
    'Triangular based pyramid|Truncated cone|Truncated pyramid|Capsule|Donut~doughnut|Crescent moon|Heart shape|Star shape'].join('|'))
  include('easy-smells',['Fresh bread|Freshly baked bread|Fresh cookies|Cinnamon rolls|Coffee beans|Ground coffee|Fresh coffee|Espresso|Tea',
    'Fresh mint|Peppermint oil|Essential oils|Eucalyptus|Lemon juice|Orange peel|Citrus|Pineapple|Mango|Passion fruit',
    'Vanilla extract|Chocolate cake|Peanut butter|Garlic bread|Crushed garlic|Raw garlic|Garlic powder|Raw onion',
    'Fried onions|Spring onions|Cabbage|Cooked cabbage|Brussels sprouts|Broccoli|Cauliflower|Kimchi|Sauerkraut|Pickles',
    'Mustard|Horseradish|Wasabi|Hot sauce|Soy sauce|Fish sauce|Spicy food|Curry powder|Cumin|Cloves|Cardamom|Rosemary|Thyme',
    'Cilantro|Oregano|Nutmeg|Seafood|Raw fish|Rotten fish|Sardines|Anchovies|Fried chicken|Grilled meat|Hamburger',
    'French fries|Bacon grease|Burnt popcorn|Burnt food|Burning rubber|Burning plastic|Wood smoke|Campfire|Fireplace|Cigar',
    'Cigarette smoke|Tobacco|Weed|Cannabis|Marijuana|Diesel|Fuel|Natural gas|Exhaust fumes|Sulphur|Hydrogen sulfide|Chlorine',
    'Swimming pool|Bleach|Acetone|Nail polish remover|Paint thinner|Spray paint|Permanent marker|Sharpie|Glue|Super glue',
    'Rubber|Leather|New car|Fresh paint|Cleaning products|Detergent|Laundry detergent|Fabric softener|Air freshener',
    'Room spray|Hairspray|Shaving cream|Body spray|Aftershave|Scented candle|Scented soap|Bath bomb|Lip balm|Hand sanitizer',
    'Rubbing alcohol|Roses|Lilies|Jasmine|Lavender flowers|Freshly cut grass|Rain|Wet dirt|Pine tree|Wet grass|Wet socks',
    'Dirty socks|Stinky shoes|Dirty laundry|Bad breath|Armpit|Skunk spray|Litter box|Dog breath|Cat pee|Dog pee|Dirty diaper',
    'Toilet|Public bathroom|Feces|Cow dung|Farm|Rotten food|Spoiled milk|Sour milk|Spoiled meat|Rotten meat|Dead animal',
    'Rotting garbage|Trash can|Dumpster|Sewer|Drain|Compost bin|Mildew|Vomit'].join('|'))
  include('casual-pizza',['Basil|Ham|Beef|Lamb|Duck|Egg|Eggs|Fig|Figs|Dill|Pesto|Bacon|Prawn|Clam|Tuna|Kale|Chili|Corn|Olive|Onion|Steak|Pear',
    'Apple|Pine nuts|Ricotta|Brie|Feta|Sage|Honey|Tofu|Chard|Squid|Lox|Caper|Leek|Date|Salt'].join('|'))
  include('casual-kitchen',['Fork|Bowl|Mixer|Knife|Tongs|Wok|Pan|Pot|Peel|Tray|Mug|Cup|Stove|Oven|Spoon|Grill|Whisk|Rack|Timer|Brush|Scale|Sieve',
    'Mill|Shears|Dish|Scoop|Fryer|Ricer|Press|Cloth|Towel|Glove|Mitt|Torch|Foil|Mold|Mould|Spork|Blade|Scrub brush'].join('|'))
  include('casual-art-supplies',['Chalk|Crayon|Charcoal|Paintbrush|Watercolour|Watercolours|Acrylics|Gouache|Graphite|Pastels|Tempera|Pens|Pencils|Ink',
    'Inks|Stamps|Sponges|Markers|Quill|Feathers|Toothpick|Brush|Fingers|Hands|Marker|Stick|Fingerpaint|Stylus|Airbrush',
    'Stencils|Food dye|Dyes|Pigment|Pigments|Sand|Clay|Wax|Coffee|Tea|Mud|Chalkboard chalk|Matchstick'].join('|'))
  include('easy-safari',['Gnu|Ape|Bird|Toad|Frog|Bee|Ant|Fly|Tick|Slug|Worm|Rat|Mouse|Crane|Kite|Dove|Duck|Goose|Stork|Heron|Swift|Crow|Eagle|Owl',
    'Hawk|Bat|Mole|Hare|Viper|Cobra|Agama|Skink|Gecko|Ibis|Boar|Pup|Lion cub|Cub|Calf|Kudu|Eland|Nyala|Topi|Oryx'].join('|'))
  include('easy-flying-animals easy-wings casual-backyard-birds',['Kite|Loon|Duck|Jay|Gull|Wren|Crow|Owl|Swift|Goose|Raven|Finch|Heron|Dove|Kestrel|Cowbird|Catbird|Redpoll|Waxwing',
    'Flycatcher|Flicker|Mallard|Merlin|Thrush|Vireo|Cuckoo|Tanager|Junco|Osprey|Pigeon|Starling|Sparrow|Oriole|Nuthatch',
    'Warbler|Hummingbird|Grackle|Buzzard|Swallow|Turkey|Woodpecker|Sandpiper|Mockingbird|Killdeer'].join('|'))
  include('easy-flying-animals easy-wings','Bat|Midge|Flea beetle|Gnat|Wasp|Bee|Fly|Moth|Auk|Tern|Stork|Crane|Ibis|Snipe|Swan|Egret|Macaw|Dove|Crow|Pipit|Lark')
  include('easy-reptiles',['Anaconda|Boa|Mamba|Python|Gecko|Alligator|Crocodile|Tortoise|Chameleon|Iguana|Monitor|Cobra|Rattlesnake|Moccasin|Viper',
    'Asp|Krait|Boomslang|Racer|Copperhead|Coachwhip|Kingsnake|Tegu|Agama|Whiptail|Basilisk|Anole|Terrapin|Caiman|Croc|Gator'].join('|'))
  include('easy-freshwater',['Koi|Fry|Newt|Toad|Frog|Bass|Carp|Trout|Pike|Perch|Bream|Roach|Rudd|Dace|Chub|Gar|Eel|Loach|Tench|Fish|Clam|Snail|Slug',
    'Bug|Fly|Gnat|Bee|Wasp|Ant|Moth|Worm|Midge|Snake|Duck|Swan|Goose|Heron|Bird|Crane|Mink|Deer|Bear|Fox|Fawn|Vole|Shrew',
    'Otter|Rat|Mouse|Hare|Mole|Moose'].join('|'))
  include('easy-fruit-bowl',['Apricot|Pear|Peach|Plum|Grape|Kiwi|Lime|Lemon|Yuzu|Melon|Guava|Mango|Prune|Raisin|Date|Fig|Cherry|Berry|Soursop',
    'Sweetsop|Salak|Longan|Feijoa|Acerola|Jujube|Plantain|Physalis|Tamarillo|Cranberry|Bilberry|Blackberry|Lychee|Kaki',
    'Kiwano|Grapefruit|Persimmon|Mirabelle|Satsuma|Loquat|Cantaloupe|Honeydew|Citrus|Mandarin|Pitaya|Pepino|Medlar|Kumquat',
    'Quince|Currant|Jabuticaba|Pawpaw|Pomegranate|Nance|Mamey|Pluot|Açaí|Pitanga|Sapodilla|Langsat|Lucuma|Nashi'].join('|'))
  include('easy-garage',['Van|SUV|Bike|Car|Truck|Drill|Saw|Oil|Gas|Paint|Nail|Bolt|Screw|Nut|Bag|Box|Boxes|Rope|Wood|Metal|Glue|Tape|Rag|Rags',
    'Tools|Tool|Mat|Door|Key|Keys|Lock|Rack|Shelf|Dust|Dirt|Mouse|Rat|Bug|Ant|Roach|Bait|Broom|Brush|Glove|Boots|Light|Lamp',
    'Chair|Table|Bench|Bin|Trash|Can|Cans|Mop|Towel|Wire|Cord|Chain|Tarp|Ball|Bat|Pump|Tire|Wheel|Jack|Part|Sled|Skis|Kayak',
    'Boat|Ski|Tent|Drum|Fuel|Drill bit'].join('|'))
  include('easy-winter',['Jumper|Booties|Tights|Jeans|Sweats|Gilet|Hood|Glove|Furs|Puffer|Parka|Trenchcoat|Overcoat|Peacoat|Poncho|Anorak',
    'Snowsuit|Bodysuit|Leggings|Loungewear|Onesie|Pullover|Sweatshirt|Tracksuit|Sweatpants|Cardigan|Underlayer|Shawl|Wrap',
    'Thermals|Longjohns|Boots|Uggs|Beanie|Toque|Earmuff|Ushanka|Headband|Hoodie|Hooded coat|Beanie hat|Watchcap|Earflaps',
    'Mittens|Neckwear|Scarf|Scarves|Balaclava|Jacket|Sweater|Fleece|Layers|Snood'].join('|'))

  aliases('world-un world-africa world-eu-members easy-asia easy-island-countries easy-passport easy-pacific easy-europe',['Afghanistan~Afghanestan|Armenia~Hayastan|Albania~Shqipëria|Algeria~Al Jazair|Angola~Republic of Angola',
    'Azerbaijan~Azərbaycan|Austria~Republic of Austria|Ethiopia~Ityopiya|Egypt~Misr|Morocco~Maroc|Tunisia~Tunisie',
    'Libya~State of Libya|Cameroon~Cameroun|South Africa~Suid Afrika|Guinea~Guinée|Chad~Tchad|Comoros~Comores',
    'Mauritius~Maurice|Seychelles~Republic of Seychelles|Uganda~Republic of Uganda|Sudan~Republic of Sudan',
    'Senegal~Republic of Senegal|Cape Verde~Cabo Verde|Israel~Yisrael|Iran~Islamic Republic of Iran|Iraq~Republic of Iraq',
    'Oman~Sultanate of Oman|India~Republic of India|United Arab Emirates~Emirates|Saudi Arabia~Kingdom of Saudi Arabia~KSA',
    'Singapore~Singapura|Indonesia~Republic of Indonesia|Philippines~Pilipinas|Maldives~Republic of Maldives',
    'Bahrain~Kingdom of Bahrain|China~Zhongguo|South Korea~Hanguk|Brunei~Brunei Darussalam|Thailand~Kingdom of Thailand',
    'Laos~Lao PDR|Cambodia~Kampuchea|Pakistan~Islamic Republic of Pakistan|Nepal~Federal Democratic Republic of Nepal',
    'Bangladesh~People’s Republic of Bangladesh|Jordan~Hashemite Kingdom of Jordan|Syria~Syrian Arab Republic',
    'Georgia~Sakartvelo|Lebanon~Lebanese Republic|Kuwait~State of Kuwait|Qatar~State of Qatar',
    'Sri Lanka~Democratic Socialist Republic of Sri Lanka|Uzbekistan~Republic of Uzbekistan|Mongolia~Mongol Uls',
    'Fiji~Republic of Fiji|Cuba~Republic of Cuba|Bahamas~Commonwealth of the Bahamas|Dominica~Commonwealth of Dominica',
    'Haiti~Ayiti|Palau~Belau|Samoa~Independent State of Samoa|Iceland~Ísland'].join('|'))
  aliases('world-us-states',['California~Calif|Louisiana~La|Missouri~Mo|New Mexico~N Mex|Oklahoma~Okla|North Dakota~N Dakota|South Dakota~S Dakota',
    'Rhode Island~RI|Tennessee~Tenn|Massachusetts~Commonwealth of Massachusetts|Virginia~Commonwealth of Virginia',
    'Pennsylvania~Commonwealth of Pennsylvania|Kentucky~Commonwealth of Kentucky|Hawaii~Hawaiʻi',
    'Washington~State of Washington|Texas~State of Texas|California~State of California|Illinois~State of Illinois',
    'Arizona~State of Arizona|Florida~State of Florida|Indiana~State of Indiana|Idaho~State of Idaho|Ohio~State of Ohio',
    'Oregon~State of Oregon|Alaska~State of Alaska'].join('|'))
  aliases('world-us-capitals',['Saint Paul~City of Saint Paul|Tallahassee~Tally|Sacramento~City of Sacramento|Santa Fe~City of Santa Fe',
    'Phoenix~City of Phoenix|Denver~City and County of Denver|Honolulu~City and County of Honolulu',
    'Oklahoma City~Oklahoma City OK|Salt Lake City~Salt Lake|Little Rock~Little Rock AR|Lincoln~Lincoln NE',
    'Columbus~Columbus OH|Lansing~Lansing MI|Springfield~Springfield IL|Indianapolis~Indianapolis IN|Richmond~Richmond VA',
    'Nashville~Nashville TN|Madison~Madison WI|Boise~Boise City'].join('|'))

  // Additional answers and aliases for the existing prompts.
  {
    for(const id of ['world-us-states','culture-pixar','science-colors']) {
      for(const row of names(id)) {
        const name=row.split('~')[0]
        if(id==='world-us-states') include(id,name+'~State of '+name+'~'+name+' USA')
        if(id==='culture-pixar') include(id,name+'~Pixar '+name+'~Disney Pixar '+name)
        if(id==='science-colors') include(id,name+'~background: '+name+'~border-color: '+name)
      }
    }
    const capitals='Montgomery AL|Juneau AK|Phoenix AZ|Little Rock AR|Sacramento CA|Denver CO|Hartford CT|Dover DE|Tallahassee FL|Atlanta GA|Honolulu HI|Boise ID|Springfield IL|Indianapolis IN|Des Moines IA|Topeka KS|Frankfort KY|Baton Rouge LA|Augusta ME|Annapolis MD|Boston MA|Lansing MI|Saint Paul MN|Jackson MS|Jefferson City MO|Helena MT|Lincoln NE|Carson City NV|Concord NH|Trenton NJ|Santa Fe NM|Albany NY|Raleigh NC|Bismarck ND|Columbus OH|Oklahoma City OK|Salem OR|Harrisburg PA|Providence RI|Columbia SC|Pierre SD|Nashville TN|Austin TX|Salt Lake City UT|Montpelier VT|Richmond VA|Olympia WA|Charleston WV|Madison WI|Cheyenne WY'
    const states=new Map(names('world-us-states').map(row=>row.split('~')).map(([state,code])=>[code,state]))
    for(const full of capitals.split('|')) {
      const city=full.slice(0,-3), state=states.get(full.slice(-2))
      include('world-us-capitals easy-u-s-cities easy-city-break',city+'~'+full+(state?'~'+city+' '+state:''))
    }
    aliases('easy-great-britain easy-european-capitals easy-city-break','London~London England~London UK~Londres|Cardiff~Caerdydd~Cardiff Wales|Swansea~Abertawe|Newport~Casnewydd|Wrexham~Wrecsam|St Davids~Saint Davids~Tyddewi|St Asaph~Saint Asaph~Llanelwy|Edinburgh~Edinburgh Scotland~Edimburgo|Glasgow~Glasgow Scotland|Manchester~Manchester England|York~York England|Belfast~Belfast Northern Ireland|Dublin~Baile Átha Cliath~Dublin Ireland|Paris~Paris France|Madrid~Madrid Spain|Rome~Rome Italy~Roma|Athens~Athina~Athènes|Brussels~Bruxelles~Brussel|Lisbon~Lisboa~Lisbonne|Berlin~Berlin Germany|Copenhagen~Kobenhavn~Kopenhagen|Vienna~Vienne|Helsinki~Helsingfors|Bern~Berna|Luxembourg City~Ville de Luxembourg|Tirana~Tiranë|Tallinn~Reval|Vilnius~Wilno|Nicosia~Lefkosia~Lefkosa|Valletta~Il Belt Valletta|Reykjavik~Reykjavik Iceland')
    include('easy-canada easy-city-break','Moose Jaw|Estevan|Weyburn|North Battleford|Yorkton|Martensville|Warman|Lloydminster|Selkirk|Portage la Prairie|Steinbach|Winkler|Morden|Dauphin|Flin Flon|Wetaskiwin|Camrose|Chestermere|Cold Lake|Lacombe|Beaumont|Red Deer|Fort St John|Quesnel|Williams Lake|Nelson|Trail|Vernon|Salmon Arm|Duncan|Parksville|Courtenay|Terrace|Cranbrook|Castlegar|Powell River|Langford|Colwood|Pitt Meadows|Port Coquitlam|North Vancouver|Orillia|Stratford|Woodstock|Owen Sound|Belleville|Brockville|Sarnia|Cornwall|Welland|Burlington|Port Colborne|Thorold|Kenora|Timmins|Elliot Lake|Temiskaming Shores|Pembroke|Saint John|Fredericton|Miramichi|Edmundston|Campbellton')
    include('easy-city-break','San Sebastián|Girona|Tarragona|Cádiz|Córdoba|Salamanca|Málaga|Marbella|Bilbao|Toledo|Granada|Seville~Sevilla|Alicante|Palma de Mallorca|Las Palmas|Funchal|Faro|Braga|Coimbra|Évora|Aveiro|Biarritz|Bordeaux|Toulouse|Montpellier|Carcassonne|Lille|Nantes|Avignon|Annecy|Strasbourg|Rouen|Reims|La Rochelle|Cannes|Saint Malo|Dijon|Tours|Metz|Rennes|Colmar|Lyon|Marseille|Nice|Nîmes|Bologna|Pisa|Bergamo|Turin~Torino|Florence~Firenze|Genoa~Genova|Verona|Palermo|Catania|Siena|Bari|Rimini|Parma|Trieste|Lucca|Lecce|Ravenna|Modena|Salerno|Sorrento|Padua~Padova|Naples~Napoli|Dresden|Bremen|Hannover|Leipzig|Heidelberg|Düsseldorf|Mainz|Aachen|Nuremberg~Nürnberg|Freiburg|Stuttgart|Bonn|Lübeck|Salzburg|Graz|Innsbruck|Lausanne|Bern|Basel|Lucerne|Lugano|Ghent|Antwerp|Bruges|Utrecht|Rotterdam|Delft|Haarlem|Maastricht|Groningen|Leiden|Gdańsk|Wrocław|Poznań|Brno|Karlovy Vary|Košice|Split|Zadar|Dubrovnik|Pula|Mostar|Kotor|Ohrid|Cluj Napoca|Brașov|Varna|Plovdiv|Thessaloniki|Heraklion|Chania|Patras|Izmir|Bodrum|Antalya|Bursa|Trabzon|Bergen|Tromsø|Trondheim|Stavanger|Uppsala|Gothenburg|Malmö|Turku|Tampere|Aarhus|Odense|Cork|Kilkenny|Galway|Limerick|Waterford|Derry|Dunedin|Christchurch|Rotorua|Hamilton|Tauranga|Wellington|Gold Coast|Hobart|Cairns|Darwin|Launceston|Townsville|Wollongong|Geelong|Nagoya|Sapporo|Nagasaki|Hiroshima|Kanazawa|Kobe|Yokohama|Fukuoka|Nara|Sendai|Hakodate|Okinawa City|Incheon|Daegu|Jeju City|Suwon|Kaohsiung|Tainan|Taichung|Hangzhou|Chengdu|Guilin|Chongqing|Shenzhen|Guangzhou|Suzhou|Kunming|Qingdao|Harbin|Nanjing|Xiamen|Luang Prabang|Siem Reap|Da Nang|Hue|Hoi An|Nha Trang|Chiang Rai|Pattaya|Udon Thani|Surabaya|Bandung|Yogyakarta|Denpasar|Udaipur|Jodhpur|Agra|Varanasi|Goa Velha|Kochi|Amritsar|Jaipur|Mysore|Shimla|Kandy|Galle|Pokhara|Zanzibar City|Mombasa|Arusha|Kigali|Dakar|Accra|Durban|Pretoria|Gqeberha|Luxor|Aswan|Hurghada|Sharm El Sheikh|Tangier|Agadir|Fez|Essaouira|Marrakesh|Casablanca|Lima|Cusco|Arequipa|Cartagena|Medellín|Cali|Quito|Guayaquil|Salvador|Fortaleza|Recife|Curitiba|Florianópolis|Porto Alegre|Manaus|Valparaíso|Mendoza|Ushuaia|Bariloche|Córdoba|Oaxaca|Guanajuato|Puebla|Cancún|Mérida|Tulum|Playa del Carmen|Mazatlán|Cabo San Lucas|Puerto Vallarta|Belize City|Nassau|Montego Bay|Punta Cana|Willemstad|Oranjestad')
    include('easy-world-landmarks easy-photography','London Bridge|Borough Market|Piccadilly Circus|St Pauls Cathedral|The Shard|White Cliffs of Dover|Roman Baths|Windsor Castle|Giant’s Causeway|Cliffs of Moher|Blarney Castle|Loch Ness|Neuschwanstein Castle|Reichstag|Berlin Cathedral|Cologne Cathedral|Miniatur Wunderland|Brandenburg Gate|Atomium|Manneken Pis|Canals of Amsterdam|Anne Frank House|Rijksmuseum|Mont Saint Michel|Sacre Coeur|Pont du Gard|Dune of Pilat|Palace of the Popes|Moulin Rouge|Notre Dame Cathedral|Museum of Orsay~Musee d Orsay|Pont Neuf|Place de la Concorde|Luxembourg Gardens|Park Guell|Casa Batllo|La Rambla|Plaza Mayor|Prado Museum|Royal Palace of Madrid|Guggenheim Bilbao|Belem Tower|Pena Palace|Rialto Bridge|Bridge of Sighs|Grand Canal|Spanish Steps|Roman Forum|St Marks Basilica|St Marks Square|Piazza Navona|Ponte Vecchio|Uffizi Gallery|Florence Cathedral|Duomo di Milano|Mount Vesuvius|Blue Grotto|Pompeii|Leaning Tower~Pisa Tower|Charles Bridge|Prague Castle|Schonbrunn Palace|Fishermans Bastion|Hungarian Parliament Building|Blue Mosque|Galata Tower|Grand Bazaar|Temple of Artemis|Delphi|Meteora|Blue Lagoon|Geysir|Trolltunga|Table Mountain|Robben Island|Karnak Temple|Abu Simbel|Luxor Temple|Temple of Heaven|Summer Palace|Oriental Pearl Tower|Terracotta Warriors|Potala Palace|Fushimi Inari Shrine|Shibuya Crossing|Osaka Castle|Himeji Castle|Tokyo Skytree|Kinkaku ji|Senso ji|Gyeongbokgung Palace|Marina Bay Sands|Merlion|Gardens by the Bay|Batu Caves|Wat Arun|Wat Pho|Grand Palace|Tanah Lot|Borobudur|Red Fort|Hawa Mahal|Lotus Temple|Golden Temple|Gateway of India|Sigiriya|Sheikh Zayed Grand Mosque|Palm Jumeirah|Burj Al Arab|Sydney Harbour Bridge|Twelve Apostles|Milford Sound|Sky Tower|Lake Louise|Banff National Park|Chichen Itza|Tulum Ruins|Teotihuacan|Sugarloaf Mountain|Copacabana Beach|Christ the Redeemer Statue|Perito Moreno Glacier|Torres del Paine|Angel Falls|Iguazu Falls|Hollywood Walk of Fame|Santa Monica Pier|Venice Beach|Golden Gate Park|Alcatraz Island|Lombard Street|Fishermans Wharf|Pike Place Market|Mount Rainier|Old Faithful|Half Dome|Yosemite Falls|Delicate Arch|Monument Valley|Horseshoe Bend|Antelope Canyon|Zion National Park|Lake Tahoe|Gateway Arch|Cloud Gate~The Bean|Willis Tower|Navy Pier|Freedom Trail|Fenway Park|Metropolitan Museum of Art~The Met|Rockefeller Center|Grand Central Terminal|High Line|One World Trade Center|Wall Street|Broadway|Madison Square Garden|Independence Hall|Capitol Building|Arlington National Cemetery|National Mall|French Quarter|Bourbon Street|South Beach|Pearl Harbor|Diamond Head')
    include('easy-islands','Manhattan Island~Manhattan|Staten Island|Roosevelt Island|Ellis Island|Liberty Island|Governors Island|Randalls Island|Shelter Island|Block Island|Mount Desert Island|Kiawah Island|Tybee Island|Hilton Head Island|Jekyll Island|Sanibel|Captiva|Key Largo|Key West|Marco Island|Amelia Island|Galveston Island|South Padre Island|Mackinac Island|Isle Royale|Whidbey Island|San Juan Island|Orcas Island|Bainbridge Island|Vashon Island|Catalina Island|Santa Cruz Island|Kodiak Island|Unalaska|Kauai|Lanai|Molokai|Niihau|Kahoolawe|Hawaii Island~Big Island of Hawaii|Cape Breton Island|Anticosti Island|Manitoulin Island|Victoria Island|Ellesmere Island|Devon Island|Salt Spring Island|Sable Island|Grand Bahama|New Providence|Eleuthera|Great Exuma|Aruba|Curacao|Bonaire|Tortola|Virgin Gorda|St Croix|St Thomas|St John|Saint Martin|Basse Terre|Grande Terre|Nevis|Saint Kitts|Barbuda|Anguilla|Roatan|Cozumel|Isla Mujeres|Santa Catalina|Fernando de Noronha|Isla Grande de Tierra del Fuego|Isle of Mull|Isle of Arran|Islay|Jura|Anglesey|Lundy|Portland Island|Texel|Gotland|Oland|Bornholm|Funen|Spitsbergen|Madeira|Sao Miguel|Terceira|Pico|Faial|La Palma|El Hierro|La Gomera|Lanzarote|Fuerteventura|Gran Canaria|Formentera|Elba|Capri|Ischia|Procida|Lipari|Lido|Murano|Gozo|Comino|Corfu|Lefkada|Zakynthos|Kefalonia|Kos|Lesbos|Naxos|Paros|Milos|Ios|Samos|Hydra|Phuket|Ko Samui|Koh Tao|Ko Phi Phi Don|Langkawi|Penang Island|Lombok|Flores|Komodo|Sumbawa|Sulawesi|Timor|Bintan|Batam|Palawan|Boracay|Cebu|Mindoro|Bohol|Leyte|Samar|Negros|Jeju|Hainan|Lantau Island|Hong Kong Island|Iwo Jima|Okinawa|Tsushima|Saipan|Tinian|Rota|Bora Bora|Moorea|Viti Levu|Vanua Levu|Rarotonga|Upolu|Savaii|Efate|Kangaroo Island|Rottnest Island|Phillip Island|Stewart Island|Waiheke Island')
    include('easy-rivers','Youghiogheny|Allegheny|Monongahela|Schuylkill|Lehigh|Juniata|New River|Great Miami|Little Miami|Wabash|Maumee|Fox River|Rock River|Des Plaines|Kankakee|Illinois River|St Croix|Des Moines|Cedar River|Red River of the North|James River|Roanoke|Cape Fear|Neuse|Catawba|Pee Dee|Santee|Savannah River|Chattahoochee|Flint River|Apalachicola|St Johns|Suwannee|Tombigbee|Mobile River|Alabama River|Cumberland River|Tennessee River|Green River|White River|Buffalo River|Osage|Platte|North Platte|South Platte|Niobrara|Republican River|Canadian River|Brazos|Trinity River|Pecos|Gila|Salt River|Virgin River|San Juan River|San Joaquin|Russian River|American River|Klamath|Rogue River|Deschutes|Yakima|Spokane River|Skagit|Snohomish|Skeena|Bow River|Peace River|Slave River|Churchill River|Ottawa River|Saguenay|Saint John River|Rio Negro|Tapajos|Xingu|Madeira|Magdalena|Cauca|Guayas|Urubamba|Paraguay River|Uruguay River|Douro|Guadalquivir|Garonne|Dordogne|Saone|Moselle|Neckar|Main River|Isar|Spree|Weser|Meuse|Scheldt|Sava|Drava|Tisza|Morava|Prut|Dniester|Donets|Oka|Kama|Neva|Pechora|Angara|Irtysh|Ishim|Amur|Ussuri|Yalu|Han River|Pearl River|Min River|Wei River|Salween|Chao Phraya|Tonle Sap River|Yamuna|Godavari|Krishna River|Narmada|Kaveri|Ravi|Chenab|Jhelum|Sutlej|Kabul River|Jordan River|Orange River|Vaal|Okavango|Luangwa|Kafue|Kasai|Ubangi|Benue|Volta|Gambia River|Tana River|Mara River|Omo|Murrumbidgee|Lachlan River|Yarra River|Brisbane River|Waikato|Clutha')

    const aquarium='Blacktip reef shark|Whitetip reef shark|Grey reef shark|Oceanic whitetip shark|Spotted wobbegong|Leopard shark|Zebra shark|Spinner shark|Silky shark|Sandbar shark|Grey nurse shark|Port Jackson shark|Brownbanded bamboo shark|Epaulette shark|Spiny dogfish|Scalloped hammerhead|Great hammerhead|Bonnethead shark|Bluntnose sixgill shark|Reef manta ray|Giant oceanic manta ray|Spotted eagle ray|Cownose ray|Bat ray|Southern stingray|Bluespotted ribbontail ray|Thornback skate|Giant guitarfish|Red lionfish|Royal gramma|Blue chromis|Green chromis|Sergeant major|Emperor angelfish|Queen angelfish|Regal angelfish|Flame angelfish|Powder blue tang|Achilles tang|Yellow tang|Sailfin tang|Palette surgeonfish|Moorish idol|Ocellaris clownfish|Maroon clownfish|Tomato clownfish|Mandarin dragonet|Firefish|Cleaner wrasse|Humphead wrasse|Yellowtail snapper|Red snapper|Goliath grouper|Coral trout|Dragon moray|Green moray|Snowflake moray|Ribbon eel|Spotted garden eel|Weedy sea dragon|Pygmy seahorse|Lined seahorse|Dwarf seahorse|Giant Pacific octopus|Day octopus|Coconut octopus|Flamboyant cuttlefish|Bobtail squid|Reef squid|Moon jelly|Fried egg jellyfish|Sea nettle|Upside down jellyfish|Purple sea urchin|Crown of thorns starfish|Sunflower sea star|Chocolate chip starfish|Giant isopod|Decorator crab|Arrow crab|Dungeness crab|Blue swimmer crab|Red king crab|Stone crab|Sally Lightfoot crab|Peacock mantis shrimp|Cleaner shrimp|Pistol shrimp|Spiny lobster|Sea hare|Giant clam|Giant green anemone|Bubble tip anemone|Brain coral|Staghorn coral|Sea fan|Sea pen|Christmas tree worm|Feather duster worm'
    const mammals='Antarctic minke whale|Common minke whale|Antarctic blue whale|Pygmy blue whale|Omuras whale|Rices whale|Pygmy right whale|North Pacific right whale|Dwarf sperm whale|Long finned pilot whale|Short finned pilot whale|Northern bottlenose whale|Southern bottlenose whale|True’s beaked whale|Gervais beaked whale|Sowerby’s beaked whale|Blainville’s beaked whale|Strap toothed whale|Spade toothed whale|Pygmy beaked whale|Arnoux’s beaked whale|Indo Pacific bottlenose dolphin|Common bottlenose dolphin|Long beaked common dolphin|Short beaked common dolphin|Atlantic spotted dolphin|Pantropical spotted dolphin|Atlantic white sided dolphin|Pacific white sided dolphin|White beaked dolphin|Striped dolphin|Dusky dolphin|Northern right whale dolphin|Southern right whale dolphin|Peales dolphin|Chilean dolphin|Fraser’s dolphin|Hourglass dolphin|Maui dolphin|Australian snubfin dolphin|Australian humpback dolphin|Indian Ocean humpback dolphin|Spectacled porpoise|Burmeisters porpoise|Indo Pacific finless porpoise|Pacific walrus|Atlantic walrus|Pacific harbor seal|Brown fur seal|Cape fur seal|Australian fur seal|New Zealand fur seal|Galapagos fur seal|Subantarctic fur seal|Juan Fernandez fur seal|Guadalupe fur seal|South American fur seal|South American sea lion|Galapagos sea lion|New Zealand sea lion|Northern sea otter|Southern sea otter'
    include('casual-ocean-animals',aquarium,mammals,'Opah|Remora|Skipjack tuna|Albacore tuna|Atlantic bluefin tuna|Yellowfin tuna|Bigeye tuna|Wahoo|Dorado|Mahi mahi|Black marlin|Blue marlin|Striped marlin|Atlantic sailfish|Sargassum fish|Pacific saury|Atlantic herring|Pacific herring|Dog snapper|Giant trevally|King mackerel|Spanish mackerel|Sockeye salmon|Pink salmon|Chum salmon|Chinook salmon|Coho salmon|Atlantic salmon|Pacific cod|Atlantic cod|Haddock|Whiting|Wolffish|Sablefish|Patagonian toothfish|Orange roughy|Lanternfish|Loosejaw|Black swallower|Barreleye fish|Fangtooth fish|Viperfish|Giant siphonophore|Sea angel|Sea butterfly|Bristlemouth|Spiny lobster|Krill|Antarctic krill|Hawksbill turtle|Olive ridley turtle|Flatback turtle|Yellow bellied sea snake|Banded sea krait|Marine iguana')
    include('easy-sea-mammals',mammals)
    const reptiles='Crested gecko|Gargoyle gecko|Tokay gecko|Day gecko|Gold dust day gecko|Leachianus gecko|African fat tailed gecko|Knob tailed gecko|Chinese water dragon|Blue tongue skink|Red eyed crocodile skink|Uromastyx|Spiny tailed lizard|Veiled chameleon|Jacksons chameleon|Panther chameleon|Green anole|Brown anole|Knight anole|Cuban false chameleon|Argentine black and white tegu|Red tegu|Ackie monitor|Savannah monitor|Asian water monitor|Western hognose snake|Eastern hognose snake|Kenyan sand boa|Rosy boa|Brazilian rainbow boa|California kingsnake|Mexican black kingsnake|Milk snake|Green tree python|Childrens python|Carpet python|Burmese python|African rock python|Ringneck snake|Gopher snake|Rat snake|Black rat snake|Red footed tortoise|Sulcata tortoise|Russian tortoise|Greek tortoise|Hermann’s tortoise|Leopard tortoise|Indian star tortoise|Yellow bellied slider|Eastern box turtle|Common musk turtle|African sideneck turtle|Painted turtle|Diamondback terrapin|Map turtle'
    const birds='Eastern phoebe|Black phoebe|Eastern kingbird|Western kingbird|Great crested flycatcher|Scissor tailed flycatcher|Eastern wood pewee|Red eyed vireo|Warbling vireo|Blue headed vireo|Red breasted nuthatch|White breasted nuthatch|Brown headed nuthatch|Pygmy nuthatch|Brown creeper|Winter wren|Bewicks wren|Cactus wren|Pacific wren|Canyon wren|Marsh wren|Rock wren|Golden crowned kinglet|Ruby crowned kinglet|Hermit thrush|Wood thrush|Swainsons thrush|Varied thrush|Gray catbird|Brown thrasher|California thrasher|Sage thrasher|Bohemian waxwing|Black and white warbler|Palm warbler|Pine warbler|Blackpoll warbler|Yellow warbler|Wilson’s warbler|Orange crowned warbler|Yellow rumped warbler|Common yellowthroat|American redstart|Northern parula|European goldfinch|Lesser goldfinch|Evening grosbeak|Pine grosbeak|Black headed grosbeak|Pine siskin|Purple finch|Cassin’s finch|American tree sparrow|Fox sparrow|Savannah sparrow|Field sparrow|White crowned sparrow|White throated sparrow|Golden crowned sparrow|California towhee|Spotted towhee|Eastern towhee|Orchard oriole|Hooded oriole|Bullocks oriole|Great tailed grackle|Boat tailed grackle|Common grackle|Brewers blackbird|Red winged blackbird|Yellow headed blackbird|European starling|Fish crow|Blue gray gnatcatcher|Common raven|California scrub jay|Canada jay|Steller’s jay|Black billed magpie|Band tailed pigeon|White winged dove|Common ground dove|Inca dove|Yellow bellied sapsucker|Acorn woodpecker|Ladder backed woodpecker|Red headed woodpecker|Northern flicker|Broad tailed hummingbird|Black chinned hummingbird|Calliope hummingbird|Ruby throated hummingbird|Costa’s hummingbird|Rufous hummingbird|Cooper’s hawk|Sharp shinned hawk|Red shouldered hawk|American kestrel|Merlin|Eastern screech owl|Western screech owl|Great horned owl'
    const bugs='Carpenter bee|Mason bee|Leafcutter bee|Sweat bee|Mining bee|Orchid bee|Honey bee|Bumble bee|Paper wasp|Cicada killer|Mud dauber|Velvet ant|Fire ant|Black garden ant|Weaver ant|Leafcutter ant|Termite|Field cricket|Mole cricket|Camel cricket|Bush cricket|Walking leaf|Stick bug|Water strider|Water boatman|Backswimmer|Pond skater|Giant water bug|Leafhopper|Planthopper|Spotted lanternfly|Treehopper|Shield bug|Squash bug|Boxelder bug|Milkweed bug|Wheel bug|Green lacewing|Antlion|Robber fly|Horse fly|Deer fly|Black fly|Blowfly|Fungus gnat|Sand fly|Tiger beetle|Ground beetle|Click beetle|Japanese beetle|Emerald ash borer|Longhorn beetle|Rose chafer|Carpet beetle|Potato beetle|Cucumber beetle|Boll weevil|Acorn weevil|Diving beetle|Whirligig beetle|Mealworm|Hornworm|Woolly bear caterpillar'
    const butterflies='Painted lady butterfly|Red admiral|Mourning cloak|Viceroy butterfly|Cabbage white|Blue morpho|Common buckeye|Eastern tiger swallowtail|Black swallowtail|Clouded sulphur|Peacock butterfly|Orange tip|Comma butterfly|Luna moth|Atlas moth|Hummingbird hawk moth|Cecropia moth|Rosy maple moth|Polyphemus moth|Emperor moth|Common darter|Green darner|Emperor dragonfly|Blue damselfly'
    include('casual-backyard-birds',birds)
    include('easy-flying-animals easy-wings',birds,butterflies,'Flying fox|Little brown bat|Big brown bat|Eastern red bat|Horseshoe bat|Mexican free tailed bat|Ghost bat|Vampire bat|Indian flying fox|Egyptian fruit bat|Hammer headed bat|Hoary bat|Long eared bat|Pipistrelle|Bumblebee bat|Harpy eagle|African fish eagle|Secretary bird|Kori bustard|Snow goose|Black swan|Mute swan|Greater flamingo|Roseate spoonbill|Shoebill|Wood stork|Marabou stork|Cattle egret|Atlantic puffin|Laughing gull|Herring gull|Arctic tern|Common tern|Sandhill crane|Whooping crane|Common loon|Mallard duck|Wood duck|Mandarin duck|Barnacle goose|Mandarin drake|African grey parrot|Scarlet macaw|Hyacinth macaw|Sun conure|Galah|Rainbow lorikeet|Green cheeked conure|Keel billed toucan|Hornbill|Kookaburra|Hoopoe|Resplendent quetzal|King vulture|Andean condor|California condor')
    include('easy-bugs easy-garden',bugs,butterflies)
    include('easy-reptiles easy-zoo-day',reptiles,'Green vine snake|Boomslang|Coral snake|Mojave rattlesnake|Timber rattlesnake|Prairie rattlesnake|Western diamondback|Eastern diamondback|Gaboon viper|Eyelash viper|Bushmaster|Fer de lance|Cape cobra|Indian cobra|Egyptian cobra|Tiger snake|Gila monster|Mexican beaded lizard|Thorny devil|Marine iguana|Rhinoceros iguana|Green basilisk|Plumed basilisk|Gharial|False gharial|Cuvier’s dwarf caiman|Spectacled caiman|Black caiman|Cuban crocodile|Dwarf crocodile|Saltwater crocodile|Aldabra giant tortoise|Galapagos tortoise|Mata mata')
    include('casual-pets',reptiles,'Fancy rat|Fancy mouse|Dumbo rat|Dwarf hamster|Roborovski hamster|Chinese hamster|Syrian hamster|Golden hamster|Teddy bear hamster|Degu|Skinny pig|Abyssinian guinea pig|Angora rabbit|Holland lop|Mini lop|Lionhead rabbit|Netherland dwarf|Flemish giant|Dwarf rabbit|Sugar glider|African pygmy hedgehog|African grey|Zebra finch|Society finch|Peach faced lovebird|Ringneck parakeet|Quaker parrot|Cockatiel|Conure|Budgerigar|Guppy|Molly|Platy|Swordtail|Neon tetra|Cardinal tetra|Zebra danio|Cory catfish|Pleco|Discus|Oscar fish|Flowerhorn|Dwarf gourami|Angelfish|Cherry shrimp|Amano shrimp|Ghost shrimp|Mystery snail|Nerite snail|Pacman frog|White’s tree frog|African dwarf frog|Fire bellied toad|Jumping spider|Praying mantis|Stick insect|Isopod|Madagascar hissing cockroach|Mexican red knee tarantula|Chilean rose tarantula|Ball python|Domestic shorthair|Domestic longhair|British shorthair|American shorthair|Tabby cat|Tuxedo cat|Calico cat|Tortoiseshell cat|Siamese cat|Persian cat|Bengal cat|Ragdoll cat|Sphynx cat|Russian blue|Norwegian forest cat|Munchkin cat|Scottish fold|Devon rex|Oriental shorthair|Bombay cat|Manx cat|Savannah cat')
    const safari='African bush elephant|African forest elephant|Masai giraffe|Reticulated giraffe|Southern giraffe|Rothschild’s giraffe|Grevy’s zebra|Plains zebra|Mountain zebra|Black wildebeest|Blue wildebeest|Common eland|Giant eland|Greater kudu|Lesser kudu|Roan antelope|Sable antelope|Bongo|Bontebok|Blesbok|Hartebeest|Topi|Bushbuck|Waterbuck|Reedbuck|Klipspringer|Steenbok|Gerenuk|Addax|Gemsbok|Beisa oryx|Grant’s gazelle|Thomsons gazelle|Dik dik|Spotted hyena|Brown hyena|Striped hyena|African wild dog~painted wolf|African golden wolf|Black backed jackal|Side striped jackal|Bat eared fox|Cape fox|African civet|African wildcat|Honey badger|Dwarf mongoose|Banded mongoose|Yellow mongoose|White tailed mongoose|Vervet monkey|Olive baboon|Chacma baboon|Hamadryas baboon|Patas monkey|Black and white colobus|Red river hog|Bushpig|Cape porcupine|Rock hyrax|Leopard tortoise|Puff adder|Nile monitor|African fish eagle|Grey crowned crane|Guinea fowl|Lilac breasted roller|Southern ground hornbill|Yellow billed hornbill|Saddle billed stork|Hadada ibis|Red billed oxpecker|White backed vulture|Lappet faced vulture|Helmeted guineafowl'
    include('easy-safari easy-zoo-day',safari)
    include('easy-stripes','Zebra shark|Striped marlin|Striped bass|Striped catfish|Striped surgeonfish|Striped dolphin|Zebra danio|Tiger barb|Bengal tiger|Siberian tiger|Malayan tiger|Sumatran tiger|White tiger|Mountain zebra|Plains zebra|Grevy’s zebra|Zebra duiker|Greater kudu|Lesser kudu|Striped hyena|Striped skunk|Striped polecat|Eastern chipmunk|Thirteen lined ground squirrel|African striped mouse|Striped possum|Striped rabbit|Tiger salamander|Five lined skink|Ribbon snake|Banded sea krait|California kingsnake|Milk snake|Coral snake|Banded krait|Banded mongoose|Barred owl|Ring tailed lemur|Tabby cat|Mackerel tabby|Striped cucumber beetle|Colorado potato beetle|Bumblebee|Yellow jacket|Monarch caterpillar|Zebra longwing|Zebra swallowtail|Zebra mussel|Banded snail|Striped garden snail')
    include('easy-night-animals','Common pipistrelle|Vampire bat|Flying fox|Fruit bat|Mexican free tailed bat|Little brown bat|Big brown bat|Horseshoe bat|Hoary bat|Eastern screech owl|Western screech owl|Long eared owl|Northern saw whet owl|Tawny owl|Barn owl|Eurasian eagle owl|Barred owl|Great horned owl|Night heron|Common nighthawk|Whippoorwill|Kakapo|Sugar glider|Flying squirrel|Virginia opossum|Common brushtail possum|Mouse lemur|Aye aye|Slow loris|Bush baby|Night monkey|African civet|Genet|Striped skunk|European hedgehog|European badger|Sand cat|Fishing cat|Ocelot|Leopard gecko|Crested gecko|Tokay gecko|Red eyed tree frog|Luna moth|Hawk moth|House cricket|Firefly')
    include('easy-long-tails','Ring tailed lemur|Black and white colobus|Spider monkey|Squirrel monkey|Howler monkey|Vervet monkey|Proboscis monkey|Long tailed macaque|Red kangaroo|Grey kangaroo|Tree kangaroo|Wallaby|Snow leopard|Clouded leopard|Mountain lion|Serval|Margay|Red fox|Arctic fox|Fennec fox|Grey squirrel|Red squirrel|Flying squirrel|Ground pangolin|Giant anteater|Long tailed chinchilla|House mouse|Black rat|Nile monitor|Green iguana|Water dragon|Bearded dragon|Collared lizard|Long tailed grass lizard|Whiptail lizard|Jacksons chameleon|Panther chameleon|Blue and gold macaw|Scarlet macaw|Indian peafowl|Ring necked pheasant|Greater roadrunner|Lyrebird|Long tailed tit|Scissor tailed flycatcher|Ribbon tailed astrapia|Thresher shark')
    include('easy-cold-places','Barren ground caribou|Peary caribou|Svalbard reindeer|Greenland wolf|Arctic ground squirrel|Arctic lemming|Norway lemming|Collared lemming|Brown lemming|Tundra vole|Arctic char|Arctic cod|Polar cod|Greenland halibut|Greenland shark|Arctic skate|Bowhead whale|White whale|Atlantic walrus|Pacific walrus|Spotted seal|Ribbon seal|Bearded seal|Northern fulmar|King eider|Common eider|Long tailed duck|Tundra swan|Barnacle goose|Brent goose|Ross’s goose|Snow bunting|Lapland longspur|Willow ptarmigan|Rock ptarmigan|Gyrfalcon|Rough legged hawk|Ivory gull|Glaucous gull|Black guillemot|Thick billed murre|Little auk|Red throated loon|Arctic loon|Purple sandpiper|Red phalarope|Pomarine jaeger')
    include('easy-freshwater','Pond turtle|Red eared slider|Yellow bellied slider|Painted turtle|Musk turtle|Softshell turtle|Common snapping turtle|Green frog|American bullfrog|Wood frog|Pickerel frog|Northern leopard frog|Spring peeper|Gray tree frog|Green tree frog|Fire bellied toad|Common newt|Smooth newt|Great crested newt|Eastern newt|Spotted salamander|Tiger salamander|Mosquito larvae|Dragonfly nymph|Damselfly nymph|Water boatman|Whirligig beetle|Water scorpion|Diving beetle|Pond snail|Ramshorn snail|Freshwater mussel|Freshwater shrimp|Water flea|Tubifex worm|Pond skater|Grass carp|Common carp|Crucian carp|Bluegill|Largemouth bass|Smallmouth bass|Channel catfish|Bullhead catfish|Pumpkinseed fish|Yellow perch|Black crappie|Great blue heron|Black crowned night heron|Green heron|Little egret|Snowy egret|Wood duck|Mandarin duck|Ring necked duck|Coot|Pied billed grebe|Mute swan|Black swan|Canada goose|Bank vole|Water vole|River otter|American mink')

    include('casual-farm-animals','Milking cow|Dairy cattle|Beef cattle|Longhorn cattle|Highland cow|Hereford cow|Angus cow|Jersey cow|Holstein cow|Zebu|Yak|Water buffalo|Billy goat|Nanny goat|Baby goat|Pygmy goat|Nigerian dwarf goat|Boer goat|Angora goat|Merino sheep|Shetland sheep|Potbellied pig|Mini pig|Wild boar|Draft horse|Quarter horse|Miniature horse|Shetland pony|Clydesdale|Barn cat|Farm dog|Guard dog|Sheepdog|Cattle dog|Border collie|Great Pyrenees|Barn swallow|House sparrow|Field mouse|Brown rat|Gopher|Groundhog|Raccoon|Garter snake|Black snake|Fox|Red fox|Rabbit|Cottontail|Silkie chicken|Bantam chicken|Laying hen|Baby chick|Pekin duck|Muscovy duck|Mallard duck|Canada goose|Domestic goose|Peahen|Peafowl|Guineafowl|Turkey poult|Honeybee')
    aliases('science-dog-breeds easy-dogs','Australian Shepherd~Aussie shepherd~Australian shep|German Shepherd Dog~German shep~Alsatian dog|Labrador Retriever~Yellow lab~Chocolate lab~Black lab~English lab~American lab|Golden Retriever~Golden retriever dog~Goldie|Pembroke Welsh Corgi~Pembroke corgi|Cardigan Welsh Corgi~Cardigan corgi|Dachshund~Sausage dog~Wiener dog~Weiner dog~Doxie~Mini dachshund|French Bulldog~Frenchie dog|Cavalier King Charles Spaniel~Cavalier spaniel~Cavie|Shetland Sheepdog~Sheltie dog|Doberman Pinscher~Dobermann|Rottweiler~Rottie|Bernese Mountain Dog~Berner|Great Pyrenees~Pyrenean mountain dog|Akita~American Akita|Poodle~Teacup poodle~Mini poodle|Shiba Inu~Shiba dog|Siberian Husky~Siberian huskies|Yorkshire Terrier~Teacup Yorkie|English Springer Spaniel~Springer|German Shorthaired Pointer~German shorthair|American Staffordshire Terrier~Amstaff|Staffordshire Bull Terrier~Staffy|Miniature Schnauzer~Mini schnauzer|West Highland White Terrier~West Highland terrier|Italian Greyhound~Iggy|Belgian Malinois~Malinois dog|Chinese Shar Pei~Sharpei dog|Russell Terrier~Russell terrier dog|Border Collie~BC dog')
    include('easy-dogs casual-pets','Cavachon|Cavapoochon|Cockerpoo|Spoodle|Schnoodle|Aussiedoodle|Bernedoodle|Sheepadoodle|Newfypoo|Yorkipoo|Morkie|Pomchi|Pomapoo|Puggle|Chiweenie|Chorkie|Malshi|Shorkie|Cockalier|Goldador|Borador|Boxador|Labrabull|Gerberian shepsky|Huskador|Pomsky|Goberian|Whoodle|Saint Berdoodle|Double doodle|Australian labradoodle|Mini goldendoodle|Mini labradoodle|Mini bernedoodle|English cream golden retriever|American bully|Olde English bulldogge|Alaskan husky|Klee Kai|Jack Russell terrier|American pit bull terrier|Patterdale terrier|Lurcher|Long haired chihuahua|Long haired dachshund|Wire haired dachshund|Toy fox terrier|Teacup poodle|Biewer terrier|Miniature bull terrier|Miniature American shepherd|Japanese spitz|Dutch shepherd|White Swiss shepherd|Tibetan mastiff|Czechoslovakian wolfdog|Silken windhound|Black mouth cur|Mountain cur|Carolina dog|English shepherd')
    include('casual-minecraft',combinations('White|Orange|Magenta|Light blue|Yellow|Lime|Pink|Gray|Light gray|Cyan|Purple|Blue|Brown|Green|Red|Black','sheep'),
      combinations('Baby','zombie villager|drowned|husk|piglin|zombified piglin|hoglin|zoglin|llama|trader llama|donkey|mule|camel|mooshroom|goat|wolf|cat|ocelot|panda|polar bear|fox|rabbit|turtle|bee|strider|sniffer|armadillo|axolotl'),
      'Red mooshroom|Brown mooshroom|Snow fox|Arctic fox|Red fox|Screaming goat|Brown panda|Lazy panda|Playful panda|Aggressive panda|Worried panda|Weak panda|White horse|Gray horse|Black horse|Chestnut horse|Brown horse|Skeleton horseman|Zombie villager|Zombie pigman~zombified piglin|Jockey|Spider jockey|Chicken jockey|Strider jockey|Cave spider jockey|Charged creeper|Enchanted skeleton|Wither boss~The Wither|Evoker vex~Vex|Enderdragon~The ender dragon|Warm frog|Cold frog|Temperate frog|White frog|Green frog|Orange frog|Blue axolotl|Pink axolotl|Cyan axolotl|Gold axolotl|Brown axolotl|Snowy wolf|Pale wolf|Spotted wolf|Rusty wolf|Woods wolf|Striped wolf|Ashen wolf|Black wolf|Chestnut wolf|Tamed wolf|Tamed cat|Tabby cat|Black cat|Calico cat|Jellie|Nitwit villager|Unemployed villager|Farmer villager|Librarian villager|Cleric villager|Armorer villager|Weaponsmith villager|Toolsmith villager|Fletcher villager|Fisherman villager|Mason villager|Butcher villager|Leatherworker villager|Cartographer villager|Shepherd villager')
    include('casual-board-games','Guess Who|Trouble|Sorry|Headbanz|Hedbanz|Outburst|Scattergories|Sequence|Telestrations|Balderdash|Blokus|Qwirkle|Ingenious|Pentago|Mancala|Kalah|Oware|Carrom|Crokinole|Nine mens morris|Chinese chess|Shogi|Go game|Pente|Rummikub|Labyrinth|Kingdomino|Queendomino|Patchwork|Calico|Cascadia|Sagrada|Azul Summer Pavilion|Splendor Duel|Jaipur|Hive|Onitama|Santorini|Quoridor|The Game of Life|Monopoly Junior|Monopoly Go board game|Clue Junior|Catan Junior|Catan Seafarers|Catan Cities and Knights|Ticket to Ride Europe|Ticket to Ride London|Carcassonne Hunters and Gatherers|Pandemic Legacy|Forbidden Desert|Forbidden Sky|Horrified|Mysterium|Dixit|Wavelength|Concept|So Clover|Decrypto|Captain Sonar|Camel Up|Downforce|Heat Pedal to the Metal|Formula D|Flamme Rouge|King of Tokyo|King of New York|Small World|Blood Rage|Root|Everdell|Wyrmspan|Ark Nova|Viticulture|Agricola|Caverna|A Feast for Odin|Brass Birmingham|Concordia|Power Grid|Hansa Teutonica|Puerto Rico|Istanbul|Five Tribes|Istanbul The Dice Game|Tigris and Euphrates|Castles of Burgundy|Clank|Dungeon Lords|Dungeon Petz|Dune Imperium|War of the Ring|Star Wars Rebellion|Nemesis|Frosthaven|Betrayal Legacy|Eldritch Horror|Mansions of Madness|Spirit Island|Sleeping Gods|The Crew|The Quacks of Quedlinburg|Lost Ruins of Arnak|Parks|Photosynthesis|Planet|Stone Age|Takenoko|Tokaido|Canvas|Sky Team|The Isle of Cats|Bunny Kingdom|Gizmos|The White Castle|Dorfromantik')
    include('casual-card-games','Irish snap|Slap Jack|Old maid|Black Peter|Go fish|Fish|Authors|Literature|Happy families|Chase the ace|Screw your neighbor|Kemps|Kent|Pig|Donkey|Cheat~I doubt it~Bluff|Egyptian war|Beggar my neighbor|Beggar my neighbour|James Bond|Palace|Scum|Capitalism|Karma|Golf card game|Four card golf|Six card golf|Nine card golf|Double solitaire|Klondike solitaire|Spider solitaire|Freecell solitaire|Pyramid solitaire|Tri peaks solitaire|Clock patience|Accordion solitaire|Canfield solitaire|Bakers dozen|Yukon solitaire|Golf solitaire|Forty thieves|Australian patience|Napoleon at St Helena|Russian solitaire|California speed|Spit|Kings in the corner|Crazy eights countdown|Mao|Switch|Mau Mau|Eights|Rummy 500|Contract rummy|Shanghai rummy|Liverpool rummy|Indian rummy|Oklahoma gin|Knock rummy|Continental rummy|Gin rummy|German whist|Bid whist|Solo whist|Knockout whist|Contract bridge|Duplicate bridge|Rubber bridge|Auction bridge|Oh hell|Black Maria|Black lady|Hearts card game|Cutthroat spades|Call break|Napoleon|Durak|Preferans|Briscola|Scopa|Cassino|Casino|Big two|President|Sevens|Fan tan|Thirteen|Pusoy dos|Tien len|Chinese poker|Omaha hi lo|No limit Texas holdem|Five card stud|Seven card draw|Razz|Pineapple poker|Three card poker|Caribbean stud|Teen patti|Pontoon|Twenty one|Thirty one|Scat|Crib|Bezique')
    const sports='Beach tennis|Beach handball|Beach soccer|Beach rugby|Beach dodgeball|Indoor soccer|Indoor football|Indoor volleyball|Indoor cricket|Indoor lacrosse|Indoor tennis|Indoor hockey|Street hockey|Roller hockey|Ball hockey|Floor hockey|Floorball|Street soccer|Street football|Street basketball|Half court basketball|Three on three basketball|Wheelchair basketball|Wheelchair tennis|Wheelchair rugby|Sitting volleyball|Water volleyball|Water basketball|Pool volleyball|Flag football|Touch football|Touch rugby|Rugby league|Rugby union|Rugby sevens|Australian rules football|Gaelic football|Gaelic handball|Canadian football|Arena football|Five a side soccer|Futsal|Padel tennis|Platform tennis|Paddle tennis|Table football|Foosball|Fastpitch softball|Slow pitch softball|Wiffle ball|Tee ball|Stickball|Kickball|Four square|Tetherball|Wall ball|GaGa ball|Spikeball|Roundnet|Bocce ball|Lawn bowling|Candlepin bowling|Ten pin bowling|Nine ball|Eight ball|English billiards|Snooker|Russian pyramid|Field lacrosse|Box lacrosse|Horse polo|Cycle polo|Canoe polo|Hardcourt bike polo|Sepak takraw|Teqball|Footvolley|Footgolf|Goalball|Korfball|Netball|Fistball|Speedball|Dodge ball|Newcomb ball|Pesapallo|Hurling|Camogie|Shinty|Bandy|Pelota|Jai alai'
    include('casual-sports-gear',sports)
    include('easy-outdoor-games easy-park','Frisbee golf|Ultimate frisbee|Catch a frisbee|Throw a frisbee|Play catch|Catch a ball|Throw a ball|Kick a ball|Shoot hoops|Kick a soccer ball|Hit a baseball|Play fetch|Toss a football|Play tag|Freeze tag|Flashlight tag|Toilet tag|TV tag|Blob tag|Chain tag|Shadow tag|Sharks and minnows|Cops and robbers|Manhunt|Sardines|Kick the can|Ghost in the graveyard|Duck duck goose|Capture the flag|British bulldog|Red light green light|Mother may I|What time is it Mr Wolf|Simon says|Follow the leader|Hot potato|Keep away|Monkey in the middle|Marco Polo|Stuck in the mud|Blind mans bluff|Hide and go seek|Double dutch|Jumping rope|Chinese jump rope|Kickball|Dodgeball|Lawn darts|Lawn bowling|Bocce|Croquet|Kubb|Molkky|Ring toss|Ladder toss|Horseshoes|Bean bag toss|Giant Jenga|Yard dice|Sack race|Three legged race|Wheelbarrow race|Relay race|Egg and spoon race|Obstacle course|Scavenger hunt|Treasure hunt|Chalk games|Tic tac toe|Tug of war|Water balloon toss|Water balloon fight|Water gun fight|Nerf war|Snowball fight|Build a snowman|Fly a kite|Play badminton|Play volleyball|Play cricket|Play soccer|Play football|Play basketball|Play tennis|Play baseball|Play softball|Play pickleball|Play rugby|Play handball|Play chess|Play cards')
    include('easy-video-games','Minecraft Java Edition|Minecraft Bedrock Edition|Minecraft Legends|Minecraft Dungeons|Fortnite Battle Royale|Fortnite Creative|Lego Fortnite|Fortnite Festival|Rocket Racing|Fall Guys Ultimate Knockout|Roblox BedWars|Blade Ball|Dress to Impress|Blox Fruits|Grow a Garden|Brookhaven RP|Adopt Me|Steal a Brainrot|Murder Mystery 2|Doors|Build a Boat for Treasure|Arsenal|Fisch|Jailbreak|Tower of Hell|Bee Swarm Simulator|Pet Simulator 99|Evade|Natural Disaster Survival|Work at a Pizza Place|Rivals|Gorilla Tag|VRChat|Rec Room|Beat Saber|Population One|Animal Crossing New Horizons|Super Mario Bros Wonder|Super Mario 3D World|New Super Mario Bros Wii|New Super Mario Bros U Deluxe|Mario Kart Wii|Mario Kart 7|Mario Kart World|Mario Party Superstars|Super Mario Party Jamboree|Super Smash Bros Brawl|Super Smash Bros Melee|Nintendo Switch Sports|Wii Sports Resort|Wii Party|Kirby and the Forgotten Land|Luigis Mansion 3|Pikmin 3 Deluxe|Splatoon 2|Splatoon 3|Pokemon Unite|Pokemon Go|Pokemon Scarlet|Pokemon Violet|Pokemon Showdown|Pokemon Sword|Pokemon Shield|EA Sports FC 24|EA Sports FC 25|FIFA 23|FIFA 22|eFootball|NBA 2K24|NBA 2K25|Madden NFL 25|College Football 25|MLB The Show 24|WWE 2K24|UFC 5|F1 24|Forza Horizon 4|Forza Horizon 5|Gran Turismo 7|The Crew Motorfest|Need for Speed Heat|Assetto Corsa|iRacing|Trackmania|GTA Online|Grand Theft Auto IV|Red Dead Online|Call of Duty Black Ops 2~BO2|Call of Duty Black Ops 3~BO3|Call of Duty Black Ops 6~BO6|Modern Warfare 2~MW2|Modern Warfare 3~MW3|Call of Duty Mobile~CODM|Battlefield 1|Battlefield 4|Battlefield 2042|Halo Infinite|Halo Reach|Halo 3|Gears 5|Titanfall 2|Star Wars Battlefront 2|Plants vs Zombies Garden Warfare 2|Counter Strike Source|Counter Strike Global Offensive~CSGO|Counter Strike 2~CS2|Team Fortress 2~TF2|Rainbow Six Siege~R6S|Marvel Rivals|Deadlock|Overwatch 2~OW2|League of Legends Wild Rift|Teamfight Tactics~TFT|Dota 2|Heroes of the Storm|Smite|Brawlhalla|MultiVersus|Mortal Kombat 11|Mortal Kombat 1|Tekken 8|Street Fighter 6|Dragon Ball FighterZ|Guilty Gear Strive|Gang Beasts|Party Animals|Rubber Bandits|Stick Fight|Ultimate Chicken Horse|Human Fall Flat|Pummel Party|Move or Die|Keep Talking and Nobody Explodes|PlateUp|Moving Out 2|Overcooked All You Can Eat|Tools Up|Unrailed|Unravel Two|Split Fiction|Bread and Fred|Chained Together|Pico Park|Lovers in a Dangerous Spacetime|Castle Crashers|BattleBlock Theater|Cuphead|Shovel Knight|Spelunky 2|Risk of Rain 2|Gunfire Reborn|Vampire Survivors|Enter the Gungeon|Deep Rock Galactic|Warhammer Vermintide 2|Darktide|Left 4 Dead|Back 4 Blood|Dead Island 2|Dying Light 2|Borderlands 2|Borderlands 3|Diablo 3|Diablo 4|Path of Exile|Monster Hunter World|Monster Hunter Rise|Elden Ring|Dark Souls 3|Baldurs Gate 3~BG3|Divinity Original Sin 2|Final Fantasy XIV~FF14|Old School RuneScape~OSRS|Guild Wars 2|Lost Ark|Sea of Thieves|Raft|Grounded|Sons of the Forest|Project Zomboid|State of Decay 2|DayZ|7 Days to Die|Dont Starve Together|Astroneer|No Mans Sky|Space Engineers|Satisfactory|Factorio|Core Keeper|Sun Haven|Farm Together|Enshrouded|V Rising|Palworld|Content Warning|The Outlast Trials|Escape the Backrooms|Devour|Demonologist|R E P O|Goose Goose Duck|Town of Salem|Wolvesville|Gartic Phone|Skribbl io|GeoGuessr|Chess com|Lichess|Codenames Online|Jackbox Party Pack|Quiplash|Drawful|Golf With Your Friends|Golf It|8 Ball Pool|Bloons TD 6~BTD6|Clash of Clans~COC|Clash Royale|Hay Day|Stumble Guys|Mobile Legends|Free Fire|PUBG Mobile|Identity V')

    const fruits='Blood orange|Cara Cara orange|Navel orange|Satsuma|Mandarin orange|Clementine|Pomelo|Tangelo|Kumquat|Honeycrisp apple|Fuji apple|Pink lady apple|Gala apple|Granny Smith apple|Red delicious apple|Golden delicious apple|Crabapple|Asian pear|Bosc pear|Bartlett pear|Anjou pear|Prickly pear|Red grapes|Green grapes|Cotton candy grapes|Concord grapes|Black grapes|Seedless grapes|White peach|Yellow peach|Donut peach|White nectarine|Black plum|Damson|Greengage|Pluot|Aprium|Sour cherry|Bing cherry|Rainier cherry|Yellow watermelon|Honeydew melon|Galia melon|Canary melon|Korean melon|Golden kiwi|Kiwiberry|Red banana|Baby banana|Apple banana|Pink guava|Pineapple guava|Strawberry guava|Yellow dragon fruit|Red dragon fruit|Ataulfo mango|Alphonso mango|Passionfruit|Cape gooseberry|Golden berry|Cloudberry|Boysenberry|Salmonberry|Loganberry|Huckleberry|Black raspberry|White currant|Red currant|Goji berry|Mulberry|Wild strawberry|Pineberry|Marionberry|Elderberry|Persimmon|Fuyu persimmon|Medjool date|Fresh fig|Jackfruit|Longan|Lychee|Mangosteen|Rambutan|Star apple|Sugar apple|Custard apple|Soursop|Sapodilla|Cherimoya|Loquat|Jujube|Pawpaw|Rose apple|Jabuticaba|Salak|Yuzu'
    const vegetables='Russet potato|Yukon gold potato|Red potato|Fingerling potato|Baby potato|New potato|Purple potato|Japanese sweet potato|Purple sweet potato|Baby carrot|Rainbow carrot|Parsnip|Celery root|Golden beet|Sugar beet|Turnip greens|Beet greens|Mustard greens|Dandelion greens|Collard greens|Swiss chard|Rainbow chard|Baby spinach|Baby bok choy|Chinese broccoli|Broccolini|Broccoli rabe|Romanesco|Savoy cabbage|Napa cabbage|Chinese cabbage|Red cabbage|Green cabbage|Brussels sprouts|Snow peas|Sugar snap peas|Split peas|Garden peas|Sweet peas|Green beans|Wax beans|Runner beans|Broad beans|Fava beans|Lima beans|Butter beans|Soybeans|Black eyed peas|Black beans|Kidney beans|Cannellini beans|Pinto beans|Red lentils|Green lentils|Mung bean sprouts|Bamboo shoots|Water chestnuts|Baby corn|Corn on the cob|Sweet corn|Red onion|Yellow onion|White onion|Pearl onion|Spring onion|Green onion|Sweet onion|Vidalia onion|Garlic scapes|Elephant garlic|Cherry tomato|Grape tomato|Plum tomato|Roma tomato|Beefsteak tomato|Heirloom tomato|Green tomato|Sun dried tomato|Yellow squash|Summer squash|Pattypan squash|Kabocha squash|Delicata squash|Hubbard squash|Acorn squash|Spaghetti squash|Butternut squash|Chinese eggplant|Japanese eggplant|Baby eggplant|Poblano pepper|Anaheim pepper|Serrano pepper|Shishito pepper|Banana pepper|Scotch bonnet|Red chili pepper|Red bell pepper|Orange bell pepper|Yellow bell pepper|Green bell pepper|Button mushroom|Enoki mushroom|Cremini mushroom|Shiitake mushroom|Oyster mushroom|King oyster mushroom|Portobello mushroom|Chanterelle|Morel|Porcini|Lotus root|Bitter melon|Daikon radish|Fiddleheads|Kohlrabi|Leek|Okra|Taro|Yucca root|Cassava'
    include('easy-fruit-bowl easy-supermarket',fruits)
    include('easy-vegetables easy-supermarket',vegetables)
    const lunch='Pastrami|Roast turkey|Turkey breast|Smoked turkey|Turkey bacon|Chicken breast|Grilled chicken|Fried chicken|Rotisserie chicken|Shredded chicken|Buffalo chicken|Chicken cutlet|Crispy chicken|Chicken tenders|Chicken schnitzel|Pulled pork|Pork belly|Pork roll|Smoked ham|Honey ham|Black forest ham|Deli ham|Canadian bacon|Crispy bacon|Chorizo|Spicy salami|Genoa salami|Mortadella|Capicola|Turkey salami|Breakfast sausage|Italian sausage|Meatloaf|Sliced steak|Philly steak|Corned beef|Roast beef|Beef patty|Veggie burger|Fish fillet|Fish fingers|Canned tuna|Tuna mayo|Smoked salmon|Crab salad|Lobster salad|Shrimp salad|Chicken salad|Egg salad|Hard boiled egg|Fried egg|Scrambled eggs|Sliced avocado|Avocado spread|Caramelized onions|Pickled onions|Grilled onions|Sauteed mushrooms|Roasted peppers|Roasted tomatoes|Dill pickle|Bread and butter pickles|Pickled jalapenos|Banana peppers|Iceberg lettuce|Romaine lettuce|Mixed greens|Baby spinach|Arugula|Basil leaves|Fresh mozzarella|Swiss cheese|American cheese|Provolone cheese|Pepper jack cheese|Monterey jack|Sharp cheddar|White cheddar|Gouda cheese|Brie cheese|Feta cheese|Goat cheese|Blue cheese|Pimento cheese|Cream cheese|Cheese spread|Garlic butter|Honey butter|Yellow mustard|Dijon mustard|Whole grain mustard|Spicy mustard|Honey mustard|Garlic aioli|Chipotle mayo|Spicy mayo|Kewpie mayo|Ranch dressing|Italian dressing|Buffalo sauce|Teriyaki sauce|Sweet chili sauce|Hot honey|Chili crisp|Cranberry sauce|Olive tapenade|Basil pesto|Sun dried tomato pesto|Peanut sauce|Tzatziki|Balsamic glaze|Olive oil|Red wine vinegar|Salt and pepper'
    include('easy-sandwiches easy-supermarket',lunch,'Grape jelly|Strawberry jam|Raspberry jam|Apricot jam|Orange marmalade|Apple butter|Cookie butter|Sunflower butter|Crunchy peanut butter|Creamy peanut butter|Chocolate spread|Marshmallow fluff|Banana slices|Apple slices|Potato chips|Tortilla chips|Corn chips|French fries|Mac and cheese|Thanksgiving leftovers')
    include('easy-salad-bowl','Romaine lettuce|Iceberg lettuce|Butter lettuce|Bibb lettuce|Spring mix|Baby greens|Microgreens|Baby kale|Baby spinach|Watercress|Radicchio|Endive|Red cabbage|Shredded cabbage|Shredded carrots|Grated carrots|Cucumber slices|Persian cucumber|Cherry tomatoes|Grape tomatoes|Sun dried tomatoes|Sliced avocado|Black olives|Green olives|Kalamata olives|Artichoke hearts|Hearts of palm|Bean sprouts|Green onions|Red onions|Pickled onions|Sugar snap peas|Sweet corn|Roasted corn|Roasted beets|Roasted sweet potato|Roasted chickpeas|Mandarin oranges|Dried cherries|Dried cranberries|Sliced strawberries|Green apple|Pomegranate seeds|Candied walnuts|Pine nuts|Pumpkin seeds|Sunflower seeds|Sesame seeds|Sliced almonds|Tortilla strips|Wonton strips|Crispy onions|Bacon bits|Crumbled bacon|Boiled egg|Grilled chicken|Fried chicken|Smoked salmon|Grilled shrimp|Tuna fish|Shaved parmesan|Shredded cheese|Mozzarella balls|Crumbled feta|Blue cheese dressing|Caesar dressing|Thousand island dressing|Russian dressing|Balsamic dressing|Lemon juice|Extra virgin olive oil|Apple cider vinegar|Dijon mustard|Maple syrup|Black pepper|Sea salt|Garlic powder|Fresh herbs')
    include('easy-dip-platter','Bread sticks|Toast points|Pita triangles|Pita crisps|Whole wheat pita|Mini pita|Garlic naan|Naan bread|Lavash|Matzo|Focaccia|Sourdough bread|French bread|Garlic bread|Bagel chips|Tortilla strips|Corn chips|Potato chips|Kettle chips|Sweet potato chips|Vegetable chips|Veggie straws|Pretzel sticks|Pretzel crisps|Pretzel chips|Sesame crackers|Water crackers|Rice crackers|Wheat crackers|Saltines|Triscuits|Wheat Thins|Ritz crackers|Rice cakes|Apple wedges|Cucumber sticks|Cucumber spears|Carrot chips|Sugar snap peas|Snow peas|Bell pepper strips|Orange bell pepper|Yellow bell pepper|Red bell pepper|Green bell pepper|Mini peppers|Jicama sticks|Radish slices|Cherry tomatoes|Grape tomatoes|Raw broccoli|Broccoli florets|Cauliflower florets|Baby corn|Zucchini slices|Roasted potatoes|Potato wedges|Sweet potato fries|Chicken strips|Chicken nuggets|Chicken skewers|Grilled chicken|Lamb kebab|Falafel balls|Hard boiled eggs')
    include('casual-pizza','Cup and char pepperoni|Turkey pepperoni|Spicy pepperoni|Vegan pepperoni|Spicy Italian sausage|Sweet Italian sausage|Sausage crumbles|Meatballs|Ground sausage|Shredded beef|Steak strips|Pulled chicken|Tandoori chicken|Chicken tikka|Jerk chicken|Thai chicken|BBQ pork|BBQ beef|Pork sausage|Pork belly|Taco meat|Gyro meat|Duck|Smoked salmon|Clam sauce|Fried calamari|Calabrian chili|Pepperoncini peppers|Pickled jalapenos|Roasted red peppers|Cherry peppers|Green chilies|Yellow peppers|Grilled pineapple|Pineapple chunks|Fig jam|Pear slices|Potato slices|Sweet potato|Roasted broccoli|Fried eggplant|Shaved truffle|Roasted mushrooms|Sliced olives|Kalamata olives|Sweet onions|Caramelised onions|Red onion slices|Fresh garlic|Minced garlic|Fresh oregano|Fresh basil leaves|Italian seasoning|Chili flakes|Red pepper flakes|Garlic powder|Black pepper|Sea salt|Cheese blend|Extra mozzarella|Shredded mozzarella|Buffalo mozzarella|Smoked mozzarella|Pecorino romano|Grated parmesan|Vegan cheese|Dairy free cheese|Garlic cream sauce|White sauce|Vodka sauce|Garlic oil|Balsamic reduction|Pesto drizzle|Ranch drizzle|Chili oil|Maple syrup|Mike’s hot honey')
    const flavors='Salted caramel|White chocolate|Dark chocolate|Milk chocolate|Chocolate chip|Chocolate fudge|Double chocolate|Mint chocolate|Brown butter|Peanut butter|Peanut butter cup|Cookie dough|Cookies and cream|Oreo|Biscoff|Nutella|S’mores|Birthday cake|Red velvet|Pumpkin spice|Maple|Honey|Hazelnut|Almond|Pecan|Macadamia nut|Matcha|Green tea|Thai tea|Chai|Espresso|Mocha|Ube|Black sesame|Coconut|Passion fruit|Mango|Peach|Blueberry|Blackberry|Cherry|Pineapple|Strawberry banana|Lemon blueberry|Lemon raspberry|Strawberry cheesecake|Cinnamon|Gingerbread|Apple cinnamon'
    const bakes=combinations(flavors,'cake|cupcake|cheesecake|cookie|mousse')
    include('easy-dessert easy-sweet-tooth',bakes,'Chocolate lava cake|Banoffee pie|Tres leches|Creme caramel|Chocolate souffle|Caramel flan|Eton mess|Sticky date pudding|Apple turnover|Pineapple upside down cake|Cream puff|Chocolate eclair|Boston cream pie|Vanilla slice|Custard tart|Egg tart|Fruit tart|Pecan tart|Cannoli|Italian ice|Snow cone|Funnel cake|Churros|Zeppole|Beignets|Fried dough|Fried Oreos|Chocolate covered pretzels|Chocolate covered strawberries|Chocolate dipped bananas|Tanghulu|Bingsu|Halo halo|Mochi ice cream|Dango|Mango sticky rice|Gulab jamun|Jalebi|Kulfi|Kheer|Rasmalai|Rice pudding|Bread and butter pudding|Semolina pudding|Tapioca pudding|Chia pudding')
    include('casual-ice-cream',flavors,'Vanilla bean|French vanilla|Tahitian vanilla|Madagascar vanilla|Sweet cream|Blue moon|Cotton candy|Bubble gum|Cake batter|Funfetti|Rainbow sherbet|Orange creamsicle|Orange vanilla|Raspberry ripple|Black raspberry chip|Black cherry chip|Cherries jubilee|Cherry vanilla|Cherry Garcia|Phish Food|Chunky Monkey|Half baked|Americone Dream|Tonight dough|Moose tracks|Bunny tracks|Superman|Chocolate peanut butter cup|Chocolate brownie|Brownie batter|Fudge ripple|Chocolate cookie dough|Chocolate marshmallow|Chocolate hazelnut|Chocolate almond|Chocolate raspberry|Mint Oreo|Mint chip|Mint cookies and cream|Coffee chip|Coffee toffee|Coffee crunch|Coffee caramel|Dulce de leche|Butter brickle|Butterscotch ripple|Salted caramel swirl|Caramel cookie crunch|Caramel praline|Maple walnut|Maple bacon|Honeycomb|Honey lavender|Lavender vanilla|Pistachio almond|Toasted almond|Toasted coconut|Toasted marshmallow|Cinnamon bun|Carrot cake|Peach cobbler|Apple pie|Key lime pie|Lemon custard|Lemon sorbet|Strawberry shortcake|Strawberry swirl|Strawberries and cream|Banana split|Banana pudding|Banana fudge|Mango sorbet|Coconut milk|Avocado|Lychee|Rose water|Earl grey|Horchata|Taro|Sea salt caramel|Cereal milk|Milk and cookies')
    const cafe='Vanilla|Caramel|Salted caramel|Honey|Maple|Brown sugar|Hazelnut|Cinnamon|Toffee nut|Pumpkin spice|Peppermint|White chocolate|Dark chocolate|Lavender|Pistachio|Coconut|Almond|Oat milk|Soy milk|Almond milk|Coconut milk|Decaf|Skinny|Sugar free vanilla'
    include('easy-drinks',combinations(cafe,'latte|iced latte|mocha|cold brew|cappuccino|coffee'),combinations('Iced vanilla|Iced caramel|Iced hazelnut|Iced brown sugar|Iced honey|Iced lavender|Iced oat milk|Iced almond milk|Iced coconut milk|Iced strawberry|Iced pistachio|Iced white chocolate','latte|mocha|matcha latte|chai latte|coffee'),
      combinations('Peach|Lemon|Raspberry|Strawberry|Mango|Passion fruit|Blueberry|Mint|Honey|Lychee|Pineapple|Blackberry','tea|iced tea|green tea|lemonade|fruit tea'),
      combinations('Chocolate|Vanilla|Strawberry|Mango|Taro|Matcha|Thai|Brown sugar|Jasmine|Honeydew|Coconut|Oolong','bubble tea|milk tea|boba tea'),
      'Flat black|Long macchiato|Short macchiato|Dirty chai latte|Iced dirty chai|Iced matcha green tea latte|Strawberry matcha|Spanish latte|Iced Spanish latte|Cafe con leche|Cafe au lait|Cafe cubano|Espresso con panna|Doppio espresso|Shaken espresso|Brown sugar oatmilk shaken espresso|Nitro coffee|Vanilla sweet cream cold brew|Vietnamese iced coffee|Turkish coffee|Greek frappe|Caramel frappe|Mocha frappe|Caramel frappuccino|Java chip frappuccino|Vanilla bean frappuccino|Pink drink|Strawberry acai refresher|London fog latte|Hot cocoa|Steamed milk|Babyccino|Golden milk latte|Fresh orange juice|Sparkling lemonade|Arnold Palmer')
    const snacksMore='Goldfish crackers|Animal crackers|Teddy Grahams|Graham crackers|Cheez Its|Cheese puffs|Cheese balls|Cheetos puffs|Flamin Hot Cheetos|Hot fries|Takis fuego|Cool ranch Doritos|Nacho cheese Doritos|Sun Chips|Pringles|Sour cream and onion chips|Salt and vinegar chips|Barbecue chips|Kettle corn|Caramel corn|White cheddar popcorn|Chocolate popcorn|Buttered popcorn|Movie theater popcorn|Popcorn chicken|Pizza bites|Soft pretzels|Pretzel nuggets|Chocolate pretzels|Yogurt covered raisins|Chocolate covered raisins|Raisinets|Goobers|Whoppers|Milk Duds|Junior Mints|Reeses Pieces|Peanut M&Ms|Peanut butter M&Ms|Sour Patch Watermelon|Swedish Fish|Twizzlers|Red Vines|Haribo gummy bears|Sour gummy worms|Peach rings|Jelly Babies|Fruit snacks|Fruit roll ups|Airheads|Starbursts|Nerds gummy clusters|Kit Kat bars|Hershey kisses|Hershey bar|Snickers bar|Milky Way bar|Twix bar|Crunch bar|Butterfinger|Almond Joy|Kinder Bueno|Pocky|Oreo cookies|Mini Oreos|Chocolate chip cookies|Rice Krispies treats|Brownie bites|Mochi|Mini donuts'
    include('casual-snacks easy-snack-attack easy-movies easy-supermarket',snacksMore)
    const packed='Apple slices|Orange slices|Fruit salad|Cut fruit|Fresh berries|Grapes|Watermelon slices|Fruit skewers|Pineapple chunks|Dried mango|Dried apricots|Dried cranberries|Banana chips|Apple chips|Freeze dried strawberries|Fruit leather|Fruit cups|Applesauce pouch|Baby carrots|Cucumber slices|Veggies and dip|Hummus and pita|Pita chips|Trail mix|Mixed nuts|Salted peanuts|Roasted almonds|Pistachios|Sunflower seeds|Pumpkin seeds|Granola bites|Protein bites|Energy balls|Protein cookies|Oat bars|Cereal bars|Nut bars|Rice cakes|Crackers and cheese|Cheese and crackers|Peanut butter crackers|Cheese sticks|String cheese|Cheese cubes|Babybel|Beef sticks|Pepperoni sticks|Turkey jerky|Beef jerky|Hard boiled eggs|Mini sandwiches|Ham and cheese sandwich|Turkey sandwich|Peanut butter and jelly sandwich|Peanut butter sandwich|Chicken wrap|Tortilla wraps|Sausage rolls|Dinner rolls|Banana bread|Blueberry muffin|Chocolate muffin|Oatmeal cookies|Shortbread cookies'
    include('casual-snacks easy-snack-attack easy-picnic easy-supermarket',packed)
    include('easy-picnic','Chicken wings|Chicken skewers|Cold chicken|Chicken drumsticks|Grilled chicken|Potato rolls|Sliders|Cheeseburgers|Veggie burgers|Corn dogs|Deviled eggs|Egg sandwiches|Cucumber sandwiches|Tuna sandwiches|Club sandwiches|Bagels and cream cheese|Croissant sandwiches|Cold cuts|Cheese platter|Charcuterie board|Antipasto|Caprese salad|Bean salad|Greek salad|Garden salad|Caesar salad|Watermelon salad|Couscous salad|Quinoa salad|Tuna pasta salad|Baked beans|Grilled vegetables|Pigs in a blanket|Cornbread|Guacamole and chips|Chips and salsa|Scones|Strawberry shortcake|Lemon bars|Cupcakes')
    include('casual-breakfast',combinations('Chocolate chip|Banana|Blueberry|Strawberry|Buttermilk|Whole wheat|Cinnamon|Pumpkin|Protein','pancakes|waffles|muffin'),combinations('Egg|Cheese|Ham and cheese|Bacon and egg|Sausage and egg|Bacon egg and cheese|Sausage egg and cheese|Spinach and egg','sandwich|bagel|wrap|croissant|biscuit'),
     'Over easy eggs|Over medium eggs|Over hard eggs|Fried eggs|Sunny side up eggs|Egg whites|Egg muffins|Jam on toast|Buttered toast|Peanut butter toast|Cinnamon sugar toast|Beans on toast|Eggs on toast|Smashed avocado|Toast with avocado|Toast with butter|Toast with jam|Lox and bagels|Everything bagel|Cinnamon raisin bagel|Bagel with cream cheese|English muffins|Breakfast potatoes|Hash brown patties|Home fries|Breakfast sausage|Canadian bacon|Corned beef hash|Biscuits and gravy|Full English breakfast|Eggs royale|Shakshuka|Chilaquiles|Huevos rancheros|Breakfast quesadilla|Breakfast pizza|French toast sticks|Granola cereal|Cereal with milk|Bowl of cereal|Frosted Flakes|Cinnamon Toast Crunch|Honey Nut Cheerios|Froot Loops|Lucky Charms|Rice Krispies|Weetabix|Muesli|Instant oatmeal|Steel cut oats|Overnight oatmeal|Porridge oats|Fruit and yogurt|Yogurt and granola|Greek yoghurt|Acai bowl|Smoothie bowl|Rice porridge|Miso soup|Idli|Dosa|Paratha|Pandesal|Bao buns')
    include('easy-birthday-cake',combinations('Pink|Purple|Blue|Red|White|Rainbow|Gold|Silver|Chocolate|Vanilla|Strawberry|Buttercream','icing|frosting|sprinkles'),combinations('Birthday|Number|Sparkler|Trick|Rainbow|Glitter|Star|Heart|Flower|Unicorn','candles|cake topper'),'Edible photo|Sugar pearls|Candy pearls|Edible gold leaf|Chocolate ganache|Chocolate shavings|White chocolate chips|Fondant flowers|Buttercream roses|Whipped topping|Fresh strawberries|Sliced fruit|Cookie crumbs|Crushed Oreos|Mini marshmallows|Gummy worms|Chocolate curls|Macarons|Mini donuts|Toy cars|Plastic dinosaurs|Action figures|Paper flags|Birthday message|Happy birthday sign|Birthday persons name')
    include('everyday-pasta','Spaghetti alla chitarra|Spaghettini|Spaghettoni|Vermicellini|Fedelini|Capelli d angelo|Bavette|Bavettine|Trenette|Linguettine|Linguine fini|Tagliolini|Taglierini|Tonnarelli|Pici|Bigoli|Mafaldine|Reginette|Lasagnette|Lasagnoni|Mezze maniche|Mezze penne|Penne lisce|Penne rigate|Pennette rigate|Pennoni|Pennoni rigati|Rigatoncini|Tortiglioni|Elicoidali|Tubetti|Tubettini|Ditaloni|Ditalini rigati|Zitoni|Ziti tagliati|Sedani rigati|Gomiti|Pipe rigate|Pipette rigate|Conchiglie rigate|Conchigliette|Lumachine|Lumaconi|Cannelloni|Manicotti|Paccheri rigati|Calamarata|Fusilli lunghi|Fusilli bucati|Fusilli corti bucati|Cavatappi~Corkscrew pasta|Farfalle~Bow ties~Bowtie noodles|Farfalline|Farfalloni|Rotelle~Wagon wheel pasta|Ruotine|Stelline~Star pasta|Anellini|Anelletti|Acini di pepe|Risoni|Quadretti|Fregola sarda|Malloreddus|Gnocchetti sardi|Culurgiones|Trofiette|Corzetti|Pansotti|Cappelletti|Cappellacci|Agnolotti del plin|Tortelli|Tortelloni|Raviolini|Ravioloni|Mezzelune|Caramelle|Casoncelli|Garganelli|Lorighittas|Busiate|Fileja|Cencioni|Orecchiette~Little ears|Maccheroni|Elbow noodles')

    aliases('world-us-capitals','Indianapolis~Indy|Sacramento~Sac|Oklahoma City~OKC|Salt Lake City~SLC|Saint Paul~StPaul|Atlanta~ATL|Tallahassee~Tally|Little Rock~LR|Boston~Beantown')
    include('easy-u-s-cities easy-city-break','Barstow|Ojai|Solvang|Sausalito|Sonoma|Calistoga|Monterey|Arcata|Eureka|Coronado|Malibu|Bishop|Yreka|Napa|Sedona|Flagstaff|Winslow|Page|Bisbee|Tombstone|Safford|Moab|Kanab|Vernal|Park City|Aspen|Durango|Gunnison|Salida|Leadville|Golden|Boulder|Cody|Laramie|Sheridan|Lander|Rawlins|Bozeman|Missoula|Kalispell|Whitefish|Livingston|Sandpoint|Ketchum|McCall|Hood River|Astoria|Seaside|Newport|Florence|Ashland|Bandon|Tillamook|Poulsbo|Sequim|Wenatchee|Leavenworth|Anacortes|Bellingham|Sitka|Seward|Homer|Ketchikan|Nome|Kodiak|Valdez|Wasilla|Palmer|Kenai|Marfa|Alpine|Fredericksburg|Brenham|Bastrop|Rockport|Gatlinburg|Sevierville|Pigeon Forge|Helen|Dahlonega|Tybee Island|Savannah|Annapolis|Beaufort|Asheville|Brevard|Charlottesville|Staunton|Williamsburg|Harrisonburg|Fairfax|Manassas|Alexandria|Rehoboth Beach|Newark|Lewes|Milford|Dover|Portsmouth|Keene|Lebanon|Montpelier|Winooski|Rutland|Vergennes|Belfast|Bangor|Augusta|Portland|Rockland|Bath|Biddeford|Saco|Waterville|Newburyport|Gloucester|Salem|Beverly|Northampton|Amherst|Saratoga Springs|Ithaca|Albany|Hudson|Beacon|Kingston|Utica|Geneva|Corning|Olean|Oneonta|Batavia|Canandaigua|Jamestown|Oswego|Ogdensburg|Auburn|Galena|Dubuque|Decorah|Bayfield|Ashland|Duluth|Stillwater|Bemidji|Winona|Red Wing|Ely|Marquette|Petoskey|Traverse City|Mackinac Island|Charlevoix|Holland|Saugatuck|Frankenmuth|Sandusky|Athens|Oberlin|Findlay|Tiffin|Wooster|Oxford|Marietta|Bowling Green|Defiance')
    include('casual-pizza','Speck|Lox|Tuna|Clam|Corn|Peas|Kale|Pesto|Figs|Pear|Eggs|Feta|Orzo|Brie|Spam|Duck|Tofu|Yams|Crab|Lime|Dill|Sage|Cumin|Bacon|Ramps|Chard|Salumi|Nduja|Ricotta|Stracciatella|Burrata|Bresaola|Soppressata|Guanciale|Pepitas|Edam|Manchego|Asiago|Fontina|Grana|Halloumi|Tempeh|Jackfruit|Calamari|Anchovy|Beets|Prawns|Kimchi|Nori|Arugula|Rocket|Miso|Satay|Paneer|Cilantro|Parsley|Harissa|Sriracha|Tabasco|Ketchup|Chutney|Grapes|Dates|Honey|Truffle|Caviar|Surimi|Venison|Lamb|Veal')
    include('casual-farm-animals','Boar|Gilt|Hog|Sow|Steer|Bull|Oxen|Foal|Colt|Filly|Mare|Stud|Gelding|Jenny|Jack|Hinny|Ass|Kid|Buck|Billy|Doe|Ram|Ewe|Drake|Gander|Gosling|Poult|Tom|Capon|Chick|Peachick|Peacock|Cavy|Hare|Mink|Vole|Mole|Stoat|Shrew|Skunk|Newt|Toad|Snail|Slug|Worm|Aphid|Moth|Gnat|Fly|Wasp|Tick|Flea|Mite|Ant|Beetle|Weevil|Wren|Lark|Finch|Crow|Raven|Rook|Gull|Dove|Kite|Hawk|Robin|Swift|Heron|Stork|Egret|Magpie|Owl|Crane|Quail|Emu|Rhea|Bison|Elk|Deer|Moose|Llama|Lizard|Snake|Frog|Bass|Carp|Trout|Perch|Koi')
    include('casual-pets','Shih Tzu|Pug|Lab|Corgi|Shiba Inu|Husky|Boxer|Akita|Pom~Pomeranian|Yorkie|Maltese|Poodle|Spaniel|Beagle|Mutt|Collie|Manx|Siamese|Tabby|Bengal|Sphynx|Calico|Persian|Ragdoll|Maine coon|Sphynx cat|Rex rabbit|Bunny|Cavy|Gerbil|Mice|Degu|Chick|Pony|Kid goat|Quail|Hen|Goose|Duck|Dove|Finch|Myna|Macaw|Lory|Galah|Koi|Betta|Guppy|Tetra|Molly|Barb|Danio|Platy|Loach|Tang|Oscar|Goby|Perch|Carp|Snail|Clam|Crab|Prawn|Shrimp|Ant|Bee|Moth|Worm|Mantis|Slug|Skink|Anole|Gecko|Boa|Tegu|Newt|Toad|Frog')
    include('casual-backyard-birds','Waxwing|Phoebe|Flycatcher|Kingbird|Ovenbird|Catbird|Thrasher|Redpoll|Towhee|Bunting|Kinglet|Creeper|Cowbird|Sapsucker|Flicker|Pewee|Gnatcatcher|Vireo|Swift|Grosbeak|Siskin|Warbler|Kingfisher|Nighthawk|Parakeet|Starling|Roadrunner|Quail|Turkey|Grouse|Pheasant|Kite|Falcon|Kestrel|Merlin|Osprey|Owl|Grackle|Redstart|Yellowthroat|Oriole|Crossbill|Junco|Chickadee|Titmouse|Bushtit|Blackbird|Meadowlark|Hawk|Bluebird|Goldfinch')
    include('easy-freshwater','Koi|Ide|Carp|Perch|Pike|Bass|Tench|Dace|Chub|Roach|Gar|Guppy|Bream|Fry|Trout|Minnow|Catfish|Bluegill|Goldfish|Newt|Frog|Toad|Snake|Skink|Lizard|Eft|Mink|Otter|Vole|Muskrat|Raccoon|Moose|Deer|Slug|Snail|Leech|Worm|Beetle|Midge|Gnat|Crane|Egret|Heron|Stork|Duck|Goose|Swan|Coot|Grebe|Gull|Ibis|Rail|Snipe|Loon|Mallard|Kingfisher|Bittern|Osprey|Dipper|Tern|Wader|Blackbird|Dragonfly|Waterbug|Mayfly|Caddisfly|Damselfly')
    include('easy-outdoor-games','Hopscotch|Croquet|Boules|Boules lyonnaises|Pétanque|Hurling|Shinty|Camogie|Bandy|Lacrosse|Frisbee|Ultimate|Foursquare|Netball|Pickleball|Padel|Volleyball|Beachball|Rounders|Stoolball|Softball|Stickball|TeeBall|Handball|Badminton|Quoits|Darts|Paintball|Airsoft|Laser tag|Manhunt|Sardines|Geocaching|Orienteering|Kabaddi|Marbles|Jacks|Conkers|Leapfrog|Catch|Keepaway|Chase|Tag|It|Stuck in the mud|Chicken|Tig|Kubb|Molkky|Horseshoes|Cornhole|Spikeball|Kickball|GaGa|Gaga ball')
    include('casual-minecraft','Baby pig~Piglet|Baby cow~Calf|Baby sheep~Lamb|Baby chicken~Chick|Baby horse~Foal|Baby cat~Kitten|Baby wolf~Pup|Baby goat~Kid|Baby rabbit~Bunny|Baby fox~Cub|Baby panda~Panda cub|Baby turtle~Hatchling|Baby sniffer~Snifflet|Zombie pigman~Pigman|Mooshroom~Mooshroom cow|Vindicator~Johnny|Evoker|Illager|Armorer|Butcher|Cartographer|Cleric|Farmer|Fisherman|Fletcher|Leatherworker|Librarian|Mason|Nitwit|Shepherd|Toolsmith|Weaponsmith|Clownfish|Puffer|Salmon|Cod|Nautilus|Zombie nautilus|Parched|Camel husk|Copper golem|Happy ghast|Ghastling|Creaking|Bogged|Breeze')
    const bakeTools='Skillet|Wok|Crepe pan|Dutch oven|Stock pot|Soup pot|Pasta pot|Saute pan|Roasting pan|Cast iron pan|Cast iron skillet|Nonstick skillet|Nonstick pan|Frying pan|Grill pan|Sauce pot|Oven dish|Casserole dish|Baking dish|Glass dish|Baking tray|Sheet pan|Cookie sheet|Cooling rack|Wire rack|Pizza stone|Pizza peel|Pizza wheel|Pastry brush|Potato ricer|Garlic grater|Cheese slicer|Box grater|Salad tongs|Kitchen tongs|Serving spoon|Slotted spoon|Soup ladle|Wooden spatula|Rubber spatula|Fish spatula|Silicone spatula|Wire whisk|Balloon whisk|Rolling pin|Kitchen scale|Food thermometer|Instant read thermometer|Digital timer|Knife sharpener|Honing steel|Kitchen scissors|Poultry shears|Paring knife|Chef knife|Utility knife|Bread knife|Steak knife|Santoku knife|Carving knife|Meat fork|Meat tenderizer|Vegetable peeler|Julienne peeler|Y peeler|Can opener|Bottle opener|Jar opener|Whisk|Fork|Spoon|Butter knife|Tablespoon|Teaspoon|Mitts|Trivet|Pot lid|Oven glove|Apron|Strainer|Sieve|Funnel|Skewer|Chopstick|Spork|Griddle|Tawa|Tagine|Ramekin|Steamer basket|Bamboo steamer|Chopping block|Kitchen towel|Cheesecloth|Aluminum foil|Parchment paper|Baking paper|Coffee grinder|Hand mixer|Stick blender|Food chopper|Crockpot|Instant pot|Air fryer oven|Rice maker|Gas stove|Electric stove|Induction cooktop|Electric kettle|Electric grill|George Foreman grill|Microwave oven|Toaster oven|Hand blender'
    include('casual-kitchen',bakeTools)
    const toolsMore='Awl|Adze|Bit|Drill bit|Hex bit|Driver bit|Spade bit|Hammer drill|Nail gun|Mallet|Claw hammer|Ball peen hammer|Framing hammer|Rubber mallet|Sledge hammer|Dead blow hammer|Tack hammer|Stubby screwdriver|Torx screwdriver|Phillips head screwdriver|Flat blade screwdriver|Flathead screwdriver|Precision screwdriver|Ratchet screwdriver|Nut driver|Allen wrench|Allen key set|Socket set|Socket wrench|Pipe wrench|Crescent wrench|Combination wrench|Torque wrench|Adjustable spanner|Box end wrench|Open end wrench|Monkey wrench|Hex wrench|Locking pliers|Vise grips|Vice grips|Slip joint pliers|Lineman pliers|Groove joint pliers|Channel locks|Long nose pliers|Needle nose pliers|Cutting pliers|Diagonal cutters|Side cutters|Bolt cutters|Cable cutters|Cable stripper|Crimping tool|Wire stripper|Tin snips|Metal snips|Utility blade|Pocketknife|Swiss army knife|Stanley knife|X acto knife|Folding knife|Razor blade|Paint scraper|Putty knife|Drywall knife|Drywall saw|Wood saw|Coping saw|Keyhole saw|Bow saw|Pruning saw|Hand plane|Block plane|Wood chisel|Cold chisel|Wood file|Metal file|Needle file|Rasp|Sanding block|Sand paper|C clamp|Spring clamp|Bar clamp|Bench vise|Crow bar|Nail puller|Caulk gun|Grease gun|Gimlet|Tap|Die|Punch|Centre punch|Nail set|Wedge|Shim|Square|Try square|Speed square|Framing square|Spirit level|Bubble level|Plumb bob|Chalk line|Steel ruler|Folding ruler|Stud finder|Voltage tester|Test pen|Magnet|Pick|Trowel|Snips|Pliers|Tongs|Shears|Brace|Plane|Chalk|Torch|Saw|File'
    include('casual-fixing-things easy-garage',toolsMore)
    const clothes=combinations('Cotton|Wool|Fleece|Flannel|Thermal|Long sleeve|Short sleeve|Polo|Dress|Button down|Workout|Sports|Running|Hiking|School|Uniform|Soccer|Football|Basketball|Baseball','shirt|top')+'|'+combinations('Gym|Running|Workout|Yoga|Hiking|Pajama|Pyjama|Track|Cargo|Sweat|School|Khaki|Dress|Lounge|Cotton|Linen|Denim','pants|shorts')+'|Ankle socks|Knee high socks|Crew socks|White socks|Black socks|Compression socks|Fuzzy socks|Wool socks|Sports socks|Gym socks|Sneaker socks|Panties|Bikini bottoms|Bikini top|One piece swimsuit|Bathing suit|Swim shorts|Swim trunks|Board shorts|Rash guard|Sports bra|Tank top|Crop top|Halter top|Tube top|Spaghetti strap top|Undershirt|Boxer briefs|Long johns|Thermal underwear|Running tights|Yoga leggings|Blue jeans|Skinny jeans|Baggy jeans|Sweat shorts|Denim skirt|Mini skirt|Maxi skirt|Summer dress|Sun dress|Cocktail dress|Polo dress|Night dress|Sleep shirt|Night shirt|Dressing gown|Bath robe|Zip up hoodie|Pullover hoodie|Hooded sweatshirt|Jean jacket|Denim jacket|Track jacket|Wind breaker|Fleece jacket|Puffer vest|Sweater vest|Lab coat|Work uniform|School uniform|Football jersey|Basketball jersey|Soccer jersey|Baseball jersey|Bandana|Bonnet|Sari|Kilt|Tee|Vest|Tank|Tunic|Chino|Skort|Parka|Bibs|Robe|Cami|Cape|Slip|Cowl|Wrap|Kaftan|Scrubs|Romper|Onesie|Dungarees|Coveralls'
    include('casual-laundry easy-suitcase easy-lost-luggage',clothes)
    include('easy-winter',combinations('Wool|Merino wool|Fleece|Knit|Knitted|Cashmere|Thick|Warm|Thermal|Winter|Ski|Snow|Insulated|Fur','socks|hat|gloves|mittens|scarf|jacket'), 'Puffer|Parka|Coat|Fur|Hood|Wrap|Cowl|Muff|Shawl|Vest|Boots|Layers|Woolens|Jumper|Tuque|Beanie|Balaclava|Turtleneck|Overcoat|Trenchcoat|Raincoat|Hoodie|Cardigan|Pullover|Snowsuit|Ear warmers|Neck gaiter|Face mask|Neck warmer|Base layer|Thermal shirt|Long sleeved shirt|Long underwear|Fleece lined leggings|Fleece lined pants|Down jacket|Down vest|Heated vest|Heated gloves|Shearling coat|Puffer coat|Ski goggles|Woolly hat|Santa hat|Leg warmers|Hand warmers|Snow pants|Snow boots|Ugg boots')
    const travelMore='USB cable|USB C cable|Lightning cable|Phone cord|Charging wire|Charging lead|Phone adapter|Wall plug|Plug adapter|Travel adaptor|Universal adapter|Power brick|Charging brick|Portable battery|Battery bank|Portable phone charger|Wireless charger|Laptop charger|Charging case|Laptop bag|Camera bag|Camera lens|Memory card|SD card|Kindle Paperwhite|Steam Deck|Nintendo Switch Lite|Game Boy|AirPods Pro|Airpods case|Wired earbuds|Wired headphones|Noise cancelling earbuds|Bluetooth earbuds|Headset|Ear phones|Eye mask|Sleeping mask|Sleep aid|Neck cushion|Travel blanket|Travel pillow|Blow up pillow|Back pillow|Small pillow|Small blanket|Compression stockings|Extra shirt|Spare clothes|Spare underwear|Change of underwear|Spare socks|Extra pair of socks|Extra shoes|Walking shoes|Hair brush|Hair ties|Hair clips|Claw clip|Bobby pins|Makeup wipes|Makeup pouch|Travel toiletry bag|Toothbrush case|Travel toothpaste|Mint gum|Chewing gum|Breath mints|Throat lozenges|Painkillers|Allergy medicine|Motion sickness pills|Prescription medication|Inhaler|Insulin|EpiPen|Contact lenses|Contact solution|Contact case|Glasses case|Reading glasses|Spare glasses|Lip moisturizer|Hand lotion|Hand cream|Face cream|Face mist|Face wipes|Baby wipes|Sanitizing wipes|Travel tissues|Empty water bottle|Reusable water bottle|Insulated water bottle|Water flask|Granola bar|Chocolate bar|Bag of chips|Bag of snacks|Protein bar|Sandwich|Fruit snacks|Instant coffee|Tea bags|Playing cards|Deck of cards|Crossword book|Sudoku book|Puzzle book|Coloring book|Sketch pad|Travel journal|Comic book|Paperback book|Guide book|Map|Boarding ticket|Plane tickets|Flight tickets|Train tickets|Hotel reservation|Printed itinerary|Travel documents|Travel insurance|Photo ID|Driver license|Drivers licence|ID card|Health card|Insurance card|Student ID|Bank card|Debit card|Credit cards|Foreign currency|Local currency|Spending money|Emergency cash|House keys|Key ring|Car key|Luggage keys|Spare key|Purse|Wallet|Fanny pack|Day bag|Tote bag|Sling bag|Reusable bag|Plastic bags|Ziplock bags|Packing cubes|Earplugs|Headband|Cap|Hat|Fan|Book|Cash|ID|Pen|Mask|Watch|Chain|Ring|Scarf|Belt|Snack|Tablet|Charger|Cable|Cord|Plug|Case|Comb|Brush|Wipes|Cream|Floss|Meds|Balm|Pills'
    include('casual-carry-on easy-suitcase easy-lost-luggage',travelMore)
    const swimMore='One piece bathing suit|Swim cap|Swim diaper|Swimming trunks|Swim shorts|Swim shirt|Swimming suit|Bikini top|Board shorts|Swimming costume|Bathing costume|Swimming goggles|Prescription goggles|Dive mask|Snorkel mask|Swim fins|Swim flippers|Flotation device|Life vest|Arm floaties|Water wings|Inflatable ring|Rubber duck|Pool float|Inflatable raft|Kick board|Pull buoy|Pool ball|Water gun|Diving toys|Dive sticks|Pool toys|Beach toys|Water toys|Waterproof speaker|Waterproof camera|Waterproof phone case|Waterproof pouch|Phone bag|Wet bag|Dry clothes|Spare towel|Bath towel|Microfiber towel|Beach robe|Swim bag|Towel bag|Sun lotion|Sun cream|Sunblock lotion|SPF 50|Zinc oxide|Aloe vera gel|Lip balm|Sun visor|Baseball cap|Bucket hat|Straw hat|Beach sandals|Shower shoes|Water socks|Aqua shoes|Plastic bag|Ziploc bag|Small cooler|Cold drinks|Bottled water|Bottle of water|Insulated bottle|Juice box|Bag of chips|Fruit snacks|Ice pack|Flipflop|Tubes|Togs|Mat|Ball|Raft|Ring|Mask|Toys|Robe|Shirt|Shawl|Wrap|Dress|Fins|Food|Book|Money|Music|Radio|Shoes|Brush|Comb|SPF|Keys|ID'
    include('casual-beach-day easy-at-the-pool',swimMore)
    const campMore='Tent poles|Tent pegs|Tent stakes|Tent footprint|Ground cloth|Ground sheet|Rain fly|Waterproof tarp|Waterproof matches|Fire starter kit|Firewood|Kindling|Lighter fluid|Charcoal grill|Portable stove|Propane stove|Camp stove|Gas canister|Camping gas|Gas bottle|Gas burner|Portable grill|Cooking gear|Mess kit|Camping cookware|Frying pan|Dutch oven|Cast iron skillet|Metal mug|Enamel cup|Coffee pot|Coffee press|Instant coffee|Hot chocolate|Canned beans|Canned food|Freeze dried food|Dried fruit|Energy bars|Hot dogs|Chocolate bars|Graham crackers|Smore supplies|Roasting sticks|Hot dog sticks|Water jug|Water purification tablets|Water filter bottle|Hydration pack|Bear canister|Bear bell|Bug net|Mosquito net|Bug repellent|Mosquito spray|Tick remover|First aid supplies|Blister pads|Pocket torch|Head torch|Flash light|Rechargeable lantern|Spare batteries|Portable power station|Solar panel|Satellite phone|Satellite messenger|Map and compass|Trail map|Paper map|Emergency radio|Emergency whistle|Survival kit|Survival knife|Folding saw|Camping axe|Tent hammer|Small shovel|Camp shovel|Pocket tool|Leatherman|Carabiners|Bungee cords|Patches|Repair kit|Sewing kit|Dry socks|Hiking boots|Walking stick|Trekking poles|Camp shoes|Sleeping mat|Foam pad|Self inflating mattress|Air bed|Air pump|Folding table|Camping stool|Collapsible chair|Picnic blanket|Hammock straps|Bin bags|Toilet paper|Travel soap|Camp shower|Wash cloth|Wet wipes|Tissues|Cot|Saw|Axe|Hat|Pole|Pad|Foam|Mat|Cup|Pot|Mug|Fork|Pan|Tin|Can|Gas|Oil|Food|Tea|Map|Log|Flint|String|Tape|Boot|Rag|Bowl|Hood|Vest|Net|Flag|Mask|Soap|Mitt|Boots|GPS|Radio|Stool|Bed|Quilt|Clock'
    include('casual-camping easy-garage',campMore)
    include('casual-rainy-day','Foldable umbrella|Folding umbrella|Travel umbrella|Clear umbrella|Beach umbrella|Patio umbrella|Big umbrella|Mini umbrella|Golf umbrella|Automatic umbrella|Rain hat|Rain hood|Rain cape|Rain boots|Rain suit|Rain overalls|Rain pants|Rain gear|Rain cover|Rain cover for backpack|Pack cover|Backpack rain cover|Bag cover|Plastic poncho|Disposable poncho|Hooded raincoat|Hooded jacket|Wind cheater|Water resistant jacket|Water repellent spray|Waterproof coat|Waterproof pants|Waterproof shoes|Waterproof boots|Waterproof hat|Waterproof phone case|Waterproof bag|Waterproof container|Waterproof cover|Waterproof backpack|Waterproof fabric|Waterproof tarp|Waxed canvas|Gore Tex jacket|Rubber coat|Rubber boots|Plastic sheet|Garbage sack|Bin liner|Trash can lid|Plastic wrap|Plastic folder|Zipper bag|Zip lock bag|Zip top bag|Sandwich bag|Plastic tote|Dry sack|Phone pouch|Shower cap|Towel|Newspaper|Cardboard|Cardboard box|Car roof|Bus stop shelter|Bus stop|Covered walkway|Building entrance|Door frame|Doorway|Roof overhang|Covered porch|Umbrella hat|Camping tent|Tree canopy|Under a tree|Stay inside|Staying indoors|Go inside|Take shelter')
  }
  // Country names from Intl.DisplayNames (en, es, fr, de, it, pt, nl).
  aliases('world-un world-africa world-eu-members easy-europe easy-asia easy-island-countries easy-pacific easy-passport',[
    "Andorre~Andorra",
    "United Arab Emirates~Emiratos Árabes Unidos~Émirats arabes unis~Vereinigte Arabische Emirate~Emirati Arabi Uniti~Emirados Árabes Unidos~Verenigde Arabische Emiraten",
    "Afganistán~Afeganistão~Afghanistan",
    "Antigua & Barbuda~Antigua y Barbuda~Antigua-et-Barbuda~Antigua und Barbuda~Antigua e Barbuda~Antigua en Barbuda",
    "Albanien~Albania~Albanie",
    "Armenien~Armenia~Arménie",
    "Argentine~Argentinien~Argentina~Argentinië",
    "Autriche~Österreich~Austria~Oostenrijk",
    "Australien~Australia~Australie",
    "Azerbaijan~Azerbaiyán~Azerbaïdjan~Aserbaidschan~Azerbaigian~Azerbaijão~Azerbeidzjan",
    "Bosnia & Herzegovina~Bosnia y Herzegovina~Bosnie-Herzégovine~Bosnien und Herzegowina~Bosnia ed Erzegovina~Bósnia e Herzegovina~Bosnië en Herzegovina",
    "Barbade~Barbados",
    "Bangladés~Bangladesch~Bangladesh",
    "Belgium~Belgique~Belgien~Belgio~Bélgica~België",
    "Burquina Faso~Burkina Faso",
    "Bulgarie~Bulgarien~Bulgaria~Bulgarije",
    "Bahrain~Baréin~Bahreïn",
    "Brunei Darussalam~Brunei",
    "Bolivie~Bolivien~Bolivia",
    "Brazil~Brésil~Brasilien~Brasile~Brasil~Brazilië",
    "Bután~Bhoutan~Butão~Bhutan",
    "Botsuana~Botswana",
    "Bielorrusia~Biélorussie~Bielorussia~Bielorrússia~Belarus",
    "Belice~Belize",
    "Kanada~Canada",
    "Central African Republic~République centrafricaine~Zentralafrikanische Republik~Repubblica Centrafricana~República Centroafricana~Centraal-Afrikaanse Republiek",
    "Switzerland~Suiza~Suisse~Schweiz~Svizzera~Suíça~Zwitserland",
    "Cile~Chile~Chili",
    "Cameroon~Cameroun~Kamerun~Camerún~Camarões~Kameroen",
    "Chine~Cina~China",
    "Colombie~Kolumbien~Colombia",
    "Serbie~Serbien~Serbia~Sérvia~Servië",
    "Kuba~Cuba",
    "Chypre~Zypern~Cipro~Chipre~Cyprus",
    "Czechia~Chequia~Tchéquie~Tschechien~Cechia~Tchéquia~Tsjechië",
    "Germany~Alemania~Allemagne~Deutschland~Germania~Alemanha~Duitsland",
    "Germany~Alemania~Allemagne~Deutschland~Germania~Alemanha~Duitsland",
    "Yibuti~Dschibuti~Gibuti~Djibuti~Djibouti",
    "Denmark~Danemark~Danimarca~Dinamarca~Denemarken",
    "Dominique~Dominica",
    "Dominican Republic~République dominicaine~Dominikanische Republik~Repubblica Dominicana~República Dominicana~Dominicaanse Republiek",
    "Algérie~Algerien~Algeria~Argelia~Algerije",
    "Équateur~Equador~Ecuador",
    "Estonie~Estonia~Estland",
    "Egypt~Egipto~Ägypten~Egitto~Egito~Égypte",
    "Érythrée~Eritreia~Eritrea",
    "Spain~España~Espagne~Spanien~Spagna~Espanha~Spanje",
    "Ethiopia~Äthiopien~Etiopía~Éthiopie",
    "Finlande~Finnland~Finlandia~Finland",
    "Fiyi~Fidji~Fidschi~Figi~Fiji",
    "Micronésie~Mikronesien~Micronesia",
    "France~Frankreich~Francia~França~Frankrijk",
    "France~Frankreich~Francia~França~Frankrijk",
    "Gabun~Gabão~Gabon",
    "Grenade~Granada~Grenada",
    "Georgien~Georgia~Géorgie",
    "Gana~Ghana",
    "Gambie~Gambia",
    "Guinea~Guiné~Guinée",
    "Equatorial Guinea~Guinea Ecuatorial~Guinée équatoriale~Äquatorialguinea~Guinea Equatoriale~Guiné Equatorial~Equatoriaal-Guinea",
    "Greece~Grèce~Griechenland~Grecia~Griekenland",
    "Guinea-Bisáu~Guinea-Bissau~Guiné-Bissau~Guinée-Bissau",
    "Guiana~Guyana",
    "Croatia~Croatie~Kroatien~Croazia~Croacia~Kroatië",
    "Hungary~Hongrie~Ungarn~Ungheria~Hungría~Hongarije",
    "Burquina Faso~Burkina Faso",
    "Indonesien~Indonesia~Indonésie",
    "Ireland~Irlande~Irland~Irlanda~Ierland",
    "Israele~Israel",
    "Inde~Indien~India",
    "Iraq~Iraque~Irak",
    "Irã~Iran",
    "Iceland~Islande~Island~Islanda~Islandia~IJsland",
    "Italy~Italien~Italia~Italie",
    "Jamaïque~Jamaika~Giamaica~Jamaica",
    "Jordan~Jordanien~Giordania~Jordania~Jordanie",
    "Japón~Giappone~Japão~Japan",
    "Kenya~Quênia~Kenia",
    "Kyrgyzstan~Kirguistán~Kirghizstan~Kirgisistan~Kirghizistan~Quirguistão~Kirgizië",
    "Cambodia~Camboya~Cambodge~Kambodscha~Cambogia~Camboja~Cambodja",
    "Quiribati~Kiribati",
    "Comoros~Comoras~Komoren~Comore~Comores~Comoren",
    "North Korea~Corea del Norte~Corée du Nord~Nordkorea~Corea del Nord~Coreia do Norte~Noord-Korea",
    "South Korea~Corea del Sur~Corée du Sud~Südkorea~Corea del Sud~Coreia do Sul~Zuid-Korea",
    "Koweït~Kuwait~Koeweit",
    "Kazajistán~Kazakhstan~Kasachstan~Kazakistan~Cazaquistão~Kazachstan",
    "Lebanon~Liban~Líbano~Libanon",
    "Lesoto~Lesotho",
    "Lithuania~Lituanie~Litauen~Lituania~Litouwen",
    "Luxembourg~Lussemburgo~Luxemburgo~Luxemburg",
    "Latvia~Lettonie~Lettland~Lettonia~Letonia~Letland",
    "Libya~Libye~Libyen~Libia~Libië",
    "Morocco~Marruecos~Maroc~Marocco~Marrocos~Marokko",
    "Moldova~Republik Moldau~Moldavia~Moldavie",
    "Madagascar~Madagaskar",
    "Marshall Islands~Islas Marshall~Îles Marshall~Marshallinseln~Isole Marshall~Ilhas Marshall~Marshalleilanden",
    "North Macedonia~Macedonia del Norte~Macédoine du Nord~Nordmazedonien~Macedonia del Nord~Macedônia do Norte~Noord-Macedonië",
    "Mongolei~Mongolia~Mongolie",
    "Mauretanien~Mauritania~Mauritanie",
    "Malte~Malta",
    "Maurice~Mauricio~Mauritius",
    "Maldives~Malediven~Maldive~Maldivas~Maldiven",
    "Malaui~Malawi",
    "Mexique~Mexiko~Messico~Mexico",
    "Malaisie~Malaysia~Malasia~Maleisië",
    "Mosambik~Mozambico~Moçambique~Mozambique",
    "Namibia~Namibie",
    "Netherlands~Países Bajos~Pays-Bas~Niederlande~Paesi Bassi~Países Baixos~Nederland",
    "Norway~Norvège~Norwegen~Norvegia~Noruega~Noorwegen",
    "New Zealand~Nueva Zelanda~Nouvelle-Zélande~Neuseeland~Nuova Zelanda~Nova Zelândia~Nieuw-Zeeland",
    "Omã~Oman",
    "Pérou~Peru",
    "Papua New Guinea~Papúa Nueva Guinea~Papouasie-Nouvelle-Guinée~Papua-Neuguinea~Papua Nuova Guinea~Papua-Nova Guiné~Papoea-Nieuw-Guinea",
    "Philippines~Philippinen~Filippine~Filipinas~Filipijnen",
    "Paquistão~Pakistan",
    "Poland~Pologne~Polonia~Polen",
    "Portogallo~Portugal",
    "Palaos~Palau",
    "Paraguai~Paraguay",
    "Katar~Catar~Qatar",
    "Simbabwe~Zimbabue~Zimbabwe",
    "Rumanía~Roumanie~Rumänien~Romania~Romênia~Roemenië",
    "Serbie~Serbien~Serbia~Sérvia~Servië",
    "Rusia~Russie~Russland~Russia~Rusland",
    "Ruanda~Rwanda",
    "Saudi Arabia~Arabia Saudí~Arabie saoudite~Saudi-Arabien~Arabia Saudita~Saoedi-Arabië",
    "Solomon Islands~Islas Salomón~Îles Salomon~Salomonen~Isole Salomone~Ilhas Salomão~Salomonseilanden",
    "Seychelles~Seicheles~Seychellen",
    "Soudan~Sudan~Sudão~Soedan",
    "Sweden~Suède~Schweden~Svezia~Suecia~Zweden",
    "Singapour~Singapur~Singapura~Singapore",
    "Slowenien~Slovenia~Eslovenia~Slovénie",
    "Slovakia~Slovaquie~Slowakei~Slovacchia~Eslovaquia~Slowakije",
    "Sierra Leona~Serra Leoa~Sierra Leone",
    "Saint-Marin~San Marino",
    "Somalia~Somalie",
    "Surinam~Suriname",
    "South Sudan~Sudán del Sur~Soudan du Sud~Südsudan~Sudão do Sul~Zuid-Soedan",
    "São Tomé & Príncipe~Santo Tomé y Príncipe~Sao Tomé-et-Principe~São Tomé und Príncipe~São Tomé e Príncipe~Sao Tomé en Principe",
    "Rusia~Russie~Russland~Russia~Rusland",
    "Salvador~El Salvador",
    "Syria~Syrien~Siria~Syrie",
    "Esuatini~Essuatíni~Eswatini",
    "Chad~Tchad~Tschad~Ciad~Chade~Tsjaad",
    "Thaïlande~Thailandia~Tailandia~Thailand",
    "Tajikistan~Tayikistán~Tadjikistan~Tadschikistan~Tagikistan~Tadjiquistão~Tadzjikistan",
    "Timor oriental~Timor Est~Timor-Leste~Oost-Timor",
    "Turcomenistão~Turkmenistan",
    "Túnez~Tunisie~Tunesien~Tunisia~Tunesië",
    "Timor oriental~Timor Est~Timor-Leste~Oost-Timor",
    "Türkiye~Turquie~Türkei~Turchia~Turquía~Turkije",
    "Trinidad & Tobago~Trinidad y Tobago~Trinité-et-Tobago~Trinidad und Tobago~Trinidad e Tobago~Trinidad en Tobago",
    "Tanzanie~Tansania~Tanzania",
    "Ukraine~Ucraina~Ucrania~Oekraïne",
    "Ouganda~Uganda~Oeganda",
    "United Kingdom~Royaume-Uni~Vereinigtes Königreich~Regno Unito~Reino Unido~Verenigd Koninkrijk",
    "Uruguai~Uruguay",
    "Ouzbékistan~Usbekistan~Uzbekistan~Uzbequistão~Oezbekistan",
    "Vatican City~Ciudad del Vaticano~État de la Cité du Vatican~Vatikanstadt~Città del Vaticano~Cidade do Vaticano~Vaticaanstad",
    "Vietnã~Vietnam",
    "Vietnã~Vietnam",
    "Yemen~Iêmen~Jemen",
    "Yemen~Iêmen~Jemen",
    "Serbie~Serbien~Serbia~Sérvia~Servië",
    "South Africa~Afrique du Sud~Südafrika~Sudáfrica~África do Sul~Zuid-Afrika",
    "Zambie~Sambia~Zambia",
    "Simbabwe~Zimbabue~Zimbabwe"
  ].join('|'))

  // Resolve aliases against existing entries first so saved names retain their points.
  function extend(question,candidates) {
    const tiers=question.tiers.map(tier=>tier.split('|').filter(Boolean).map(row=>row.split('~')))
    const lookup=new Map()
    for(const row of tiers.flat()) {
      for(const name of row) lookup.set(normalize(name),row)
    }
    for(const candidate of candidates) {
      const forms=candidate.split('~').filter(name=>name && (!question.variant || question.acceptsName(name)))
      if(!forms.length) continue
      let row
      for(const form of forms) {
        row=lookup.get(normalize(form))
        if(row) break
      }
      if(!row) {
        row=[]
        tiers[1].push(row)
      }
      for(const name of forms) {
        const key=normalize(name)
        if(!key || lookup.has(key)) continue
        lookup.set(key,row)
        row.push(name)
      }
    }
    question.tiers=tiers.map(tier=>tier.map(row=>row.join('~')).join('|'))
  }
  for(const [id,rows] of additions) extend(cards.get(id),rows)
  const sources=new Map()
  for(const q of CASUAL_BANK) {
    if(!q.variant) continue
    if(!sources.has(q.sourceId)) sources.set(q.sourceId,names(q.sourceId))
    extend(q,sources.get(q.sourceId))
  }
})()
