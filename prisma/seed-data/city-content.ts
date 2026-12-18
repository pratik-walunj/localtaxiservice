// Unique, location-specific editorial content for key cities.
// Cities without an entry here render a basic page that is marked noindex and
// excluded from the sitemap until an admin writes real content for them.
// Facts should be reviewed by the business before launch.

export type CityContent = {
  tagline: string;
  intro: string;
  localServices: string;
  travelTips: string[];
  attractions: string[];
  seoTitle: string;
  seoDescription: string;
  faqs?: { q: string; a: string }[];
};

export const cityContent: Record<string, CityContent> = {
  gorakhpur: {
    tagline: "Eastern Uttar Pradesh's gateway to Nepal",
    intro:
      "Gorakhpur is where most of our journeys begin. Sitting about 95 km from the Sonauli–Bhairahawa border, it is the natural starting point for road trips to Lumbini, Pokhara and Kathmandu, and it is well connected to Kushinagar, Ayodhya, Varanasi and Lucknow. Pilgrims arriving by train at Gorakhpur Junction or by air at Gorakhpur Airport often continue the same day by road, which is why we plan pickups around train and flight timings.",
    localServices:
      "Within the city we handle station and airport pickups, hourly local hire for errands and family visits, and trips to the Gorakhnath Temple, Ramgarh Taal and the zoo. For longer journeys we arrange one-way and round-trip cabs, Tempo Travellers for pilgrim groups heading to Nepal, and buses for wedding parties.",
    travelTips: [
      "Allow 2.5–3 hours from Gorakhpur to the Sonauli border; border formalities can add time on busy days.",
      "Trains into Gorakhpur Junction often run late — share your train number so the driver can track arrival.",
      "For Nepal trips, carry a valid passport or Election Commission voter ID for every Indian traveller.",
    ],
    attractions: ["Gorakhnath Temple", "Ramgarh Taal", "Gita Press", "Shaheed Ashfaq Ullah Khan Zoological Park"],
    seoTitle: "Taxi Service in Gorakhpur | Local, Outstation & Nepal Cabs",
    seoDescription:
      "Book a taxi in Gorakhpur for station and airport pickups, outstation trips and Nepal tours to Lumbini, Pokhara and Kathmandu. Cars, Tempo Travellers and buses.",
    faqs: [
      { q: "How far is the Nepal border from Gorakhpur?", a: "The Sonauli–Bhairahawa crossing is roughly 95 km from Gorakhpur, usually a drive of about 2.5 to 3 hours depending on traffic." },
      { q: "Can I book a taxi from Gorakhpur Junction straight to Kathmandu or Pokhara?", a: "Yes. Tell us your train and arrival time and we will plan the pickup. Whether the same vehicle can cross into Nepal depends on its permit eligibility, which we confirm with your quotation." },
    ],
  },
  lucknow: {
    tagline: "Taxis across the City of Nawabs and beyond",
    intro:
      "Lucknow is a busy hub for both business and pilgrimage travel. From the city we regularly run cabs to Ayodhya, Varanasi, Prayagraj, Naimisharanya and Gorakhpur, and families flying into Chaudhary Charan Singh International Airport often book a car straight to their hometown in eastern Uttar Pradesh. The Purvanchal and Agra–Lucknow expressways also make road trips to Delhi and Agra practical.",
    localServices:
      "Hourly city hire, airport transfers, and pickups from Charbagh and Lucknow Junction stations. We also arrange cars for weddings in Gomti Nagar and Hazratganj venues, and Tempo Travellers for group visits to Ayodhya.",
    travelTips: [
      "Charbagh (LKO) and Lucknow Junction (LJN) sit side by side — confirm which station your train uses.",
      "Ayodhya is about a 2.5–3 hour drive, making it a comfortable same-day round trip.",
      "Old-city areas such as Aminabad and Chowk have narrow lanes; a sedan or hatchback is easier there.",
    ],
    attractions: ["Bara Imambara", "Rumi Darwaza", "Ambedkar Memorial Park", "Hazratganj"],
    seoTitle: "Taxi Service in Lucknow | Airport, Local & Outstation Cabs",
    seoDescription:
      "Book a Lucknow taxi for airport and station transfers, local hire, and outstation trips to Ayodhya, Varanasi, Gorakhpur and Delhi. Sedans, SUVs and Tempo Travellers.",
  },
  varanasi: {
    tagline: "Ghats, temples and onward journeys",
    intro:
      "Varanasi draws pilgrims and travellers throughout the year, and many continue to Sarnath, Prayagraj, Bodh Gaya or Nepal. Cars cannot reach the ghats themselves, so our drivers drop you at the nearest practical point near Dashashwamedh or Assi and wait or return at an agreed time. We also handle early-morning pickups for those catching flights from Lal Bahadur Shastri International Airport.",
    localServices:
      "Airport and Varanasi Junction (Cantt) transfers, half-day and full-day local sightseeing including Sarnath, and outstation cabs to Prayagraj, Ayodhya, Bodh Gaya and Gorakhpur. Tempo Travellers suit families visiting during festivals.",
    travelTips: [
      "Festival days such as Dev Deepawali bring traffic restrictions near the ghats — plan extra time.",
      "Sarnath is roughly 10 km from the city and fits easily into a half-day booking.",
      "The airport is on the Babatpur side of the city; allow ample time for early flights.",
    ],
    attractions: ["Kashi Vishwanath Temple", "Dashashwamedh Ghat", "Sarnath", "Assi Ghat"],
    seoTitle: "Taxi Service in Varanasi | Airport, Sarnath & Outstation Cabs",
    seoDescription:
      "Book a Varanasi taxi for airport and station pickups, Sarnath sightseeing and outstation trips to Prayagraj, Ayodhya, Bodh Gaya and Nepal.",
  },
  ayodhya: {
    tagline: "Pilgrimage travel to Ayodhya Dham",
    intro:
      "Since the opening of the Ram Mandir, Ayodhya has become one of the most visited pilgrimage towns in Uttar Pradesh. Visitors arrive at Maharishi Valmiki International Airport, Ayodhya Dham Junction or by road from Lucknow and Gorakhpur. Darshan timings and security arrangements change during major festivals, so we plan pickups and parking points around the current local arrangements.",
    localServices:
      "Airport and railway transfers, darshan trips covering the Ram Mandir, Hanuman Garhi and the ghats of the Saryu, and onward cabs to Lucknow, Varanasi, Prayagraj and Gorakhpur. Tempo Travellers and buses are available for pilgrim groups.",
    travelTips: [
      "Vehicles are often stopped at designated parking areas near the temple; expect some walking.",
      "Ram Navami and Deepotsav bring very large crowds — book well in advance.",
      "Gorakhpur and Lucknow are both roughly 135 km away, around a 3-hour drive.",
    ],
    attractions: ["Shri Ram Janmabhoomi Mandir", "Hanuman Garhi", "Ram ki Paidi", "Kanak Bhawan"],
    seoTitle: "Taxi Service in Ayodhya | Darshan, Airport & Station Cabs",
    seoDescription:
      "Book a taxi in Ayodhya for Ram Mandir darshan, airport and Ayodhya Dham station pickups, and trips to Lucknow, Varanasi and Gorakhpur.",
  },
  prayagraj: {
    tagline: "Sangam pilgrimages and city travel",
    intro:
      "Prayagraj, formerly Allahabad, is known for the Triveni Sangam and the Magh and Kumbh melas. During mela periods many roads close to private vehicles, so we plan drop points with the current traffic plan in mind. Outside mela season the city is a convenient base for trips to Varanasi, Chitrakoot and Ayodhya.",
    localServices:
      "Prayagraj Junction and airport transfers, local sightseeing to the Sangam, Anand Bhawan and Allahabad Fort area, and outstation trips to Varanasi, Chitrakoot, Lucknow and Ayodhya.",
    travelTips: [
      "During Magh Mela and Kumbh, vehicle entry near the Sangam is restricted; expect to walk the last stretch.",
      "Varanasi is about 120 km away and Chitrakoot about 130 km — both work as day trips.",
    ],
    attractions: ["Triveni Sangam", "Anand Bhawan", "Allahabad Fort", "Khusro Bagh"],
    seoTitle: "Taxi Service in Prayagraj (Allahabad) | Sangam & Outstation Cabs",
    seoDescription:
      "Book a Prayagraj taxi for Sangam visits, station and airport transfers, and outstation trips to Varanasi, Chitrakoot, Ayodhya and Lucknow.",
  },
  kushinagar: {
    tagline: "Where the Buddha attained Mahaparinirvana",
    intro:
      "Kushinagar is a quiet town about 50 km from Gorakhpur and an essential stop on the Buddhist circuit. Many visitors combine it with Lumbini across the Nepal border and with Sarnath and Bodh Gaya. The temples and stupas are close together, so a single vehicle with a waiting driver usually covers everything in half a day.",
    localServices:
      "Transfers from Gorakhpur and Kushinagar International Airport, half-day temple visits, and Buddhist circuit itineraries linking Lumbini, Sarnath and Bodh Gaya.",
    travelTips: [
      "Gorakhpur to Kushinagar takes around 1.5 hours by road.",
      "Combine Kushinagar and Lumbini in a 2-day circuit with an overnight stop near the border.",
    ],
    attractions: ["Mahaparinirvana Temple", "Ramabhar Stupa", "Wat Thai Temple", "Matha Kuar Shrine"],
    seoTitle: "Taxi Service in Kushinagar | Buddhist Circuit Cabs",
    seoDescription:
      "Book a taxi to or from Kushinagar for temple visits, Gorakhpur transfers and Buddhist circuit trips to Lumbini, Sarnath and Bodh Gaya.",
  },
  sonauli: {
    tagline: "The main India–Nepal road crossing for eastern UP",
    intro:
      "Sonauli, facing Belahiya and Bhairahawa on the Nepal side, is the busiest crossing for travellers heading from Gorakhpur to Lumbini, Pokhara and Kathmandu. Formalities for travellers and vehicles are handled here, and queues can build during holidays and festival seasons. Our team explains what documents each traveller and vehicle needs before you set off.",
    localServices:
      "Drops at the border, onward vehicles on the Nepal side where arranged, and return pickups for travellers coming back from Nepal towards Gorakhpur, Varanasi and Lucknow.",
    travelTips: [
      "Indian citizens should carry a valid passport or Election Commission voter ID; confirm current rules before travel.",
      "Vehicles entering Nepal need a temporary permit from Nepal customs, charged per day.",
      "Crossings can be slow on weekends and festival days — start early.",
    ],
    attractions: ["Sonauli–Belahiya border crossing", "Gateway to Lumbini (about 25 km)"],
    seoTitle: "Sonauli Border Taxi | Gorakhpur–Sonauli–Nepal Cabs",
    seoDescription:
      "Taxi service to and from the Sonauli (Sunauli) border for travel between Gorakhpur and Nepal — Lumbini, Pokhara and Kathmandu. Document guidance included.",
  },
  delhi: {
    tagline: "Airport, station and outstation travel from the capital",
    intro:
      "Delhi is the starting point for long road journeys towards Agra, Jaipur, the hill stations of Uttarakhand and Himachal, and for families travelling east to Lucknow, Gorakhpur and onward to Nepal. We arrange pickups at Indira Gandhi International Airport, New Delhi, Hazrat Nizamuddin and Anand Vihar Terminal, and plan departures around Delhi's peak traffic windows.",
    localServices:
      "Airport transfers across all IGI terminals, railway station pickups, hourly local hire, NCR transfers to Noida, Gurugram and Ghaziabad, and outstation trips including one-way drops.",
    travelTips: [
      "Share your terminal and flight number for IGI pickups.",
      "Leave before 7 am on outstation trips to avoid morning traffic on exit routes.",
      "Delhi to Agra is roughly 230 km via the Yamuna Expressway.",
    ],
    attractions: ["India Gate", "Qutub Minar", "Red Fort", "Humayun's Tomb"],
    seoTitle: "Taxi Service in Delhi | Airport, Outstation & One-Way Cabs",
    seoDescription:
      "Book a Delhi taxi for IGI airport and station transfers, NCR travel, and outstation trips to Agra, Jaipur, Haridwar, Lucknow and Nepal.",
  },
  agra: {
    tagline: "Taj Mahal visits and Golden Triangle travel",
    intro:
      "Agra is most often visited as part of a day trip from Delhi or as a stop on the Golden Triangle with Jaipur. The Taj Mahal is closed to visitors on Fridays, and vehicles stop at designated parking areas with an electric shuttle for the final stretch, which our drivers factor into the day plan. Mathura and Vrindavan are close enough to combine on the same trip.",
    localServices:
      "Station and airport pickups, sightseeing covering the Taj Mahal, Agra Fort and Fatehpur Sikri, and onward trips to Jaipur, Delhi, Mathura and Vrindavan.",
    travelTips: [
      "The Taj Mahal is closed on Fridays.",
      "Fatehpur Sikri lies about 40 km away and fits on the route to Jaipur.",
    ],
    attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh"],
    seoTitle: "Taxi Service in Agra | Taj Mahal Sightseeing & Outstation Cabs",
    seoDescription:
      "Book an Agra taxi for Taj Mahal sightseeing, station transfers and trips to Jaipur, Delhi, Mathura and Vrindavan.",
  },
  jaipur: {
    tagline: "Pink City sightseeing and Rajasthan road trips",
    intro:
      "Jaipur is the gateway to Rajasthan's heritage circuit. Visitors usually spend a day covering Amber Fort, the City Palace and Hawa Mahal before driving on to Ajmer, Pushkar, Udaipur or Jodhpur. Distances in Rajasthan are long, so we recommend comfortable SUVs or Innova-class cars for multi-day trips.",
    localServices:
      "Airport and Jaipur Junction transfers, full-day city sightseeing, and multi-day Rajasthan tours covering Ajmer, Pushkar, Jodhpur, Udaipur and Jaisalmer.",
    travelTips: [
      "Start early for Amber Fort to avoid queues and midday heat.",
      "Ajmer and Pushkar are about 2.5–3 hours away and work as a long day trip.",
    ],
    attractions: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar"],
    seoTitle: "Taxi Service in Jaipur | Sightseeing & Rajasthan Tour Cabs",
    seoDescription:
      "Book a Jaipur taxi for airport transfers, city sightseeing and multi-day Rajasthan trips to Ajmer, Pushkar, Udaipur and Jodhpur.",
  },
  mumbai: {
    tagline: "Airport transfers and outstation travel from Mumbai",
    intro:
      "In Mumbai most customers need reliable airport transfers and outstation cars to Pune, Nashik, Shirdi and Trimbakeshwar. Traffic varies greatly by hour, so we plan pickup times with generous buffers for flights and trains, and recommend early departures for trips leaving the city.",
    localServices:
      "Airport transfers, railway station pickups from CSMT and Mumbai Central, and outstation trips including one-way drops to Pune and Nashik.",
    travelTips: [
      "Pune is roughly 150 km away via the Mumbai–Pune Expressway, usually 3–4 hours.",
      "Allow extra time in monsoon months when traffic and visibility worsen.",
    ],
    attractions: ["Gateway of India", "Marine Drive", "Siddhivinayak Temple", "Elephanta Caves"],
    seoTitle: "Taxi Service in Mumbai | Airport & Outstation Cabs",
    seoDescription:
      "Book a Mumbai taxi for airport and station transfers and outstation trips to Pune, Nashik and Trimbakeshwar.",
  },
  pune: {
    tagline: "Business travel and Western Ghats getaways",
    intro:
      "Pune customers usually book airport transfers, one-way drops to Mumbai and weekend trips to Lonavala, Mahabaleshwar and the Ashtavinayak temples. For pilgrim groups heading to Shirdi, Nashik or Trimbakeshwar we arrange Tempo Travellers and Force Urbania vans.",
    localServices:
      "Pune Airport and Pune Junction transfers, local hire, one-way Mumbai drops, and Western Ghats and pilgrimage trips.",
    travelTips: [
      "The Mumbai–Pune Expressway is the fastest route but toll charges apply.",
      "Ghat sections can be foggy in the monsoon — avoid late-night departures.",
    ],
    attractions: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort", "Dagdusheth Halwai Ganpati"],
    seoTitle: "Taxi Service in Pune | Airport, Mumbai Drops & Outstation Cabs",
    seoDescription:
      "Book a Pune taxi for airport transfers, one-way drops to Mumbai, and trips to Lonavala, Nashik, Shirdi and Trimbakeshwar.",
  },
  haridwar: {
    tagline: "Ganga aarti and the start of the Char Dham road",
    intro:
      "Haridwar is where many Char Dham and Himalayan pilgrimages start by road. Visitors come for the evening Ganga aarti at Har Ki Pauri and continue to Rishikesh, Kedarnath and Badrinath. Hill driving needs experienced drivers and vehicles suited to mountain roads, which we assign for these trips.",
    localServices:
      "Station pickups, local temple visits, transfers to Rishikesh and Dehradun, and multi-day Char Dham itineraries.",
    travelTips: [
      "Rishikesh is about 25 km away — an easy half-day add-on.",
      "Char Dham trips require registration with the Uttarakhand government; check before you travel.",
    ],
    attractions: ["Har Ki Pauri", "Mansa Devi Temple", "Chandi Devi Temple"],
    seoTitle: "Taxi Service in Haridwar | Rishikesh & Char Dham Cabs",
    seoDescription:
      "Book a Haridwar taxi for station pickups, Rishikesh transfers and Char Dham road trips to Kedarnath and Badrinath.",
  },
  kathmandu: {
    tagline: "Nepal's capital and cultural heart",
    intro:
      "Kathmandu is the destination for most of our India–Nepal road journeys. From Gorakhpur the drive crosses at Sonauli–Bhairahawa and continues through Butwal and Mugling, a long day of mountain driving. Once in the valley we arrange local sightseeing to Pashupatinath, Boudhanath, Swayambhunath and the Durbar Squares of Kathmandu, Patan and Bhaktapur.",
    localServices:
      "Tribhuvan International Airport transfers, valley sightseeing, and road trips to Pokhara, Chitwan and Manakamana. Cross-border trips to and from India are arranged after confirming vehicle permits.",
    travelTips: [
      "The road from the border to Kathmandu includes long hill sections — expect a full day of driving.",
      "Landslides can affect highways during the monsoon (June–September); keep plans flexible.",
      "Indian currency notes above ₹100 may not be accepted everywhere in Nepal.",
    ],
    attractions: ["Pashupatinath Temple", "Boudhanath Stupa", "Swayambhunath", "Kathmandu Durbar Square"],
    seoTitle: "Kathmandu Taxi from India | Gorakhpur–Kathmandu Cabs",
    seoDescription:
      "Book a taxi to Kathmandu from Gorakhpur, Varanasi or Delhi, plus Kathmandu valley sightseeing and trips to Pokhara and Chitwan.",
    faqs: [
      { q: "How long does the drive from Gorakhpur to Kathmandu take?", a: "Plan for a full day: roughly 10–12 hours including the border crossing, depending on traffic, road works and weather." },
    ],
  },
  pashupatinath: {
    tagline: "Nepal's most revered Shiva temple",
    intro:
      "Pashupatinath Temple stands on the banks of the Bagmati in eastern Kathmandu and is among the most important Shiva temples for Hindu pilgrims from India. Most visitors include it in a Kathmandu valley day trip, and many plan their Nepal journey around festivals such as Maha Shivaratri.",
    localServices:
      "Kathmandu hotel and airport pickups for darshan, valley sightseeing, and road journeys from Gorakhpur and Varanasi for pilgrim families and groups.",
    travelTips: [
      "Only Hindus are permitted inside the main temple courtyard.",
      "Maha Shivaratri draws enormous crowds — book transport and stays early.",
    ],
    attractions: ["Pashupatinath Temple", "Guhyeshwari Temple", "Boudhanath Stupa (nearby)"],
    seoTitle: "Pashupatinath Taxi from India | Kathmandu Darshan Cabs",
    seoDescription:
      "Plan Pashupatinath darshan by road from Gorakhpur or Varanasi with taxis and Tempo Travellers, plus Kathmandu valley sightseeing.",
  },
  pokhara: {
    tagline: "Lakes and Himalayan views",
    intro:
      "Pokhara sits beside Phewa Lake with views of the Annapurna range and Machhapuchhre on clear days. From Gorakhpur the road crosses at Sonauli and climbs through Palpa on the Siddhartha Highway — scenic but winding. Pokhara is also the base for road trips towards Muktinath.",
    localServices:
      "Transfers from the border and Kathmandu, Pokhara sightseeing including Sarangkot and Davis Falls, and onward trips to Muktinath and Chitwan.",
    travelTips: [
      "The Siddhartha Highway has many bends — those prone to motion sickness should come prepared.",
      "October to April usually offers the clearest mountain views.",
    ],
    attractions: ["Phewa Lake", "Sarangkot", "World Peace Pagoda", "Davis Falls"],
    seoTitle: "Pokhara Taxi from India | Gorakhpur–Pokhara Cabs",
    seoDescription:
      "Book a taxi to Pokhara from Gorakhpur or Sonauli, plus Pokhara sightseeing and onward trips to Muktinath and Chitwan.",
  },
  muktinath: {
    tagline: "High-altitude pilgrimage in Mustang",
    intro:
      "Muktinath, at roughly 3,700 metres in the Mustang district, is sacred to both Hindus and Buddhists. The journey usually goes via Pokhara and Jomsom, and the road beyond Beni is rough and sometimes affected by weather. Not every vehicle is suitable for this stretch, so we confirm the vehicle type and itinerary — often including a change to a local 4WD jeep — when quoting.",
    localServices:
      "Multi-day pilgrimage itineraries from Gorakhpur and Sonauli via Pokhara, including coordination of local jeeps for the upper section where needed.",
    travelTips: [
      "Allow time to acclimatise; altitude sickness is a real risk at Muktinath.",
      "Permits are required for the Annapurna/Mustang area — confirm current requirements.",
      "Weather can close roads at short notice; keep a buffer day in your plan.",
    ],
    attractions: ["Muktinath Temple", "Jwala Mai Temple", "Jomsom", "Kagbeni"],
    seoTitle: "Muktinath Yatra by Road | Gorakhpur–Muktinath Taxi Packages",
    seoDescription:
      "Plan a Muktinath pilgrimage by road from Gorakhpur via Pokhara and Jomsom, with suitable vehicles for mountain sections confirmed in advance.",
  },
  lumbini: {
    tagline: "Birthplace of the Buddha",
    intro:
      "Lumbini, a UNESCO World Heritage Site, is only about 25 km from the Sonauli–Bhairahawa border, making it the easiest Nepal destination to reach from Gorakhpur. The monastic zone is large and cars are not permitted inside the sacred garden, so visitors walk, cycle or use local electric rickshaws between monasteries.",
    localServices:
      "Day trips and overnight tours from Gorakhpur, combined Kushinagar–Lumbini Buddhist circuit itineraries, and transfers to Gautam Buddha International Airport in Bhairahawa.",
    travelTips: [
      "A Gorakhpur–Lumbini day trip is possible but long; an overnight stay is more relaxed.",
      "Carry water and sun protection — the monastic zone involves a lot of walking.",
    ],
    attractions: ["Maya Devi Temple", "Ashoka Pillar", "World Peace Pagoda", "International monastic zone"],
    seoTitle: "Lumbini Taxi from Gorakhpur | Buddhist Circuit Cabs",
    seoDescription:
      "Book a taxi from Gorakhpur to Lumbini, the birthplace of the Buddha, with Kushinagar–Lumbini circuit options and border guidance.",
  },
  janakpur: {
    tagline: "The city of Sita",
    intro:
      "Janakpur in Nepal's Madhesh Province is revered as the birthplace of Sita, and its Janaki Mandir draws large numbers of pilgrims from India, especially during Vivah Panchami. It is closer to the Bihar border than to Gorakhpur, so routes are planned through the most practical crossing for your starting city.",
    localServices: "Pilgrimage trips to Janakpur from Uttar Pradesh and Bihar, often combined with Ayodhya for Ram–Sita circuit itineraries.",
    travelTips: ["Vivah Panchami (November–December) is the busiest period — book early."],
    attractions: ["Janaki Mandir", "Ram Mandir Janakpur", "Dhanusha Dham"],
    seoTitle: "Janakpur Taxi from India | Ayodhya–Janakpur Pilgrimage Cabs",
    seoDescription:
      "Plan a road trip to Janakpur Dham, birthplace of Sita, from Uttar Pradesh or Bihar, including Ayodhya–Janakpur pilgrimage circuits.",
  },
  chitwan: {
    tagline: "Jungle safaris in the Terai",
    intro:
      "Chitwan National Park is Nepal's best-known wildlife destination, with jeep and canoe safaris from Sauraha. It sits between the border and Kathmandu, so many travellers add a night or two here on a Gorakhpur–Kathmandu or Pokhara itinerary.",
    localServices: "Transfers to Sauraha from the border, Kathmandu and Pokhara, and multi-stop Nepal itineraries including Chitwan.",
    travelTips: ["October to March is the most comfortable season for safaris."],
    attractions: ["Chitwan National Park", "Sauraha", "Elephant breeding centre"],
    seoTitle: "Chitwan Taxi from India | Border, Kathmandu & Pokhara Transfers",
    seoDescription:
      "Book road transfers to Chitwan and Sauraha from the Indian border, Kathmandu or Pokhara as part of a Nepal tour.",
  },
  bhairahawa: {
    tagline: "Nepal's side of the Sonauli crossing",
    intro:
      "Bhairahawa (Siddharthanagar) is the first Nepali town after crossing at Sonauli–Belahiya and is home to Gautam Buddha International Airport. It is the jumping-off point for Lumbini and for the highways to Pokhara and Kathmandu.",
    localServices: "Border and airport transfers, Lumbini trips and onward travel to Butwal, Pokhara and Kathmandu.",
    travelTips: ["Lumbini is roughly a 30–40 minute drive from Bhairahawa."],
    attractions: ["Gautam Buddha International Airport", "Gateway to Lumbini"],
    seoTitle: "Bhairahawa Taxi | Sonauli Border & Gautam Buddha Airport Cabs",
    seoDescription:
      "Taxi service in Bhairahawa for border and airport transfers, Lumbini visits and onward travel to Pokhara and Kathmandu.",
  },
  butwal: {
    tagline: "Where the plains meet the hills",
    intro:
      "Butwal lies where the Terai plains meet the hills, at the junction of the Siddhartha Highway to Pokhara and the East–West Highway towards Chitwan and Kathmandu. It is a common rest stop on Nepal road journeys from Gorakhpur.",
    localServices: "Stopovers and transfers on routes to Pokhara and Kathmandu, and local trips around Butwal and Bhairahawa.",
    travelTips: ["Butwal is a good place for a meal break before the hill sections."],
    attractions: ["Jitgadhi Fort", "Tinau River"],
    seoTitle: "Butwal Taxi | Gorakhpur–Butwal–Pokhara Road Trips",
    seoDescription: "Taxi service to and through Butwal on journeys from Gorakhpur and Sonauli to Pokhara and Kathmandu.",
  },
  birgunj: {
    tagline: "The Raxaul–Birgunj gateway",
    intro:
      "Birgunj faces Raxaul in Bihar and is the main crossing for travellers coming from Bihar and parts of eastern India. It is also a practical route towards Kathmandu via Hetauda and towards Janakpur.",
    localServices: "Cross-border trips via Raxaul–Birgunj, onward cabs to Kathmandu, Chitwan and Janakpur.",
    travelTips: ["Raxaul–Birgunj is often the better crossing for travellers starting in Bihar."],
    attractions: ["Ghantaghar", "Gahawa Mai Temple"],
    seoTitle: "Birgunj Taxi | Raxaul–Birgunj Border & Kathmandu Cabs",
    seoDescription: "Taxi service via the Raxaul–Birgunj border to Kathmandu, Chitwan and Janakpur.",
  },
  manakamana: {
    tagline: "The wish-fulfilling goddess",
    intro:
      "Manakamana Temple sits on a ridge above the Trishuli river in Gorkha district. Most visitors take the cable car from Kurintar on the Prithvi Highway, which makes it an easy stop on the drive between Kathmandu and Pokhara or Chitwan.",
    localServices: "Stopovers at the Kurintar cable car station on Kathmandu–Pokhara and Chitwan itineraries.",
    travelTips: ["Cable car operations can pause for maintenance or weather — check on the day."],
    attractions: ["Manakamana Temple", "Manakamana cable car"],
    seoTitle: "Manakamana Temple Taxi | Kathmandu–Pokhara Stopover Cabs",
    seoDescription: "Visit Manakamana Temple by road and cable car as part of a Kathmandu, Pokhara or Chitwan itinerary from India.",
  },
};
