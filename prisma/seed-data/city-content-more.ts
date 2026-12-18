// City content — Uttarakhand, Himachal Pradesh, Madhya Pradesh, Maharashtra, Bihar and Gujarat.
// Facts should be reviewed by the business before launch.
import { compact, type CompactContent } from "./city-content-helpers";

const more: Record<string, CompactContent> = {
  // ── Uttarakhand ──
  auli: {
    tag: "Ski slopes and Himalayan views above Joshimath",
    hook: "Hill Transfers from Rishikesh & Dehradun",
    intro:
      "Auli is a Himalayan meadow above Joshimath, known for skiing in winter and wide views of Nanda Devi and the surrounding peaks. It is reached by a long mountain drive from Rishikesh or Dehradun along the Alaknanda valley, often combined with Badrinath. Our drivers are experienced on Garhwal roads and plan the journey with overnight stops where needed.",
    local:
      "Transfers from Dehradun airport, Rishikesh and Haridwar, Joshimath–Auli drops, and combined Badrinath and Auli tours in SUVs and Tempo Travellers.",
    tips: [
      "The drive from Rishikesh takes most of a day; an overnight stop on the way makes it easier.",
      "Ski season is roughly January to March, depending on snowfall.",
      "Landslides can close roads in the monsoon — keep your plans flexible.",
    ],
    see: ["Auli ski slopes", "Gorson Bugyal", "Joshimath", "Auli artificial lake"],
    desc: "Taxi to Auli from Dehradun, Rishikesh and Haridwar, with combined Badrinath and Auli tours by experienced hill drivers.",
  },
  badrinath: {
    tag: "Char Dham shrine of Lord Vishnu",
    hook: "Char Dham Yatra Cabs",
    intro:
      "Badrinath, on the Alaknanda river high in the Garhwal Himalaya, is one of the four Char Dham shrines and one of the holiest Vishnu temples in India. The temple opens from late April or May to around November, depending on dates announced each year. The road from Rishikesh passes the river confluences at Devprayag, Rudraprayag and Karnaprayag, and our experienced hill drivers plan the journey with safe overnight stops.",
    local:
      "Char Dham and Do Dham packages, transfers from Haridwar, Rishikesh and Dehradun, and onward trips to Mana village, Auli and Kedarnath.",
    tips: [
      "Check the official opening date and register for the yatra before you travel.",
      "Avoid travelling on hill roads after dark; we plan overnight halts.",
      "Mana village, near the Tibet border, is a short drive from the temple.",
    ],
    see: ["Badrinath Temple", "Mana Village", "Tapt Kund", "Vasudhara Falls"],
    desc: "Book a taxi for Badrinath yatra from Haridwar, Rishikesh and Dehradun, including Char Dham and Do Dham tours with experienced hill drivers.",
  },
  dehradun: {
    tag: "Doon valley capital and gateway to Mussoorie",
    hook: "Airport, Mussoorie & Char Dham Cabs",
    intro:
      "Dehradun, Uttarakhand's capital, sits in the Doon valley between the Shivaliks and the Himalaya. Jolly Grant Airport serves both the city and Rishikesh, and Mussoorie is a short climb away. We meet flights and trains, run local sightseeing to Robber's Cave, Sahastradhara and the Forest Research Institute, and start Char Dham yatras from here.",
    local:
      "Jolly Grant airport and station transfers, Mussoorie and Dhanaulti trips, Rishikesh and Haridwar drops, and Char Dham yatra packages.",
    tips: [
      "Mussoorie gets crowded on weekends; leave early to beat the traffic up the hill.",
      "Jolly Grant airport is on the Rishikesh side of the city.",
      "Book Char Dham vehicles well in advance for May and June.",
    ],
    see: ["Forest Research Institute", "Robber's Cave", "Sahastradhara", "Mindrolling Monastery"],
    desc: "Taxi service in Dehradun for Jolly Grant airport transfers, Mussoorie trips, Rishikesh and Haridwar drops and Char Dham yatra cabs.",
  },
  haldwani: {
    tag: "Gateway to the Kumaon hills",
    hook: "Nainital, Kumaon & Delhi Cabs",
    intro:
      "Haldwani and neighbouring Kathgodam form the gateway to the Kumaon hills, where the plains end and the roads climb towards Nainital, Bhimtal, Ranikhet and Almora. Kathgodam station is the last railhead, so many hill holidays begin with a pickup here. Our drivers know the Kumaon roads well and plan stops at lakes and viewpoints along the way.",
    local:
      "Kathgodam station pickups, Nainital, Bhimtal, Ranikhet, Almora and Mukteshwar trips, and outstation cabs to Delhi, Corbett and Bareilly.",
    tips: [
      "Share your train number for Kathgodam pickups — the Delhi trains arrive early morning.",
      "Nainital restricts vehicles at peak times; we plan drop points accordingly.",
      "An SUV or MUV is more comfortable on the hill roads with luggage.",
    ],
    see: ["Kathgodam", "Bhimtal (nearby)", "Sheetla Devi Temple", "Gaula river"],
    desc: "Book a taxi in Haldwani and Kathgodam for station pickups and hill trips to Nainital, Bhimtal, Ranikhet, Almora and Corbett.",
  },
  kashipur: {
    tag: "Kumaon foothills near Corbett",
    hook: "Corbett, Nainital & Delhi Cabs",
    intro:
      "Kashipur is an industrial town in the Kumaon foothills, close to Jim Corbett National Park and the Ramnagar gate. Its paper and manufacturing units bring business travellers, while holidaymakers pass through on their way to Corbett, Nainital and Ranikhet. The Chaiti Mela at the Bal Sundari temple draws large crowds each spring.",
    local:
      "Local and corporate hire, Corbett and Ramnagar transfers, and outstation cabs to Nainital, Ranikhet, Moradabad and Delhi.",
    tips: [
      "Ramnagar, the main Corbett base, is a short drive.",
      "The Chaiti Mela brings heavy crowds — plan around it.",
      "Delhi trips go via Moradabad; allow time for highway traffic.",
    ],
    see: ["Bal Sundari Temple", "Giri Sarovar", "Jim Corbett National Park (nearby)"],
    desc: "Taxi service in Kashipur for Corbett and Ramnagar trips, business travel and outstation cabs to Nainital, Ranikhet and Delhi.",
  },
  kedarnath: {
    tag: "Char Dham shrine of Lord Shiva",
    hook: "Char Dham Yatra Cabs to Gaurikund",
    intro:
      "Kedarnath, one of the twelve Jyotirlingas and a Char Dham shrine, stands high in the Garhwal Himalaya at the head of the Mandakini valley. Vehicles go only as far as Sonprayag, from where shuttles run to Gaurikund and pilgrims walk, ride or take a helicopter for the final stretch. We drive pilgrims from Haridwar, Rishikesh and Dehradun to Sonprayag and wait for the return.",
    local:
      "Transfers to Sonprayag, Guptkashi and Phata helipads, Char Dham and Do Dham tours, and return pickups after darshan.",
    tips: [
      "The temple opens around April–May and closes around Diwali; check announced dates.",
      "Register for the yatra and book helicopter tickets through official channels only.",
      "The trek is long and steep; build in a rest day and avoid hill driving after dark.",
    ],
    see: ["Kedarnath Temple", "Bhairavnath Temple", "Gaurikund", "Triyuginarayan (nearby)"],
    desc: "Taxi for Kedarnath yatra from Haridwar, Rishikesh and Dehradun to Sonprayag and the helipads, including Char Dham and Do Dham tours.",
  },
  mussoorie: {
    tag: "The queen of the hills above Dehradun",
    hook: "Hill Station & Airport Cabs",
    intro:
      "Mussoorie sits on a ridge above Dehradun with views of the Doon valley and the snow peaks of the Garhwal Himalaya. Visitors stroll the Mall Road, ride the ropeway to Gun Hill and walk to Lal Tibba in Landour, the quieter cantonment above the town. Most come up from Dehradun station or Jolly Grant Airport, and many continue to Dhanaulti or Kempty Falls.",
    local:
      "Dehradun airport and station transfers, Kempty Falls, Dhanaulti and George Everest sightseeing, and outstation cabs to Rishikesh, Haridwar and Delhi.",
    tips: [
      "Weekend and holiday traffic on the hill road can be slow — start early.",
      "Parking near the Mall Road is limited; the driver drops you and waits nearby.",
      "Landour's lanes are narrow and best explored on foot.",
    ],
    see: ["Mall Road", "Gun Hill", "Kempty Falls", "Landour", "George Everest's House"],
    desc: "Book a taxi to Mussoorie from Dehradun airport or station, with sightseeing to Kempty Falls, Dhanaulti and Landour and trips to Rishikesh and Delhi.",
  },
  nainital: {
    tag: "The lake town of Kumaon",
    hook: "Hill Station & Kathgodam Cabs",
    intro:
      "Nainital is built around a crescent-shaped lake in the Kumaon hills, with the Mall Road along one side and the Naina Devi temple at its head. Visitors combine it with Bhimtal, Sattal and Naukuchiatal, and often continue to Ranikhet, Mukteshwar or Corbett. Most arrive by train at Kathgodam or drive up from Delhi, and we handle both.",
    local:
      "Kathgodam pickups, lake-circuit sightseeing, and outstation cabs to Ranikhet, Almora, Mukteshwar, Corbett and Delhi.",
    tips: [
      "Vehicle entry and parking in Nainital is restricted at peak times.",
      "The lake circuit of Bhimtal, Sattal and Naukuchiatal fits into one day.",
      "Book early for summer holidays and long weekends.",
    ],
    see: ["Naini Lake", "Naina Devi Temple", "Snow View Point", "Tiffin Top"],
    desc: "Taxi service in Nainital for Kathgodam pickups, lake sightseeing and trips to Bhimtal, Ranikhet, Mukteshwar, Corbett and Delhi.",
  },
  rishikesh: {
    tag: "Yoga capital on the Ganga",
    hook: "Airport, Char Dham & Outstation Cabs",
    intro:
      "Rishikesh, where the Ganga leaves the Himalaya, is famous for its ashrams, yoga schools and the Lakshman Jhula and Ram Jhula footbridges. The evening Ganga aarti at Triveni Ghat and Parmarth Niketan draws visitors every day. Rishikesh is also the starting point for the Char Dham yatra and for river rafting, and Dehradun airport is close by.",
    local:
      "Jolly Grant airport transfers, Haridwar and Dehradun drops, rafting point pickups, Char Dham yatra packages, and cabs to Delhi and Mussoorie.",
    tips: [
      "Vehicles cannot cross the footbridges; the driver drops you on the right bank for your ashram.",
      "Rafting is usually closed during the monsoon.",
      "Char Dham vehicles for May and June should be booked well in advance.",
    ],
    see: ["Lakshman Jhula", "Ram Jhula", "Triveni Ghat", "Neelkanth Mahadev Temple"],
    desc: "Book a taxi in Rishikesh for Dehradun airport transfers, Haridwar trips, Char Dham yatra cabs and outstation travel to Delhi and Mussoorie.",
  },
  roorkee: {
    tag: "IIT town near Haridwar",
    hook: "Haridwar, Dehradun & Delhi Cabs",
    intro:
      "Roorkee is home to IIT Roorkee, one of India's oldest engineering institutions, and to the Upper Ganga Canal, an engineering landmark of the 19th century. It lies just south of Haridwar, so students, parents and pilgrims use our cars for Haridwar, Rishikesh, Dehradun airport and Delhi trips. The nearby Piran Kaliyar dargah also draws many visitors.",
    local:
      "Campus pickups, Roorkee station transfers, Piran Kaliyar visits, and outstation cabs to Haridwar, Rishikesh, Dehradun and Delhi.",
    tips: [
      "Haridwar is a short drive — easy for an evening aarti trip.",
      "Avoid Kanwar Yatra weeks for Haridwar travel when highways are diverted.",
      "Dehradun airport is often more convenient than Delhi for some flights.",
    ],
    see: ["IIT Roorkee", "Piran Kaliyar Sharif", "Upper Ganga Canal"],
    desc: "Taxi service in Roorkee for IIT campus travel, Piran Kaliyar visits and trips to Haridwar, Rishikesh, Dehradun and Delhi.",
  },

  // ── Himachal Pradesh ──
  kasauli: {
    tag: "Quiet colonial hill town above Chandigarh",
    hook: "Hill Trips from Chandigarh & Delhi",
    intro:
      "Kasauli is a small cantonment hill town in the Shivaliks, quieter than Shimla and within easy reach of Chandigarh. Its pine forests, colonial church and the views from Monkey Point and Sunset Point make it a popular weekend escape. Most visitors drive up from Chandigarh, Panchkula or Delhi, and some continue to Shimla.",
    local:
      "Chandigarh airport and station transfers, weekend trips from Delhi NCR, and onward cabs to Shimla, Solan and Chail.",
    tips: [
      "Monkey Point is inside an Air Force area; carry ID and check visiting hours.",
      "Weekend traffic from Chandigarh can be heavy — leave early.",
      "Chail and Shimla make easy onward stops.",
    ],
    see: ["Christ Church", "Monkey Point", "Sunset Point", "Gilbert Trail"],
    desc: "Book a taxi to Kasauli from Chandigarh, Mohali and Delhi, with onward trips to Shimla, Solan and Chail.",
  },
  manali: {
    tag: "Kullu valley and the road to Rohtang",
    hook: "Hill Station & Outstation Cabs",
    intro:
      "Manali, at the head of the Kullu valley, is one of India's most popular mountain destinations, with the Hadimba temple, Old Manali and Solang valley close at hand. The Atal Tunnel now opens year-round access to Sissu and Lahaul, while Rohtang Pass needs a permit and is open only in season. Most visitors drive up from Chandigarh or Delhi, and our drivers are experienced on these mountain roads.",
    local:
      "Local sightseeing, Solang and Atal Tunnel trips, Bhuntar airport transfers, and outstation cabs to Chandigarh, Delhi, Shimla and Kasol.",
    tips: [
      "Rohtang Pass needs a vehicle permit that is limited each day — book well ahead.",
      "Snow can close roads above Manali; we check conditions before every trip.",
      "From Delhi, an overnight drive or an early start is recommended.",
    ],
    see: ["Hadimba Temple", "Solang Valley", "Atal Tunnel", "Old Manali", "Vashisht hot springs"],
    desc: "Taxi service in Manali for sightseeing, Solang and Atal Tunnel trips, Bhuntar airport transfers and cabs to Chandigarh, Delhi and Shimla.",
  },
  shimla: {
    tag: "The former summer capital of British India",
    hook: "Hill Station & Outstation Cabs",
    intro:
      "Shimla was the summer capital of British India, and its Mall Road, Ridge and Christ Church still carry that colonial character. Kufri, Mashobra and Naldehra are popular nearby excursions, and many travellers continue to Manali, Kinnaur or Spiti. Most arrive by road from Chandigarh, or by the toy train from Kalka, and we pick up from either.",
    local:
      "Chandigarh airport and Kalka station transfers, Kufri, Mashobra and Naldehra sightseeing, and onward cabs to Manali, Kinnaur and Delhi.",
    tips: [
      "Private vehicles are restricted on the Mall Road and Ridge; the driver drops you nearby.",
      "Snowfall in winter can close roads beyond Kufri.",
      "Combine Shimla and Manali for a classic week-long Himachal circuit.",
    ],
    see: ["The Ridge and Mall Road", "Jakhoo Temple", "Christ Church", "Kufri", "Viceregal Lodge"],
    desc: "Book a taxi in Shimla for Chandigarh airport and Kalka transfers, Kufri sightseeing and outstation trips to Manali, Kinnaur and Delhi.",
  },

  // ── Madhya Pradesh ──
  bhopal: {
    tag: "City of lakes and the road to Sanchi",
    hook: "Airport, Sanchi & Outstation Cabs",
    intro:
      "Bhopal, the capital of Madhya Pradesh, is known as the city of lakes, with the Upper Lake at its heart. It is the base for visiting Sanchi's Buddhist stupas and the Bhimbetka rock shelters, both UNESCO World Heritage Sites, and the Shiva temple at Bhojpur. We handle Raja Bhoj Airport and station transfers, city sightseeing and longer trips across the state.",
    local:
      "Airport and station transfers, Sanchi, Bhimbetka and Bhojpur day trips, and outstation cabs to Indore, Ujjain, Pachmarhi and Jabalpur.",
    tips: [
      "Sanchi and Bhimbetka are in opposite directions; plan them on separate half days.",
      "Pachmarhi, the state's hill station, is a scenic weekend trip.",
      "The Van Vihar park is best in early morning or late afternoon.",
    ],
    see: ["Upper Lake", "Taj-ul-Masajid", "Sanchi Stupa", "Bhimbetka rock shelters", "Tribal Museum"],
    desc: "Taxi service in Bhopal for airport transfers, Sanchi and Bhimbetka day trips and outstation cabs to Indore, Ujjain, Pachmarhi and Jabalpur.",
  },
  chhatarpur: {
    tag: "Bundelkhand town on the way to Khajuraho",
    hook: "Khajuraho, Orchha & Local Cabs",
    intro:
      "Chhatarpur, in Madhya Pradesh's Bundelkhand region, is the district town closest to the Khajuraho temples and is named after the Bundela king Chhatrasal. Bageshwar Dham at Garha village has recently drawn very large numbers of devotees. We run trips from Chhatarpur to Khajuraho, Orchha, Jhansi and Panna National Park, and handle Khajuraho airport transfers.",
    local:
      "Khajuraho airport and temple trips, Bageshwar Dham visits, and outstation cabs to Orchha, Jhansi, Panna and Satna.",
    tips: [
      "Khajuraho is close enough for a half-day visit.",
      "Bageshwar Dham sees very heavy crowds on special days — start early.",
      "Panna safaris are booked separately; we time the drive to your slot.",
    ],
    see: ["Bageshwar Dham", "Khajuraho temples (nearby)", "Maharaja Chhatrasal Museum"],
    desc: "Book a taxi in Chhatarpur (MP) for Khajuraho, Bageshwar Dham, Orchha, Jhansi and Panna trips, plus Khajuraho airport transfers.",
  },
  gwalior: {
    tag: "Hilltop fort city of the Scindias",
    hook: "Fort Tours, Orchha & Outstation Cabs",
    intro:
      "Gwalior is dominated by its hilltop fort, with the Man Singh Palace, the Sas-Bahu temples and the Teli ka Mandir inside its walls. The Jai Vilas Palace, home of the Scindia family, houses a well-known museum. Gwalior is a convenient stop between Agra and Jhansi, and a starting point for Orchha, Datia and Shivpuri.",
    local:
      "Station and airport transfers, fort and palace sightseeing, and outstation cabs to Agra, Orchha, Jhansi, Datia and Shivpuri.",
    tips: [
      "The fort is large; keep the car to move between its gates and temples.",
      "The evening sound-and-light show at the fort is worth staying for.",
      "Orchha and Datia combine well in one day.",
    ],
    see: ["Gwalior Fort", "Jai Vilas Palace", "Sas-Bahu Temples", "Tomb of Tansen"],
    desc: "Taxi service in Gwalior for fort and palace sightseeing, airport and station transfers, and cabs to Agra, Orchha, Jhansi and Datia.",
  },
  indore: {
    tag: "Madhya Pradesh's commercial capital",
    hook: "Airport, Ujjain & Omkareshwar Cabs",
    intro:
      "Indore is Madhya Pradesh's largest city and its business hub, known for its food at Sarafa and Chhappan Dukan and for the Rajwada palace. It is the usual arrival point for pilgrims visiting Mahakaleshwar in Ujjain and Omkareshwar, two of the twelve Jyotirlingas. We handle Devi Ahilyabai Holkar Airport transfers and run both pilgrimages as day trips.",
    local:
      "Airport and station transfers, Ujjain and Omkareshwar day trips, Mandu and Maheshwar excursions, and corporate hire.",
    tips: [
      "Ujjain and Omkareshwar can be combined in one long day, or done separately.",
      "Mandu and Maheshwar make a rewarding two-day circuit.",
      "Sarafa's night market starts late in the evening.",
    ],
    see: ["Rajwada", "Lal Bagh Palace", "Sarafa Bazaar", "Khajrana Ganesh Temple"],
    desc: "Book a taxi in Indore for airport transfers, Ujjain Mahakal and Omkareshwar darshan, Mandu and Maheshwar trips, and corporate hire.",
  },
  jabalpur: {
    tag: "Marble rocks on the Narmada",
    hook: "Bhedaghat, Kanha & Outstation Cabs",
    intro:
      "Jabalpur is known for Bhedaghat, where the Narmada flows through gleaming marble gorges and over the Dhuandhar Falls. It is also the main gateway to Kanha and Bandhavgarh tiger reserves. We handle Dumna Airport and Jabalpur station pickups, Bhedaghat trips and the long drives to the national parks.",
    local:
      "Airport and station transfers, Bhedaghat and Dhuandhar trips, and safari transfers to Kanha, Bandhavgarh and Pench.",
    tips: [
      "Boating at Bhedaghat is suspended during the monsoon.",
      "Kanha and Bandhavgarh are long drives; time your arrival with your safari slot.",
      "Full-moon nights at Bhedaghat are especially popular.",
    ],
    see: ["Bhedaghat Marble Rocks", "Dhuandhar Falls", "Madan Mahal Fort", "Chausath Yogini Temple"],
    desc: "Taxi service in Jabalpur for Bhedaghat, airport transfers and safari trips to Kanha, Bandhavgarh and Pench.",
  },
  khajuraho: {
    tag: "UNESCO-listed Chandela temples",
    hook: "Temple Tours, Orchha & Panna Cabs",
    intro:
      "Khajuraho's Chandela temples, a UNESCO World Heritage Site, are famous for their intricate sculpture and soaring Nagara-style spires. The Western Group, including the Kandariya Mahadev temple, is the main draw, with the Eastern and Southern groups a short drive away. Khajuraho has its own airport and is linked by road to Orchha, Jhansi and Panna National Park.",
    local:
      "Airport and station transfers, temple group visits, Panna safari and Raneh Falls trips, and cabs to Orchha, Jhansi and Varanasi.",
    tips: [
      "The Eastern and Southern temple groups are spread out — a car saves time.",
      "Raneh Falls is best soon after the monsoon.",
      "Orchha is a scenic drive towards Jhansi.",
    ],
    see: ["Kandariya Mahadev Temple", "Lakshmana Temple", "Raneh Falls", "Panna National Park"],
    desc: "Book a taxi in Khajuraho for temple tours, airport transfers, Panna safaris and trips to Orchha, Jhansi and Varanasi.",
  },
  orchha: {
    tag: "Bundela palaces on the Betwa",
    hook: "Jhansi, Khajuraho & Local Cabs",
    intro:
      "Orchha was the capital of the Bundela kings, and its palaces, chhatris (cenotaphs) and the Ram Raja temple sit beside the Betwa river. The Ram Raja temple is unusual because Rama is worshipped here as a king. Orchha is a short drive from Jhansi station, which is where most visitors arrive, and a natural stop on the way to Khajuraho.",
    local:
      "Jhansi station pickups, Orchha sightseeing, and outstation cabs to Khajuraho, Gwalior, Datia and Chitrakoot.",
    tips: [
      "The chhatris along the Betwa are beautiful at sunset.",
      "The Ram Raja temple has fixed darshan timings — plan around them.",
      "Most sights are close together and can be explored on foot once you arrive.",
    ],
    see: ["Ram Raja Temple", "Jahangir Mahal", "Chaturbhuj Temple", "Royal Chhatris"],
    desc: "Taxi service in Orchha for Jhansi station pickups and trips to Khajuraho, Gwalior, Datia and Chitrakoot.",
  },
  rewa: {
    tag: "White tigers and waterfalls of Vindhya",
    hook: "Local, Prayagraj & Outstation Cabs",
    intro:
      "Rewa is known as the land of the white tiger — the first white tiger was found in its forests — and the Mukundpur White Tiger Safari keeps that story alive. The region's waterfalls, including Chachai and Keoti, are spectacular after the monsoon. Rewa is also close to Prayagraj and Chitrakoot, which makes it a common starting point for pilgrimages.",
    local:
      "Local hire, Mukundpur safari trips, waterfall excursions, and outstation cabs to Prayagraj, Chitrakoot, Satna and Varanasi.",
    tips: [
      "Waterfalls are at their best from August to October.",
      "Prayagraj is close enough for a Sangam visit in a day.",
      "Check Mukundpur safari timings and closing days before you go.",
    ],
    see: ["Mukundpur White Tiger Safari", "Chachai Falls", "Keoti Falls", "Rewa Fort"],
    desc: "Book a taxi in Rewa for white tiger safari, waterfall trips and outstation cabs to Prayagraj, Chitrakoot, Satna and Varanasi.",
  },
  ujjain: {
    tag: "City of Mahakal on the Shipra",
    hook: "Mahakal Darshan & Omkareshwar Cabs",
    intro:
      "Ujjain is one of India's seven sacred cities and home to Mahakaleshwar, one of the twelve Jyotirlingas, now surrounded by the Mahakal Lok corridor. The early-morning Bhasma Aarti is the most sought-after darshan. Ujjain also hosts the Simhastha Kumbh on the Shipra river every twelve years. Most pilgrims arrive via Indore airport, and many continue to Omkareshwar.",
    local:
      "Indore airport transfers, Mahakal and city temple darshan, Omkareshwar trips, and cabs to Bhopal and Dewas.",
    tips: [
      "Bhasma Aarti passes are booked through the temple's official channels — book well ahead.",
      "Weekends and festivals are very crowded; weekdays are calmer.",
      "Omkareshwar makes a long but rewarding day trip.",
    ],
    see: ["Mahakaleshwar Temple", "Mahakal Lok", "Kal Bhairav Temple", "Ram Ghat", "Harsiddhi Temple"],
    desc: "Taxi service in Ujjain for Mahakal darshan, Indore airport transfers and trips to Omkareshwar, Bhopal and Dewas.",
  },

  // ── Maharashtra ──
  aurangabad: {
    tag: "Ajanta, Ellora and Chhatrapati Sambhajinagar",
    hook: "Ajanta, Ellora & Airport Cabs",
    intro:
      "Aurangabad, officially renamed Chhatrapati Sambhajinagar, is the gateway to the Ajanta and Ellora caves, both UNESCO World Heritage Sites. Ellora, with the vast Kailasa temple, is close to the city, while Ajanta's painted caves take a longer drive. The city also has the Bibi ka Maqbara and Daulatabad Fort, and the Grishneshwar Jyotirlinga is beside Ellora.",
    local:
      "Airport and station transfers, Ajanta and Ellora tours, Grishneshwar darshan, and outstation cabs to Shirdi, Nashik and Pune.",
    tips: [
      "Ellora is closed on Tuesdays and Ajanta on Mondays — plan accordingly.",
      "Ajanta and Ellora are best visited on separate days.",
      "Shirdi is a common onward trip from the city.",
    ],
    see: ["Ellora Caves", "Ajanta Caves", "Bibi ka Maqbara", "Daulatabad Fort", "Grishneshwar Temple"],
    desc: "Book a taxi in Aurangabad (Chhatrapati Sambhajinagar) for Ajanta and Ellora tours, Grishneshwar darshan, airport transfers and trips to Shirdi.",
  },
  nagpur: {
    tag: "The orange city at the centre of India",
    hook: "Airport, Tadoba & Outstation Cabs",
    intro:
      "Nagpur sits near the geographical centre of India and is famous for its oranges. Deekshabhoomi, where Dr B. R. Ambedkar embraced Buddhism, is an important site for millions of visitors. Nagpur is also the gateway to the tiger reserves of Tadoba, Pench and Umred-Karhandla, and we run airport transfers and safari drops throughout the season.",
    local:
      "Dr Babasaheb Ambedkar Airport and station transfers, Tadoba and Pench safari trips, Ramtek visits, and outstation cabs to Jabalpur and Chandrapur.",
    tips: [
      "Safari permits are booked separately; we time the drive to your gate and slot.",
      "Summers are very hot — schedule sightseeing early or late in the day.",
      "Deekshabhoomi is especially crowded on Dhammachakra Pravartan Day.",
    ],
    see: ["Deekshabhoomi", "Futala Lake", "Ramtek Temple", "Tadoba Tiger Reserve"],
    desc: "Taxi service in Nagpur for airport transfers, Tadoba and Pench safari trips, Deekshabhoomi visits and outstation cabs.",
  },
  nashik: {
    tag: "Wine country and Kumbh city on the Godavari",
    hook: "Trimbakeshwar, Shirdi & Outstation Cabs",
    intro:
      "Nashik is one of the four cities that host the Kumbh Mela, held on the Godavari at Ramkund and at Trimbakeshwar. It is associated with Lord Rama's exile at Panchavati and is today also known for its vineyards. Most of our Nashik trips are Trimbakeshwar and Shirdi darshan, Mumbai and Pune transfers, and weekend wine-country tours.",
    local:
      "Station pickups, Trimbakeshwar and Shirdi darshan, vineyard tours, and outstation cabs to Mumbai, Pune and Aurangabad.",
    tips: [
      "Trimbakeshwar and Shirdi can be done on the same day with an early start.",
      "Mumbai traffic is heaviest on Sunday evenings — plan returns accordingly.",
      "Vineyards are best visited between December and March.",
    ],
    see: ["Ramkund", "Panchavati", "Sula Vineyards", "Pandavleni Caves", "Kalaram Temple"],
    desc: "Book a taxi in Nashik for Trimbakeshwar and Shirdi darshan, vineyard tours and outstation cabs to Mumbai, Pune and Aurangabad.",
  },
  trimbakeshwar: {
    tag: "Jyotirlinga at the source of the Godavari",
    hook: "Darshan Cabs from Nashik & Mumbai",
    intro:
      "Trimbakeshwar, near Nashik, is one of the twelve Jyotirlingas and lies at the source of the Godavari in the Brahmagiri hills. Pilgrims come for darshan and for rituals such as the Narayan Nagbali and Kalsarp puja performed here. Most visitors arrive from Nashik, Mumbai or Shirdi, and we plan travel around the temple's queues and puja timings.",
    local:
      "Transfers from Nashik station, Mumbai and Shirdi, darshan and puja-day trips, and onward cabs to Pune and Aurangabad.",
    tips: [
      "Mondays and Shravan month are very crowded.",
      "Rituals are booked with priests in advance — tell us your puja timing.",
      "Brahmagiri hill makes a rewarding trek if you have extra time.",
    ],
    see: ["Trimbakeshwar Temple", "Kushavarta Kund", "Brahmagiri Hill", "Anjaneri"],
    desc: "Taxi to Trimbakeshwar from Nashik, Mumbai and Shirdi for Jyotirlinga darshan and puja trips, with onward cabs to Pune and Aurangabad.",
  },

  // ── Bihar ──
  gaya: {
    tag: "Bodh Gaya and the Vishnupad temple",
    hook: "Bodh Gaya, Rajgir & Airport Cabs",
    intro:
      "Gaya is the gateway to Bodh Gaya, where the Buddha attained enlightenment under the Bodhi tree and where the Mahabodhi Temple is now a UNESCO World Heritage Site. Hindu pilgrims come to Gaya's Vishnupad temple to perform pind daan for their ancestors, especially during Pitru Paksha. Gaya Airport receives international Buddhist pilgrims, and many continue to Rajgir and Nalanda.",
    local:
      "Gaya Airport and station transfers, Bodh Gaya sightseeing, Pind Daan trips, and Buddhist circuit tours to Rajgir, Nalanda, Varanasi and Kushinagar.",
    tips: [
      "Pitru Paksha brings very large crowds to Gaya — book well ahead.",
      "Rajgir and Nalanda combine well in one day.",
      "Winter is the peak season for international Buddhist pilgrims.",
    ],
    see: ["Mahabodhi Temple", "Vishnupad Temple", "Great Buddha Statue", "Rajgir and Nalanda (nearby)"],
    desc: "Book a taxi in Gaya for Bodh Gaya, Pind Daan at Vishnupad, airport transfers and Buddhist circuit tours to Rajgir, Nalanda and Varanasi.",
  },
  patna: {
    tag: "Bihar's capital on the Ganga",
    hook: "Airport, Rajgir & Outstation Cabs",
    intro:
      "Patna, Bihar's capital, stretches along the Ganga and was once ancient Pataliputra. Takht Sri Patna Sahib, the birthplace of Guru Gobind Singh, is one of the five Sikh takhts, and the Bihar Museum is one of the finest in the country. We handle Jay Prakash Narayan Airport and station transfers, and journeys to Bodh Gaya, Rajgir, Nalanda, Vaishali and the Nepal border.",
    local:
      "Airport and station transfers, city sightseeing, and outstation cabs to Bodh Gaya, Rajgir, Nalanda, Vaishali, Varanasi and the Raxaul border.",
    tips: [
      "Bodh Gaya and Rajgir make a good two-day circuit from Patna.",
      "For Nepal, Raxaul–Birgunj is the nearest border; vehicle permits are confirmed with your quote.",
      "Chhath Puja brings heavy crowds to the ghats.",
    ],
    see: ["Takht Sri Patna Sahib", "Bihar Museum", "Golghar", "Gandhi Maidan"],
    desc: "Taxi service in Patna for airport transfers, Bodh Gaya, Rajgir and Nalanda tours, Varanasi trips and Nepal travel via Raxaul.",
  },

  // ── Gujarat ──
  "dwarka-gujarat": {
    tag: "Char Dham city of Lord Krishna",
    hook: "Dwarkadhish Darshan & Somnath Cabs",
    intro:
      "Dwarka, on the western tip of the Saurashtra peninsula, is one of the four Char Dham sites and revered as Lord Krishna's ancient kingdom. The Dwarkadhish Temple overlooks the Gomti's meeting with the sea, and the Nageshwar Jyotirlinga and Bet Dwarka are close by. Pilgrims often combine Dwarka with Somnath, and most arrive via Jamnagar or Rajkot.",
    local:
      "Jamnagar and Rajkot airport transfers, Dwarka station pickups, Nageshwar and Bet Dwarka trips, and cabs to Somnath and Porbandar.",
    tips: [
      "Bet Dwarka is now reached by the Sudarshan Setu bridge.",
      "Janmashtami brings very large crowds — book early.",
      "Somnath can be reached the same day along the coast via Porbandar.",
    ],
    see: ["Dwarkadhish Temple", "Nageshwar Jyotirlinga", "Bet Dwarka", "Rukmini Devi Temple"],
    desc: "Book a taxi in Dwarka, Gujarat for Dwarkadhish darshan, Nageshwar and Bet Dwarka trips, and cabs to Somnath, Jamnagar and Rajkot.",
  },
};

export const moreContent = compact(more);
