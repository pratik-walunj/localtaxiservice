// City content — Uttar Pradesh (cities not covered in city-content.ts).
// Written to be specific to each place; facts should be reviewed by the business before launch.
import { compact, type CompactContent } from "./city-content-helpers";

const up: Record<string, CompactContent> = {
  aligarh: {
    tag: "University town on the Delhi–Kanpur corridor",
    hook: "Local, Delhi & Agra Cabs",
    intro:
      "Aligarh sits on the main road and rail corridor between Delhi and Kanpur, which makes it a common starting point for trips to Delhi, Agra, Mathura and Vrindavan. Students and visiting families at Aligarh Muslim University book cars for term-start moves and station runs, while the city's lock and hardware trade keeps business travellers moving to Delhi NCR through the week.",
    local:
      "Station pickups at Aligarh Junction, hourly local hire around Civil Lines and the AMU campus, and outstation cabs to Delhi, Noida, Agra and the Braj pilgrimage towns.",
    tips: [
      "Delhi NCR is usually a 2.5–3.5 hour drive depending on traffic at the city entry points.",
      "Mathura and Vrindavan make an easy same-day pilgrimage round trip from Aligarh.",
      "Book early for university admission and convocation weeks, when demand for cars rises.",
    ],
    see: ["Aligarh Muslim University", "Aligarh Fort", "Khereshwar Temple"],
    desc: "Book a taxi in Aligarh for station pickups, AMU campus trips and outstation travel to Delhi, Noida, Agra, Mathura and Vrindavan. Cars and Tempo Travellers.",
  },
  "ambedkar-nagar": {
    tag: "Akbarpur and the Ayodhya hinterland",
    hook: "Ayodhya, Lucknow & Local Cabs",
    intro:
      "Ambedkar Nagar district, with its headquarters at Akbarpur, lies just east of Ayodhya and is home to the well-known Kichhauchha Sharif dargah. Families here regularly travel to Ayodhya, Lucknow and Varanasi for pilgrimages, hospital visits and flights, and many relatives return from Delhi and Mumbai by train to Akbarpur. We plan those trips around train arrivals and early flights from Lucknow.",
    local:
      "Pickups from Akbarpur station, cars for weddings and family functions across the district, and one-way or round-trip cabs to Ayodhya, Lucknow airport and Varanasi.",
    tips: [
      "Ayodhya is close enough for a relaxed half-day darshan trip.",
      "For early flights from Lucknow, leave the night before or very early — allow a generous buffer.",
      "Kichhauchha Sharif sees large crowds during the annual urs; plan parking and timings in advance.",
    ],
    see: ["Kichhauchha Sharif Dargah", "Shiv Baba Temple", "Ayodhya (nearby)"],
    desc: "Taxi service in Ambedkar Nagar (Akbarpur) for Ayodhya darshan, Lucknow airport transfers, Kichhauchha Sharif visits and family functions. Book cars and Tempo Travellers.",
  },
  azamgarh: {
    tag: "Purvanchal Expressway connections from eastern UP",
    hook: "Lucknow, Varanasi & Local Cabs",
    intro:
      "Azamgarh is linked to Lucknow by the Purvanchal Expressway, which has made road trips to the state capital far quicker than before. Most of our Azamgarh bookings are airport runs to Lucknow and Varanasi, visits to relatives across eastern Uttar Pradesh, and pilgrimages to Ayodhya and Varanasi. The district is also known for its literary heritage and the black pottery of Nizamabad.",
    local:
      "Station pickups, wedding cars, and outstation cabs to Lucknow, Varanasi, Gorakhpur, Ayodhya and Prayagraj, with Tempo Travellers for larger family groups.",
    tips: [
      "The Purvanchal Expressway is usually the fastest route to Lucknow; tolls apply and are itemised in your quote.",
      "Varanasi airport is often the more convenient choice for flights to the south and west.",
      "Ask for a visit to Nizamabad if you want to see the district's black pottery workshops.",
    ],
    see: ["Nizamabad black pottery", "Durvasa Rishi Ashram", "Shibli National College"],
    desc: "Book a taxi in Azamgarh for Lucknow and Varanasi airport transfers, outstation trips via the Purvanchal Expressway, weddings and family travel.",
  },
  baghpat: {
    tag: "Western UP on the edge of Delhi NCR",
    hook: "Delhi NCR, Meerut & Local Cabs",
    intro:
      "Baghpat lies along the Yamuna just north of Delhi, and the Eastern Peripheral Expressway has put Delhi, Ghaziabad and Noida within easy reach. Our Baghpat trips are mostly airport runs to Delhi, business travel around NCR, and day trips to Haridwar and Meerut. The district has old associations with the Mahabharata, including Barnawa, linked to the legend of the Lakshagriha.",
    local:
      "Airport transfers to Delhi IGI, local hire across Baraut and Baghpat, and outstation cabs to Meerut, Muzaffarnagar, Haridwar and Rishikesh.",
    tips: [
      "Allow extra time for Delhi airport during morning and evening peak hours.",
      "Haridwar makes a practical one-day pilgrimage round trip by road.",
      "Expressway tolls are included in the itemised quotation.",
    ],
    see: ["Pura Mahadev Temple", "Barnawa (Lakshagriha)", "Yamuna riverside"],
    desc: "Taxi service in Baghpat and Baraut for Delhi airport transfers, NCR business travel and trips to Meerut, Haridwar and Rishikesh.",
  },
  bahraich: {
    tag: "Dargah town near the Rupaidiha–Nepalganj border",
    hook: "Lucknow, Nepalganj & Local Cabs",
    intro:
      "Bahraich is known for the dargah of Syed Salar Masud Ghazi and is the nearest large town to the Rupaidiha–Nepalganj border crossing into western Nepal. It is also the gateway to Katarniaghat Wildlife Sanctuary on the Girwa river. Travellers use our cars to reach Lucknow airport, cross towards Nepalganj, or visit Shravasti and Devipatan in neighbouring districts.",
    local:
      "Local hire within Bahraich, trips to the dargah and Katarniaghat, Lucknow airport transfers, and cabs to Rupaidiha for the Nepal border.",
    tips: [
      "Rupaidiha is the closest border point; whether the vehicle can continue into Nepal is confirmed with your quote.",
      "Katarniaghat is best visited in the cooler months; check sanctuary opening times before you travel.",
      "The annual mela at the dargah draws large crowds — book early for those dates.",
    ],
    see: ["Dargah of Syed Salar Masud Ghazi", "Katarniaghat Wildlife Sanctuary", "Shravasti (nearby)"],
    desc: "Book a taxi in Bahraich for Lucknow airport, the Rupaidiha–Nepalganj border, Katarniaghat Wildlife Sanctuary and dargah visits. Cars and Tempo Travellers.",
  },
  ballia: {
    tag: "Where the Ganga meets the Ghaghra",
    hook: "Varanasi, Patna & Local Cabs",
    intro:
      "Ballia is the easternmost district of Uttar Pradesh, bordered by the Ganga and the Ghaghra and close to Bihar. The Bhrigu Ashram and the large Dadri fair on the riverbank draw visitors every year. Our Ballia customers usually travel to Varanasi for flights and hospitals, to Patna across the state border, and to Gorakhpur and Mau for trains.",
    local:
      "Cars for weddings and family functions, station pickups, and outstation cabs to Varanasi, Patna, Ghazipur, Mau and Gorakhpur.",
    tips: [
      "For flights, Varanasi and Patna airports are the two usual options — we help you pick the more convenient one.",
      "Crossing into Bihar may involve a state permit or tax for some vehicles; this is shown in your quotation.",
      "The Dadri mela is held on Kartik Purnima; plan around heavy crowds near the river.",
    ],
    see: ["Bhrigu Ashram", "Dadri Mela grounds", "Suraha Tal"],
    desc: "Taxi service in Ballia for Varanasi and Patna airport transfers, outstation trips to Gorakhpur and Ghazipur, and wedding cars.",
  },
  balrampur: {
    tag: "Devipatan, Shravasti and the Nepal foothills",
    hook: "Shravasti, Lucknow & Nepal Border Cabs",
    intro:
      "Balrampur lies in the Terai close to the Nepal border and is home to the Devi Patan temple at Tulsipur, one of the Shakti Peethas. Shravasti, where the Buddha spent many rainy seasons, is next door, which brings international Buddhist pilgrims through the district. We drive families to Lucknow and Gorakhpur, pilgrims between Shravasti and Lumbini, and travellers to the nearby border points.",
    local:
      "Local hire, Devi Patan and Shravasti visits, and outstation cabs to Lucknow, Gorakhpur, Ayodhya and the Nepal border.",
    tips: [
      "Shravasti and Devi Patan can be combined in one comfortable day.",
      "Buddhist circuit groups often travel Shravasti–Kapilvastu–Lumbini; ask us about Tempo Travellers.",
      "Navratri brings heavy crowds to Devi Patan; start early in the day.",
    ],
    see: ["Devi Patan Temple, Tulsipur", "Shravasti", "Bijleshwari Devi Temple"],
    desc: "Book a taxi in Balrampur for Devi Patan, Shravasti and Buddhist circuit trips, Lucknow airport transfers and Nepal border travel.",
  },
  bareilly: {
    tag: "Gateway to Nainital and the Kumaon hills",
    hook: "Nainital, Delhi & Local Cabs",
    intro:
      "Bareilly sits between Delhi and Lucknow and is the plains gateway to the Kumaon hills — Nainital, Bhimtal and Ranikhet are all reached through the Haldwani and Kathgodam road. The city is also an important centre for the Barelvi movement, with the Dargah-e-Ala Hazrat drawing visitors from across India. Our drivers handle both hill trips and long runs to Delhi and Lucknow.",
    local:
      "Bareilly Junction pickups, local hire, hill-station trips to Nainital and Bhimtal, and outstation cabs to Delhi, Lucknow and Moradabad.",
    tips: [
      "Hill roads beyond Kathgodam are narrow and winding; an SUV or MUV is more comfortable for families with luggage.",
      "Nainital restricts vehicle entry and parking at peak times — we plan drop points around this.",
      "The Urs at Dargah-e-Ala Hazrat brings very large crowds to the city.",
    ],
    see: ["Dargah-e-Ala Hazrat", "Alakhnath Temple", "Trivati Nath Temple"],
    desc: "Taxi service in Bareilly for Nainital and Kumaon hill trips, station pickups and outstation cabs to Delhi, Lucknow and Moradabad.",
  },
  basti: {
    tag: "Between Gorakhpur and Ayodhya on NH-27",
    hook: "Ayodhya, Gorakhpur & Local Cabs",
    intro:
      "Basti lies on the highway between Gorakhpur and Ayodhya, so it is a natural stop for pilgrims and a starting point for trips to both. Makhauda Dham, associated with the yajna performed by King Dasharatha, is nearby. Basti families also book our cars to reach Lucknow airport, Gorakhpur Junction and the Sonauli border for Nepal.",
    local:
      "Station pickups, wedding cars, Ayodhya darshan trips, and outstation cabs to Gorakhpur, Lucknow and the Nepal border.",
    tips: [
      "Ayodhya and Gorakhpur are both comfortable same-day trips from Basti.",
      "For Nepal, Sonauli is reached via Gorakhpur or through the Siddharthnagar side — we suggest the best route for your date.",
      "Chando Taal is worth a stop in winter for migratory birds.",
    ],
    see: ["Makhauda Dham", "Chando Taal", "Bhadeshwar Nath Temple"],
    desc: "Book a taxi in Basti for Ayodhya darshan, Gorakhpur station runs, Lucknow airport transfers and Nepal trips via Sonauli.",
  },
  bijnor: {
    tag: "Ganga country near the Corbett foothills",
    hook: "Delhi, Haridwar & Local Cabs",
    intro:
      "Bijnor stretches along the eastern bank of the Ganga in western Uttar Pradesh, with Haridwar and the Corbett foothills to the north. Vidur Kuti, linked to the Mahabharata's Vidur, is a well-known local site. Travellers from Bijnor book us for Delhi airport, Haridwar and Rishikesh pilgrimages, and holidays to Corbett and Nainital.",
    local:
      "Local hire across Bijnor, Najibabad and Nagina, airport runs to Delhi and Dehradun, and trips to Haridwar, Rishikesh and Jim Corbett.",
    tips: [
      "Dehradun's Jolly Grant airport can be closer than Delhi for some flights — compare before booking.",
      "Haridwar makes an easy same-day trip; avoid Kanwar Yatra weeks when highways are diverted.",
      "Corbett safari permits are booked separately; we plan the drive around your safari slot.",
    ],
    see: ["Vidur Kuti", "Ganga Barrage", "Amangarh Tiger Reserve"],
    desc: "Taxi service in Bijnor and Najibabad for Delhi and Dehradun airport transfers, Haridwar and Rishikesh pilgrimages and Corbett trips.",
  },
  bulandshahr: {
    tag: "Western UP within reach of Delhi NCR",
    hook: "Delhi NCR, Aligarh & Local Cabs",
    intro:
      "Bulandshahr lies between Delhi NCR and Aligarh, and many residents commute or travel regularly to Noida, Greater Noida and Delhi. The Ganga at Narora and the Belon Bhawani temple attract local pilgrims. Our Bulandshahr bookings cover airport runs, business travel into NCR, and family trips to Haridwar, Mathura and Vrindavan.",
    local:
      "Local hire in Bulandshahr, Khurja and Sikandarabad, Delhi airport transfers, and outstation cabs to Noida, Aligarh, Mathura and Haridwar.",
    tips: [
      "Allow extra time for Delhi airport at peak hours via the NCR approach roads.",
      "Khurja's pottery market is a quick, worthwhile stop on the way.",
      "Mathura–Vrindavan makes a comfortable day trip.",
    ],
    see: ["Belon Bhawani Temple", "Narora Ganga Ghat", "Khurja pottery market"],
    desc: "Book a taxi in Bulandshahr and Khurja for Delhi airport transfers, NCR business travel and trips to Aligarh, Mathura, Vrindavan and Haridwar.",
  },
  chitrakoot: {
    tag: "Where Lord Rama spent years of exile",
    hook: "Pilgrimage, Prayagraj & Local Cabs",
    intro:
      "Chitrakoot, on the border of Uttar Pradesh and Madhya Pradesh, is revered as the place where Lord Rama, Sita and Lakshmana spent much of their exile. Pilgrims walk the parikrama of Kamadgiri hill, bathe at Ramghat on the Mandakini and visit Gupt Godavari and Sati Anusuya. We drive pilgrims here from Prayagraj, Varanasi, Ayodhya and Satna, and between the scattered sites.",
    local:
      "Full-day sightseeing between Ramghat, Kamadgiri, Gupt Godavari, Sati Anusuya and Hanuman Dhara, plus transfers to Prayagraj, Satna and Varanasi.",
    tips: [
      "The sites are spread across both states; a full day with one car is the easiest way to see them.",
      "Amavasya and Deepawali bring very large crowds — plan early starts.",
      "Hanuman Dhara involves a long climb of steps; carry water.",
    ],
    see: ["Ramghat", "Kamadgiri Parikrama", "Gupt Godavari", "Sati Anusuya Ashram"],
    desc: "Taxi service in Chitrakoot for Ramghat, Kamadgiri, Gupt Godavari and Sati Anusuya sightseeing, plus transfers from Prayagraj, Varanasi and Satna.",
  },
  etawah: {
    tag: "Lion Safari and the Chambal ravines",
    hook: "Agra, Lucknow & Local Cabs",
    intro:
      "Etawah sits just off the Agra–Lucknow Expressway, which makes it an easy stop between the two cities. The Etawah Safari Park, with its lion safari, and the National Chambal Sanctuary, home to gharials and river dolphins, are the main draws for visitors. Locally, families book us for Agra, Lucknow and Kanpur trips and for weddings across the district.",
    local:
      "Etawah Junction pickups, safari park visits, Chambal sanctuary trips, and outstation cabs to Agra, Lucknow, Kanpur and Delhi.",
    tips: [
      "The Agra–Lucknow Expressway is quick but has limited stops; we plan breaks at designated amenities.",
      "Check Safari Park timings and weekly closing day before you travel.",
      "Chambal boat safaris are best in the cooler months.",
    ],
    see: ["Etawah Safari Park", "National Chambal Sanctuary", "Neelkanth Temple"],
    desc: "Book a taxi in Etawah for the Lion Safari, Chambal sanctuary trips and expressway travel to Agra, Lucknow, Kanpur and Delhi.",
  },
  ghaziabad: {
    tag: "Delhi NCR's eastern gateway",
    hook: "Delhi Airport, NCR & Outstation Cabs",
    intro:
      "Ghaziabad is the eastern gateway to Delhi NCR, with the Delhi–Meerut Expressway, the Eastern Peripheral Expressway and the RRTS corridor all running through it. That makes it a practical starting point for trips into the hills of Uttarakhand as well as for Delhi airport runs. Residents of Indirapuram, Vaishali, Raj Nagar Extension and Crossings Republik use our cabs for all three.",
    local:
      "Delhi IGI transfers, Anand Vihar and Ghaziabad station pickups, corporate hire, and outstation cabs to Haridwar, Rishikesh, Nainital, Mathura and Agra.",
    tips: [
      "Allow extra time to Delhi airport in the morning and evening rush.",
      "Weekend hill trips are popular — book Friday departures in advance.",
      "Haridwar and Rishikesh are an easy same-day round trip via the Meerut Expressway.",
    ],
    see: ["Dudheshwar Nath Temple", "Swarn Jayanti Park", "Hindon riverfront"],
    desc: "Taxi service in Ghaziabad, Indirapuram and Vaishali for Delhi airport transfers, NCR travel and outstation trips to Haridwar, Rishikesh, Nainital and Agra.",
  },
  gonda: {
    tag: "Devipatan division, close to Ayodhya",
    hook: "Ayodhya, Lucknow & Local Cabs",
    intro:
      "Gonda lies just across the Ghaghra from Ayodhya, which makes darshan trips quick and easy. The Prithvinath temple at Khargupur and the Parvati Arga bird sanctuary are local favourites. Gonda Junction is a busy rail hub, so many of our trips start with a station pickup before continuing to Ayodhya, Balrampur, Bahraich or Lucknow.",
    local:
      "Gonda Junction pickups, Ayodhya darshan trips, wedding cars, and outstation cabs to Lucknow, Balrampur, Shravasti and Bahraich.",
    tips: [
      "Ayodhya is close enough for a half-day visit.",
      "Share your train number for station pickups so the driver can track delays.",
      "Parvati Arga is at its best in winter when migratory birds arrive.",
    ],
    see: ["Prithvinath Temple, Khargupur", "Parvati Arga Bird Sanctuary", "Ayodhya (nearby)"],
    desc: "Book a taxi in Gonda for Ayodhya darshan, Gonda Junction pickups, Lucknow airport transfers and trips to Balrampur and Shravasti.",
  },
  hapur: {
    tag: "On the Delhi–Moradabad highway",
    hook: "Delhi NCR, Garhmukteshwar & Local Cabs",
    intro:
      "Hapur sits on the Delhi–Moradabad highway, close to Ghaziabad and the Ganga at Garhmukteshwar. Its grain and paper markets keep traders moving to Delhi every day, and the Brajghat ghats at Garhmukteshwar draw large crowds for bathing festivals. We cover Delhi airport runs, NCR business trips and journeys onward to Moradabad, Nainital and Corbett.",
    local:
      "Local hire in Hapur and Pilkhuwa, Delhi airport transfers, Garhmukteshwar ghat visits, and outstation cabs to Moradabad and the Kumaon hills.",
    tips: [
      "Kartik Purnima at Garhmukteshwar brings huge crowds and traffic diversions.",
      "Nainital and Corbett trips usually pass through Moradabad — plan an early start.",
      "Pilkhuwa's textile market is a short detour if you need to shop.",
    ],
    see: ["Brajghat, Garhmukteshwar", "Pilkhuwa textile market", "Chandi Temple"],
    desc: "Taxi service in Hapur and Pilkhuwa for Delhi airport transfers, Garhmukteshwar visits and trips to Moradabad, Nainital and Corbett.",
  },
  hardoi: {
    tag: "Central UP between Lucknow and Shahjahanpur",
    hook: "Lucknow, Naimisharanya & Local Cabs",
    intro:
      "Hardoi lies north-west of Lucknow and is linked in local tradition with the story of Prahlad. Its position makes it a convenient base for Naimisharanya and for trips to Lucknow, Kanpur and Shahjahanpur. Many of our Hardoi bookings are family visits, hospital and airport runs to Lucknow, and wedding transport across the district.",
    local:
      "Station pickups, wedding cars, Lucknow airport transfers, and outstation cabs to Naimisharanya, Kanpur, Shahjahanpur and Delhi.",
    tips: [
      "Naimisharanya can be combined with Misrikh in one pilgrimage day.",
      "For Lucknow flights, leave a generous buffer for city traffic near the airport.",
      "Wedding season dates book out early — confirm vehicles in advance.",
    ],
    see: ["Prahlad Kund", "Naimisharanya (nearby)", "Sandi Bird Sanctuary"],
    desc: "Book a taxi in Hardoi for Lucknow airport transfers, Naimisharanya pilgrimages, weddings and trips to Kanpur and Shahjahanpur.",
  },
  jaunpur: {
    tag: "Sharqi architecture on the Gomti",
    hook: "Varanasi, Prayagraj & Local Cabs",
    intro:
      "Jaunpur was the capital of the Sharqi sultanate, and its Atala Masjid, Jama Masjid and the 16th-century Shahi Bridge over the Gomti are among the finest monuments in eastern Uttar Pradesh. The city is close to Varanasi, so travellers often combine the two. Our Jaunpur customers mostly book Varanasi airport runs, Prayagraj trips and family travel to Lucknow.",
    local:
      "Heritage sightseeing around the Shahi Bridge and Atala Masjid, station pickups, and outstation cabs to Varanasi, Prayagraj, Lucknow and Azamgarh.",
    tips: [
      "Varanasi airport is the nearest for most flights.",
      "The old city around the Shahi Bridge is congested — a smaller car is easier.",
      "Jaunpur's imarti sweets are worth picking up on the way.",
    ],
    see: ["Shahi Bridge", "Atala Masjid", "Jaunpur (Shahi) Fort", "Jama Masjid"],
    desc: "Taxi service in Jaunpur for Varanasi airport transfers, heritage sightseeing and outstation trips to Prayagraj, Lucknow and Azamgarh.",
  },
  jhansi: {
    tag: "Rani Lakshmibai's fort city and gateway to Orchha",
    hook: "Orchha, Khajuraho & Local Cabs",
    intro:
      "Jhansi is best known for its fort and the story of Rani Lakshmibai, and its major railway junction makes it the arrival point for most visitors to Bundelkhand. Orchha, with its riverside palaces and temples, is a short drive away, and Khajuraho is a popular onward journey. We meet trains at Virangana Lakshmibai Jhansi Junction and plan heritage circuits from there.",
    local:
      "Station pickups, Jhansi Fort and Rani Mahal visits, Orchha day trips, and outstation cabs to Khajuraho, Gwalior, Datia and Chitrakoot.",
    tips: [
      "Orchha is close enough for a half-day visit, or stay overnight to see the cenotaphs at sunset.",
      "Khajuraho takes most of a day by road; combine it with Orchha for a relaxed two-day circuit.",
      "Summers in Bundelkhand are very hot — plan sightseeing early or late in the day.",
    ],
    see: ["Jhansi Fort", "Rani Mahal", "Orchha (nearby)", "Datia Palace"],
    desc: "Book a taxi in Jhansi for station pickups, Orchha and Khajuraho trips, and outstation travel to Gwalior, Datia and Chitrakoot.",
  },
  kannauj: {
    tag: "India's perfume city",
    hook: "Kanpur, Lucknow & Local Cabs",
    intro:
      "Kannauj has distilled attar — traditional perfume — for centuries, and its workshops still use copper stills and slow, careful methods. The town sits near the Agra–Lucknow Expressway, which makes Agra, Lucknow and Kanpur easy to reach. Visitors come to see the perfume trade; locals book us for airport runs, hospital visits and weddings.",
    local:
      "Local hire, perfume workshop visits, and outstation cabs to Kanpur, Lucknow, Agra, Farrukhabad and Etawah.",
    tips: [
      "Workshop visits are easiest on weekdays when distillation is under way.",
      "The expressway is the quickest route to Lucknow and Agra; tolls are itemised in your quote.",
      "Ask your perfumer for small sample bottles if you are travelling by air.",
    ],
    see: ["Attar distilleries", "Kannauj Archaeological Museum", "Gauri Shankar Temple"],
    desc: "Taxi service in Kannauj for perfume workshop visits and expressway trips to Kanpur, Lucknow, Agra and Etawah.",
  },
  kanpur: {
    tag: "Industrial city on the Ganga",
    hook: "Airport, Lucknow & Outstation Cabs",
    intro:
      "Kanpur is one of Uttar Pradesh's largest cities and a major industrial and leather centre on the Ganga. Kanpur Central is among the busiest stations in the region, and many travellers fly through Lucknow, which is a short drive away. Bithoor, with its ghats and links to the 1857 uprising, makes a pleasant half-day trip from the city.",
    local:
      "Kanpur Central pickups, Kanpur and Lucknow airport transfers, hourly city hire, corporate travel, and outstation cabs to Agra, Delhi, Prayagraj and Varanasi.",
    tips: [
      "Lucknow airport offers more flights; allow a buffer for traffic on the Kanpur–Lucknow highway.",
      "Mall Road and the old markets get congested in the evening.",
      "Bithoor is best visited in the morning or around sunset.",
    ],
    see: ["JK Temple", "Allen Forest Zoo", "Bithoor ghats", "Moti Jheel"],
    desc: "Book a taxi in Kanpur for Kanpur Central pickups, Lucknow airport transfers, corporate hire and outstation trips to Agra, Delhi, Prayagraj and Varanasi.",
  },
  "kanpur-dehat": {
    tag: "Akbarpur and rural Kanpur",
    hook: "Kanpur, Lucknow & Local Cabs",
    intro:
      "Kanpur Dehat is the largely rural district around Kanpur, with its administrative headquarters at Akbarpur (Mati). Residents travel often to Kanpur for work, hospitals and trains, and to Lucknow for flights. We also arrange cars and Tempo Travellers for weddings and family functions across the district's villages and small towns.",
    local:
      "Local hire, wedding and function transport, Kanpur Central pickups, and outstation cabs to Lucknow, Etawah, Auraiya and Jhansi.",
    tips: [
      "Share the exact village name and a landmark so the driver can reach you easily.",
      "For Lucknow flights, plan to leave early enough to clear Kanpur traffic.",
      "Wedding season dates fill fast — book early.",
    ],
    see: ["Kanpur (nearby)", "Bithoor (nearby)", "Rural Ganga ghats"],
    desc: "Taxi service in Kanpur Dehat (Akbarpur) for Kanpur station runs, Lucknow airport transfers and wedding transport across the district.",
  },
  lakhimpur: {
    tag: "Lakhimpur Kheri and Dudhwa National Park",
    hook: "Dudhwa, Lucknow & Local Cabs",
    intro:
      "Lakhimpur Kheri is Uttar Pradesh's largest district and the gateway to Dudhwa National Park, home to tigers, swamp deer and reintroduced one-horned rhinos near the Nepal border. The unusual Frog Temple at Oel and the Gola Gokarannath Shiva temple are well-known local sights. We drive wildlife visitors in from Lucknow and help local families reach the city for flights and hospitals.",
    local:
      "Lucknow airport transfers, Dudhwa National Park trips, local hire, and cabs to Sitapur, Shahjahanpur and the Nepal border.",
    tips: [
      "Dudhwa is generally open to visitors from mid-November to mid-June; check current dates.",
      "Safari bookings are made separately with the park; we time the drive to your slot.",
      "Roads near the forest are slower — allow extra time after dark.",
    ],
    see: ["Dudhwa National Park", "Frog Temple, Oel", "Gola Gokarannath Temple"],
    desc: "Book a taxi in Lakhimpur Kheri for Dudhwa National Park, Lucknow airport transfers and trips to Sitapur and Shahjahanpur.",
  },
  mainpuri: {
    tag: "Between Agra and Etawah",
    hook: "Agra, Etawah & Local Cabs",
    intro:
      "Mainpuri lies between Agra and Etawah, close to the Agra–Lucknow Expressway. The Saman Bird Sanctuary, a seasonal wetland, attracts migratory birds in winter. Most of our Mainpuri trips are family journeys to Agra, Etawah and Lucknow, hospital visits, and wedding transport within the district.",
    local:
      "Local hire, wedding cars, and outstation cabs to Agra, Etawah, Firozabad, Lucknow and Delhi.",
    tips: [
      "The expressway is quickest for Lucknow and Agra; tolls are itemised in your quote.",
      "Saman Bird Sanctuary is best between November and February.",
      "Firozabad's glass-bangle market is a short detour on the way to Agra.",
    ],
    see: ["Saman Bird Sanctuary", "Sheetla Devi Temple", "Firozabad glass market (nearby)"],
    desc: "Taxi service in Mainpuri for trips to Agra, Etawah, Firozabad and Lucknow, plus wedding cars and family travel.",
  },
  mathura: {
    tag: "Birthplace of Lord Krishna",
    hook: "Braj Darshan, Agra & Delhi Cabs",
    intro:
      "Mathura is revered as the birthplace of Lord Krishna, and the surrounding Braj region — Vrindavan, Gokul, Govardhan, Barsana and Nandgaon — is one of India's great pilgrimage circuits. The Yamuna Expressway puts Mathura within easy reach of Delhi and Agra. Our drivers know the Braj towns well and plan darshan timings and parking around the busiest temples.",
    local:
      "Braj darshan tours covering Krishna Janmabhoomi, Vrindavan, Gokul, Govardhan and Barsana, station pickups, and cabs to Agra and Delhi.",
    tips: [
      "Janmashtami and Holi (especially Lathmar Holi in Barsana) bring enormous crowds — book early.",
      "Temple darshan hours differ; we plan the route around opening times.",
      "Govardhan parikrama is usually done on foot; the driver meets you at the end.",
    ],
    see: ["Shri Krishna Janmabhoomi", "Dwarkadhish Temple", "Vishram Ghat", "Govardhan Hill"],
    desc: "Book a taxi in Mathura for Braj darshan tours to Vrindavan, Gokul, Govardhan and Barsana, and trips to Agra and Delhi.",
  },
  meerut: {
    tag: "Where 1857 began, now linked to Delhi by expressway",
    hook: "Delhi, Haridwar & Local Cabs",
    intro:
      "Meerut is where the 1857 uprising began, remembered at the Augharnath temple and the Government Freedom Struggle Museum. The Delhi–Meerut Expressway and the RRTS rail corridor have made Delhi a quick trip. Meerut is also a common start for Haridwar, Rishikesh and Mussoorie holidays, and for pilgrimages to the Jain temples at Hastinapur.",
    local:
      "Delhi airport transfers, city hire, Hastinapur trips, and outstation cabs to Haridwar, Rishikesh, Dehradun and Mussoorie.",
    tips: [
      "The expressway is the fastest route to Delhi; tolls are included in your quotation.",
      "Avoid Kanwar Yatra weeks for Haridwar trips — highways are diverted.",
      "Hastinapur makes a calm half-day excursion.",
    ],
    see: ["Augharnath (Kali Paltan) Temple", "Government Freedom Struggle Museum", "Hastinapur"],
    desc: "Taxi service in Meerut for Delhi airport transfers, Hastinapur visits and trips to Haridwar, Rishikesh, Dehradun and Mussoorie.",
  },
  moradabad: {
    tag: "Brass city and the road to Corbett",
    hook: "Nainital, Corbett & Delhi Cabs",
    intro:
      "Moradabad is famous for its brassware, exported around the world, and it sits on the main road from Delhi towards the Kumaon hills. Travellers heading for Jim Corbett National Park, Nainital and Ranikhet usually pass through. Exporters and buyers visiting the brass industry also book our cars for factory visits and Delhi airport runs.",
    local:
      "Moradabad station pickups, business travel to brass units, and outstation cabs to Corbett, Nainital, Delhi and Bareilly.",
    tips: [
      "Corbett's Ramnagar gate is a comfortable drive — time it to your safari slot.",
      "Hill roads after Kathgodam are winding; an SUV is more comfortable with luggage.",
      "Delhi traffic can be heavy on Fridays and Sundays.",
    ],
    see: ["Brass markets", "Jim Corbett National Park (nearby)", "Pital Nagri"],
    desc: "Book a taxi in Moradabad for Jim Corbett and Nainital trips, brass industry business travel and Delhi airport transfers.",
  },
  muzaffarnagar: {
    tag: "Sugar country on the Delhi–Dehradun road",
    hook: "Haridwar, Delhi & Local Cabs",
    intro:
      "Muzaffarnagar lies on the Delhi–Dehradun road in the heart of western Uttar Pradesh's sugarcane belt. Shukratal, on the Ganga, is revered as the place where the Bhagavata Purana was recited to King Parikshit. Our customers here travel to Haridwar, Rishikesh, Dehradun and Delhi, and book cars for weddings across the district.",
    local:
      "Local hire, Shukratal visits, Delhi airport transfers, and outstation cabs to Haridwar, Rishikesh, Dehradun and Mussoorie.",
    tips: [
      "Haridwar is a short drive — easy for a same-day round trip.",
      "During the Kanwar Yatra the highway is diverted; plan around those weeks.",
      "Dehradun's airport can be convenient for flights to some cities.",
    ],
    see: ["Shukratal (Shukteerth)", "Hanuman Dham, Shukratal", "Ganga at Shukratal"],
    desc: "Taxi service in Muzaffarnagar for Haridwar and Rishikesh trips, Shukratal visits, Delhi airport transfers and wedding cars.",
  },
  naimisharanya: {
    tag: "The sacred forest of the eighty-eight thousand sages",
    hook: "Pilgrimage Cabs from Lucknow",
    intro:
      "Naimisharanya, in Sitapur district, is one of the oldest pilgrimage sites in India, where the sages are said to have heard the Puranas recited by Suta. Pilgrims bathe at the Chakra Tirth, visit the Lalita Devi temple and Vyas Gaddi, and often include Misrikh nearby. Most visitors travel from Lucknow, a drive of a few hours, and return the same day.",
    local:
      "Day trips from Lucknow, Sitapur and Hardoi, local transport between Chakra Tirth, Lalita Devi temple, Hanuman Garhi and Misrikh, and group Tempo Travellers.",
    tips: [
      "Start early from Lucknow to complete darshan and return the same day.",
      "Amavasya and the Phalgun parikrama period bring large crowds.",
      "Parking near the Chakra Tirth is limited; the driver drops you close and waits nearby.",
    ],
    see: ["Chakra Tirth", "Lalita Devi Temple", "Vyas Gaddi", "Misrikh (Dadhichi Kund)"],
    desc: "Book a taxi to Naimisharanya from Lucknow, Sitapur or Hardoi for Chakra Tirth, Lalita Devi temple and Misrikh darshan. Cars and Tempo Travellers.",
  },
  noida: {
    tag: "Corporate NCR on the Yamuna",
    hook: "Airport, Corporate & Outstation Cabs",
    intro:
      "Noida and Greater Noida are home to IT parks, media houses and large residential sectors, and both sit on the Yamuna Expressway towards Agra. Our Noida work is a mix of Delhi airport transfers, corporate hire and weekend trips to Agra, Mathura, Vrindavan and the Uttarakhand hills. We pick up from any sector, society gate or office campus.",
    local:
      "Delhi airport transfers, corporate and hourly hire, and outstation cabs to Agra, Mathura, Vrindavan, Jaipur, Haridwar and Rishikesh.",
    tips: [
      "Agra is a straightforward day trip via the Yamuna Expressway; tolls are in your quote.",
      "Share your tower and gate number for faster society pickups.",
      "Allow extra time to Delhi airport at peak hours via the DND or the expressway.",
    ],
    see: ["Okhla Bird Sanctuary", "Noida Botanical Garden", "Rashtriya Dalit Prerna Sthal"],
    desc: "Taxi service in Noida and Greater Noida for Delhi airport transfers, corporate hire and outstation trips to Agra, Mathura, Vrindavan and the hills.",
  },
  pratapgarh: {
    tag: "Between Prayagraj, Lucknow and Ayodhya",
    hook: "Prayagraj, Lucknow & Local Cabs",
    intro:
      "Pratapgarh sits between Prayagraj, Lucknow and Ayodhya, and is known for its amla (Indian gooseberry) products. The Bhakti Dham temple at Mangarh, near Kunda, draws devotees from across the region. Our Pratapgarh trips are often to Prayagraj for the Sangam and the railway, to Lucknow for flights, and to Ayodhya and Varanasi for darshan.",
    local:
      "Station pickups, wedding cars, and outstation cabs to Prayagraj, Lucknow, Ayodhya, Varanasi and Sultanpur.",
    tips: [
      "Prayagraj is close enough for a same-day Sangam visit.",
      "During Magh Mela and Kumbh, roads into Prayagraj are restricted; we plan drop points accordingly.",
      "Pick up amla murabba and candy as a local speciality.",
    ],
    see: ["Bhakti Dham, Mangarh", "Bela Devi Temple", "Prayagraj Sangam (nearby)"],
    desc: "Book a taxi in Pratapgarh for Prayagraj Sangam trips, Lucknow airport transfers, Ayodhya and Varanasi darshan, and weddings.",
  },
  raebareli: {
    tag: "On the Ganga between Lucknow and Prayagraj",
    hook: "Lucknow, Prayagraj & Local Cabs",
    intro:
      "Raebareli lies south-east of Lucknow on the way to Prayagraj, with the Ganga ghat at Dalmau and the Samaspur Bird Sanctuary among its best-known spots. The district is also home to AIIMS Raebareli. Families book our cars for hospital visits, Lucknow airport runs and trips to Prayagraj, Ayodhya and Kanpur.",
    local:
      "Local hire, hospital transport, Lucknow airport transfers, and outstation cabs to Prayagraj, Kanpur, Ayodhya and Varanasi.",
    tips: [
      "Lucknow airport is the usual choice for flights — allow time for city traffic.",
      "Samaspur is best visited in winter for migratory birds.",
      "Dalmau sees large gatherings on Kartik Purnima.",
    ],
    see: ["Samaspur Bird Sanctuary", "Dalmau Ganga Ghat", "Indira Udyan"],
    desc: "Taxi service in Raebareli for Lucknow airport transfers, hospital visits and trips to Prayagraj, Kanpur, Ayodhya and Varanasi.",
  },
  rampur: {
    tag: "The Raza Library and Nawabi heritage",
    hook: "Moradabad, Nainital & Local Cabs",
    intro:
      "Rampur was a princely state, and its Raza Library holds one of the finest collections of Indo-Islamic manuscripts and miniature paintings in the world. The city lies between Moradabad and Bareilly, on the way to the Kumaon hills. We drive heritage visitors, families heading to Nainital, and travellers going to Delhi for flights.",
    local:
      "Local hire, heritage visits, and outstation cabs to Moradabad, Bareilly, Nainital, Corbett and Delhi.",
    tips: [
      "Check Raza Library opening days before you visit.",
      "Nainital and Corbett are comfortable drives from Rampur via Kashipur or Haldwani.",
      "Rampur is known for its rich cuisine — ask the driver for a good local stop.",
    ],
    see: ["Raza Library", "Rampur Fort", "Jama Masjid, Rampur"],
    desc: "Book a taxi in Rampur for Raza Library visits and trips to Moradabad, Bareilly, Nainital, Corbett and Delhi.",
  },
  rupaidiha: {
    tag: "Border town opposite Nepalganj",
    hook: "Nepal Border & Bahraich Cabs",
    intro:
      "Rupaidiha, in Bahraich district, faces Nepalganj across the border and is the main crossing point into western Nepal. From Nepalganj, roads continue to Bardiya National Park and the hills of the far west. We bring travellers to Rupaidiha from Lucknow, Bahraich and Gorakhpur, and arrange onward journeys into Nepal where vehicle permits allow.",
    local:
      "Border drop-offs and pickups, transfers to Lucknow airport and Bahraich, and onward trips to Nepalganj and Bardiya where permitted.",
    tips: [
      "Indian travellers should carry a valid passport or Election Commission voter ID for Nepal.",
      "Whether an Indian vehicle can enter Nepal depends on its permit eligibility — we confirm this with your quote.",
      "Border formalities can take time on busy days; allow a buffer.",
    ],
    see: ["Rupaidiha–Nepalganj border", "Bardiya National Park (Nepal)", "Bahraich (nearby)"],
    desc: "Taxi to Rupaidiha and the Nepalganj border from Lucknow, Bahraich and Gorakhpur, with onward Nepal travel where vehicle permits allow.",
  },
  saharanpur: {
    tag: "Woodcraft city at the foot of the Shivaliks",
    hook: "Dehradun, Haridwar & Delhi Cabs",
    intro:
      "Saharanpur is known across India for its wood carving, and it lies at the foot of the Shivalik hills on the route to Dehradun and Mussoorie. The Shakumbhari Devi temple and the Islamic seminary at Deoband are important pilgrimage destinations nearby. We cover hill trips, Haridwar visits and Delhi airport transfers.",
    local:
      "Saharanpur station pickups, Shakumbhari Devi visits, and outstation cabs to Dehradun, Mussoorie, Haridwar, Rishikesh and Delhi.",
    tips: [
      "Dehradun is a short drive, making Mussoorie a feasible day trip.",
      "Shakumbhari Devi sees heavy crowds during Navratri.",
      "Visit the woodcraft market for carved furniture and gifts.",
    ],
    see: ["Shakumbhari Devi Temple", "Woodcraft market", "Company Garden", "Deoband (nearby)"],
    desc: "Book a taxi in Saharanpur for Dehradun, Mussoorie, Haridwar and Rishikesh trips, Shakumbhari Devi visits and Delhi airport transfers.",
  },
  shahjahanpur: {
    tag: "Home town of Bismil and Ashfaqulla Khan",
    hook: "Lucknow, Bareilly & Local Cabs",
    intro:
      "Shahjahanpur, between Bareilly and Lucknow, is remembered as the home town of the revolutionaries Ram Prasad Bismil and Ashfaqulla Khan. It is a significant railway stop on the Delhi–Lucknow line, and families use it as a base for travel to Lucknow, Bareilly, Delhi and the Kumaon hills.",
    local:
      "Station pickups, local hire, wedding cars, and outstation cabs to Lucknow, Bareilly, Delhi and Nainital.",
    tips: [
      "Lucknow airport is the usual choice for flights.",
      "Nainital can be reached via Bareilly and Haldwani — plan a full day.",
      "Share your train number for station pickups.",
    ],
    see: ["Shaheed Smarak", "Hanuman Dham", "Baba Vishwanath Temple"],
    desc: "Taxi service in Shahjahanpur for station pickups, Lucknow airport transfers and trips to Bareilly, Delhi and Nainital.",
  },
  shamli: {
    tag: "Western UP near the Haryana border",
    hook: "Delhi, Haridwar & Local Cabs",
    intro:
      "Shamli is a district in the western Uttar Pradesh sugar belt, close to Panipat and Karnal across the Yamuna in Haryana. Residents travel often to Delhi, Muzaffarnagar and Saharanpur, and to Haridwar for pilgrimages. We provide local cars, wedding transport and outstation cabs across the district, including Kairana and Thana Bhawan.",
    local:
      "Local hire, Delhi airport transfers, and outstation cabs to Muzaffarnagar, Saharanpur, Panipat, Karnal and Haridwar.",
    tips: [
      "Delhi airport trips can go via Baghpat or Panipat depending on traffic; we choose the faster route.",
      "Haridwar is a practical same-day pilgrimage.",
      "Crossing into Haryana is routine for our vehicles.",
    ],
    see: ["Haridwar (nearby)", "Kairana", "Yamuna riverside"],
    desc: "Book a taxi in Shamli and Kairana for Delhi airport transfers, Haridwar trips and travel to Muzaffarnagar, Saharanpur, Panipat and Karnal.",
  },
  sikandarabad: {
    tag: "Industrial town near Greater Noida",
    hook: "Greater Noida, Delhi & Local Cabs",
    intro:
      "Sikandarabad, in Bulandshahr district, is an industrial town on the old Grand Trunk Road close to Greater Noida. Its industrial area draws daily business travel, and residents use our cabs for Delhi airport transfers, office commutes into Noida and family trips to Bulandshahr, Aligarh and the Braj pilgrimage towns. This Sikandarabad is not to be confused with Secunderabad in Telangana.",
    local:
      "Industrial-area and corporate hire, Delhi airport transfers, and outstation cabs to Noida, Greater Noida, Bulandshahr, Aligarh and Mathura.",
    tips: [
      "Greater Noida and Noida are short drives; Delhi airport needs a peak-hour buffer.",
      "Share the industrial-area plot or factory name for faster pickups.",
      "Mathura and Vrindavan make an easy day trip.",
    ],
    see: ["Greater Noida (nearby)", "Bulandshahr", "Khurja pottery market"],
    desc: "Taxi service in Sikandarabad (Bulandshahr) for industrial-area travel, Delhi airport transfers and trips to Noida, Aligarh and Mathura.",
  },
  sitapur: {
    tag: "Gateway to Naimisharanya",
    hook: "Naimisharanya, Lucknow & Local Cabs",
    intro:
      "Sitapur lies on the road between Lucknow and Lakhimpur and is the nearest town to Naimisharanya and Misrikh, two of the oldest pilgrimage sites in north India. Many pilgrims base themselves here or travel through from Lucknow. Locals book our cars for Lucknow airport runs, hospital visits and trips onward to Dudhwa National Park.",
    local:
      "Naimisharanya and Misrikh darshan, Lucknow airport transfers, local hire, and cabs to Lakhimpur, Dudhwa and Hardoi.",
    tips: [
      "Naimisharanya and Misrikh can be covered together in half a day.",
      "Dudhwa National Park trips usually continue through Lakhimpur.",
      "Lucknow traffic can be slow near the airport — leave a buffer.",
    ],
    see: ["Naimisharanya", "Misrikh"],
    desc: "Book a taxi in Sitapur for Naimisharanya and Misrikh darshan, Lucknow airport transfers and trips to Lakhimpur and Dudhwa.",
  },
  sultanpur: {
    tag: "On the Gomti between Lucknow and Varanasi",
    hook: "Lucknow, Ayodhya & Local Cabs",
    intro:
      "Sultanpur lies on the Gomti, on the route between Lucknow and Varanasi, and the Purvanchal Expressway passes nearby. Ayodhya and Prayagraj are both within easy reach. We drive Sultanpur families to Lucknow for flights and hospitals, to Ayodhya and Varanasi for darshan, and across the district for weddings.",
    local:
      "Station pickups, wedding cars, and outstation cabs to Lucknow, Ayodhya, Varanasi, Prayagraj and Amethi.",
    tips: [
      "The Purvanchal Expressway is often the fastest way to Lucknow; tolls are itemised.",
      "Ayodhya is a comfortable half-day darshan trip.",
      "Book early for wedding season dates.",
    ],
    see: ["Bijethua Mahaviran Temple", "Gomti riverfront", "Ayodhya (nearby)"],
    desc: "Taxi service in Sultanpur for Lucknow airport transfers, Ayodhya and Varanasi darshan, Prayagraj trips and wedding cars.",
  },
  unnao: {
    tag: "Between Kanpur and Lucknow",
    hook: "Lucknow, Kanpur & Local Cabs",
    intro:
      "Unnao sits between Kanpur and Lucknow, so travellers here can choose between both cities for trains and flights. The Nawabganj bird sanctuary (Chandra Shekhar Azad Pakshi Vihar) is a pleasant stop on the highway. Unnao is also known for its leather and tannery industry, which keeps business travellers moving between the two cities.",
    local:
      "Local hire, Lucknow airport and Kanpur Central transfers, and outstation cabs to Prayagraj, Agra and Delhi.",
    tips: [
      "Lucknow airport is close — still leave a buffer at peak hours.",
      "Nawabganj bird sanctuary is best in winter mornings.",
      "Kanpur Central has more train options than Unnao Junction.",
    ],
    see: ["Nawabganj Bird Sanctuary", "Unnao Ganga Ghat", "Lucknow (nearby)"],
    desc: "Book a taxi in Unnao for Lucknow airport and Kanpur Central transfers, business travel and trips to Prayagraj, Agra and Delhi.",
  },
  vrindavan: {
    tag: "The town of Krishna's childhood leelas",
    hook: "Temple Darshan & Braj Cabs",
    intro:
      "Vrindavan, a few kilometres from Mathura, is filled with temples associated with Krishna's childhood — Banke Bihari, ISKCON, Prem Mandir and Nidhivan among them. The old town's lanes are narrow and crowded, so our drivers drop you at the nearest practical point and wait. Most visitors come from Delhi or Agra via the Yamuna Expressway and stay for one or two days.",
    local:
      "Darshan trips between Banke Bihari, ISKCON and Prem Mandir, Braj circuit tours, and transfers to Delhi, Noida, Agra and Mathura Junction.",
    tips: [
      "Banke Bihari temple is extremely crowded on weekends and festivals; weekday mornings are calmer.",
      "Prem Mandir is especially beautiful after dark when it is lit up.",
      "Cars cannot reach many old-town temples; carry comfortable footwear for short walks.",
    ],
    see: ["Banke Bihari Temple", "Prem Mandir", "ISKCON Vrindavan", "Nidhivan"],
    desc: "Taxi service in Vrindavan for Banke Bihari, Prem Mandir and ISKCON darshan, Braj circuit tours and transfers to Delhi, Noida and Agra.",
  },
};

export const upContent = compact(up);
