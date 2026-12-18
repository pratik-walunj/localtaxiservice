// City content — Rajasthan, Punjab, Haryana, Chandigarh and Delhi.
// Facts should be reviewed by the business before launch.
import { compact, type CompactContent } from "./city-content-helpers";

const nw: Record<string, CompactContent> = {
  // ── Rajasthan ──
  ajmer: {
    tag: "Ajmer Sharif Dargah and the road to Pushkar",
    hook: "Ajmer Sharif, Pushkar & Jaipur Cabs",
    intro:
      "Ajmer is home to the Dargah of Khwaja Moinuddin Chishti, one of the most visited Sufi shrines in South Asia, and lies just across the Aravalli hills from Pushkar. Pilgrims of every faith arrive at Ajmer Junction or via Jaipur and Kishangarh airports, and many combine the dargah with Pushkar's lake and Brahma temple. We plan transfers and sightseeing around prayer timings and the crowds of the annual Urs.",
    local:
      "Ajmer Junction pickups, dargah visits, Pushkar day trips, Kishangarh and Jaipur airport transfers, and outstation cabs across Rajasthan.",
    tips: [
      "The lanes near the dargah are closed to cars; the driver drops you at the nearest point.",
      "The Urs brings very large crowds — book well ahead for those dates.",
      "Pushkar is a short drive over the hills, easy to combine with Ajmer in one day.",
    ],
    see: ["Ajmer Sharif Dargah", "Ana Sagar Lake", "Adhai Din Ka Jhonpra", "Taragarh Fort"],
    desc: "Book a taxi in Ajmer for Ajmer Sharif Dargah visits, Pushkar day trips, Jaipur and Kishangarh airport transfers and Rajasthan tours.",
  },
  alwar: {
    tag: "Sariska, Bhangarh and Aravalli forts",
    hook: "Sariska, Delhi & Jaipur Cabs",
    intro:
      "Alwar sits in the Aravalli hills between Delhi and Jaipur, which makes it a popular weekend escape from the capital. Sariska Tiger Reserve, the abandoned town of Bhangarh and the lake palace at Siliserh are all within reach, and the city itself has the Bala Quila fort and the City Palace. We drive weekend visitors from Delhi NCR and run local sightseeing loops from Alwar.",
    local:
      "Sariska safari drops, Bhangarh and Siliserh sightseeing, Alwar station pickups, and outstation cabs to Delhi, Gurugram and Jaipur.",
    tips: [
      "Sariska safari slots are booked separately — we time the drive to your slot.",
      "Bhangarh is closed to visitors between sunset and sunrise.",
      "Leave Delhi early on Fridays to avoid heavy traffic out of Gurugram.",
    ],
    see: ["Sariska Tiger Reserve", "Bhangarh Fort", "Bala Quila", "Siliserh Lake"],
    desc: "Taxi service in Alwar for Sariska Tiger Reserve, Bhangarh Fort and Siliserh trips, plus outstation cabs to Delhi, Gurugram and Jaipur.",
  },
  barmer: {
    tag: "Thar desert crafts on the western frontier",
    hook: "Jodhpur, Jaisalmer & Desert Cabs",
    intro:
      "Barmer lies deep in the Thar desert in western Rajasthan, known for its embroidery, block-printed textiles and carved wooden furniture. The ruined temples of Kiradu, about 35 km away, are among the region's finest. Travellers here usually connect through Jodhpur and continue to Jaisalmer, and we plan long desert drives with rest stops and an early start.",
    local:
      "Local hire, craft village visits, Kiradu temple trips, and outstation cabs to Jodhpur, Jaisalmer and Balotra.",
    tips: [
      "Desert roads are long between towns — carry water and plan fuel stops.",
      "Summer daytime heat is extreme; travel early morning or after sunset.",
      "Areas close to the international border may need permission; we confirm before you travel.",
    ],
    see: ["Kiradu Temples", "Barmer Fort", "Handicraft markets"],
    desc: "Book a taxi in Barmer for Kiradu temples, desert craft villages and long-distance cabs to Jodhpur and Jaisalmer.",
  },
  bharatpur: {
    tag: "Keoladeo bird sanctuary and the Lohagarh fort",
    hook: "Keoladeo, Agra & Jaipur Cabs",
    intro:
      "Bharatpur is famous for Keoladeo National Park, a UNESCO World Heritage wetland that hosts thousands of migratory birds every winter. It sits on the Agra–Jaipur road, so many travellers stop here on the Golden Triangle circuit, often alongside Fatehpur Sikri. The town's Lohagarh fort was famously never captured during the British sieges of the early 19th century.",
    local:
      "Keoladeo park drops, Fatehpur Sikri side trips, Bharatpur Junction pickups, and outstation cabs to Agra, Mathura, Jaipur and Delhi.",
    tips: [
      "Keoladeo is best from November to February; inside the park you explore by cycle-rickshaw, cycle or on foot.",
      "Arrive at opening time for the best birding light.",
      "Fatehpur Sikri is close enough to visit on the same day.",
    ],
    see: ["Keoladeo National Park", "Lohagarh Fort", "Deeg Palace", "Fatehpur Sikri (nearby)"],
    desc: "Taxi service in Bharatpur for Keoladeo National Park, Deeg and Fatehpur Sikri, and outstation cabs to Agra, Mathura, Jaipur and Delhi.",
  },
  bikaner: {
    tag: "Junagarh Fort, camel country and bhujia",
    hook: "Desert Tours & Outstation Cabs",
    intro:
      "Bikaner is a desert city in northern Rajasthan built around the magnificent Junagarh Fort, which unusually was built on flat ground rather than a hilltop. The National Research Centre on Camel, the Karni Mata temple at Deshnoke and the city's famous bhujia make it a distinctive stop between Jaisalmer, Jodhpur and Delhi. Our drivers plan long desert stretches carefully.",
    local:
      "City sightseeing, Deshnoke Karni Mata trips, Bikaner station pickups, and outstation cabs to Jaisalmer, Jodhpur, Jaipur and Delhi.",
    tips: [
      "Deshnoke is a short drive and works well as a half-day trip.",
      "The camel festival in January draws big crowds — book early.",
      "Distances in western Rajasthan are long; plan overnight stops on multi-city tours.",
    ],
    see: ["Junagarh Fort", "Karni Mata Temple, Deshnoke", "Lalgarh Palace", "Camel Research Centre"],
    desc: "Book a taxi in Bikaner for Junagarh Fort, Deshnoke Karni Mata and desert tours, with outstation cabs to Jaisalmer, Jodhpur, Jaipur and Delhi.",
  },
  chittorgarh: {
    tag: "India's largest fort and the story of Rani Padmini",
    hook: "Fort Tours, Udaipur & Outstation Cabs",
    intro:
      "Chittorgarh Fort, a UNESCO World Heritage Site, is one of the largest forts in India and the setting of the Rajput stories of Rani Padmini and Meera Bai. The fort plateau stretches for kilometres, so visitors need a car to move between the Vijay Stambh, Kirti Stambh and the palaces. Chittorgarh sits a couple of hours from Udaipur, making it a common day trip or stop on the way to Jaipur.",
    local:
      "Full fort circuits, Chittorgarh station pickups, Udaipur airport transfers, and outstation cabs to Udaipur, Ajmer, Kota and Jaipur.",
    tips: [
      "Keep the car for the fort visit — the sights are far apart on the plateau.",
      "Allow at least half a day for the fort.",
      "Combine with Udaipur or Bundi for a relaxed Mewar circuit.",
    ],
    see: ["Chittorgarh Fort", "Vijay Stambh", "Rani Padmini's Palace", "Meera Temple"],
    desc: "Taxi service in Chittorgarh for fort sightseeing, Udaipur day trips and airport transfers, and cabs to Ajmer, Kota and Jaipur.",
  },
  jaisalmer: {
    tag: "The golden city of the Thar",
    hook: "Desert Safari, Fort & Outstation Cabs",
    intro:
      "Jaisalmer's sandstone fort rises from the Thar desert and is one of the few living forts in the world, with homes and shops still inside its walls. Visitors come for the havelis, Gadisar Lake and evenings in the dunes at Sam or Khuri. Because Jaisalmer is far from other cities, most travellers arrive from Jodhpur by road, and we plan those long drives with comfortable stops.",
    local:
      "City and fort sightseeing, Sam and Khuri dune drops, Kuldhara visits, and outstation cabs to Jodhpur, Bikaner and Barmer.",
    tips: [
      "Visit the dunes for sunset and return after dark — the driver waits for you.",
      "October to March is the most comfortable season.",
      "Areas near the border have restrictions; tell us your plans in advance.",
    ],
    see: ["Jaisalmer Fort", "Patwon ki Haveli", "Sam Sand Dunes", "Kuldhara", "Gadisar Lake"],
    desc: "Book a taxi in Jaisalmer for fort and haveli sightseeing, Sam and Khuri dune trips, and outstation cabs to Jodhpur and Bikaner.",
  },
  jodhpur: {
    tag: "The blue city below Mehrangarh",
    hook: "Sightseeing, Airport & Outstation Cabs",
    intro:
      "Jodhpur is dominated by Mehrangarh Fort, rising above the blue-washed houses of the old city. It is the hub of western Rajasthan, so most journeys to Jaisalmer, Barmer, Mount Abu and Udaipur pass through it. We handle airport and station pickups, full-day city sightseeing, and long drives across the desert, including the Jain temples at Osian and Ranakpur.",
    local:
      "Jodhpur airport and station pickups, Mehrangarh, Umaid Bhawan and Jaswant Thada sightseeing, and outstation cabs to Jaisalmer, Udaipur, Osian and Mount Abu.",
    tips: [
      "The old city lanes are narrow; the driver drops you close and you walk the clock tower market.",
      "Ranakpur makes a scenic stop on the way to Udaipur.",
      "Start the Jaisalmer drive early to arrive in daylight.",
    ],
    see: ["Mehrangarh Fort", "Umaid Bhawan Palace", "Jaswant Thada", "Clock Tower Market"],
    desc: "Taxi service in Jodhpur for airport pickups, Mehrangarh and city sightseeing, and outstation cabs to Jaisalmer, Udaipur, Osian and Mount Abu.",
  },
  kota: {
    tag: "Chambal city and the road to Bundi",
    hook: "Local, Bundi & Outstation Cabs",
    intro:
      "Kota, on the Chambal river, is best known today as a coaching hub where students from across India prepare for engineering and medical entrance exams. Parents visiting their children make up much of our work, along with trips to the Chambal Garden, the Garadia Mahadev viewpoint and nearby Bundi with its stepwells and painted palace. Kota Junction is a major stop on the Delhi–Mumbai rail line.",
    local:
      "Kota Junction pickups, student and parent travel, Bundi day trips, and outstation cabs to Jaipur, Udaipur, Chittorgarh and Ujjain.",
    tips: [
      "Bundi is a short drive and makes a relaxed half-day trip.",
      "Book ahead around admission and exam seasons when parents travel in large numbers.",
      "The Chambal riverfront is best in the evening.",
    ],
    see: ["Chambal River Front", "Garadia Mahadev", "Kota Garh Palace", "Bundi (nearby)"],
    desc: "Book a taxi in Kota for station pickups, student and parent travel, Bundi day trips and outstation cabs to Jaipur, Udaipur and Ujjain.",
  },
  "mount-abu": {
    tag: "Rajasthan's only hill station",
    hook: "Hill Station, Dilwara & Outstation Cabs",
    intro:
      "Mount Abu is Rajasthan's only hill station, set on a plateau in the Aravallis above the Gujarat border. Visitors come for the intricately carved Dilwara Jain temples, boating on Nakki Lake and the views from Guru Shikhar, the highest point in the range. Most travellers arrive through Abu Road station or by car from Udaipur or Ahmedabad.",
    local:
      "Abu Road station pickups, Dilwara, Nakki Lake and Guru Shikhar sightseeing, and outstation cabs to Udaipur, Jodhpur and Ahmedabad.",
    tips: [
      "The ghat road from Abu Road is winding; allow extra time.",
      "Dilwara temples have fixed visiting hours for tourists — check before you go.",
      "Evenings can be cool even in summer; carry a light jacket.",
    ],
    see: ["Dilwara Temples", "Nakki Lake", "Guru Shikhar", "Sunset Point"],
    desc: "Taxi service in Mount Abu for Abu Road station pickups, Dilwara temples and sightseeing, and cabs to Udaipur, Jodhpur and Ahmedabad.",
  },
  nagaur: {
    tag: "Ahhichatragarh fort and the cattle fair",
    hook: "Jodhpur, Bikaner & Local Cabs",
    intro:
      "Nagaur lies between Jodhpur and Bikaner in the heart of Marwar, known for the Ahhichatragarh fort with its restored palaces and water systems. Its winter cattle fair is one of the largest in India, and the district is also known for its methi (fenugreek). We drive travellers between Nagaur and the major Rajasthan cities and to the pilgrimage sites at Khinvsar and Merta.",
    local:
      "Local hire, fort visits, Merta (Meera Bai temple) trips, and outstation cabs to Jodhpur, Bikaner, Ajmer and Jaipur.",
    tips: [
      "The cattle fair is held in late January or February; book early for those dates.",
      "Desert stretches are long; plan fuel and refreshment stops.",
      "Merta is a short detour for devotees of Meera Bai.",
    ],
    see: ["Ahhichatragarh Fort", "Nagaur cattle fair", "Meera Bai Temple, Merta"],
    desc: "Book a taxi in Nagaur for Ahhichatragarh Fort, the cattle fair and trips to Jodhpur, Bikaner, Ajmer and Jaipur.",
  },
  pushkar: {
    tag: "The sacred lake and the Brahma temple",
    hook: "Pilgrimage, Ajmer & Jaipur Cabs",
    intro:
      "Pushkar surrounds a sacred lake ringed by ghats and is home to one of the very few temples in India dedicated to Lord Brahma. The town is quiet most of the year and fills up for the Pushkar camel fair around Kartik Purnima. Most visitors arrive via Ajmer, just over the hills, and many continue to Jaipur, Jodhpur or Udaipur.",
    local:
      "Ajmer station pickups, Kishangarh and Jaipur airport transfers, Savitri temple drop-offs, and outstation cabs to Jaipur, Jodhpur and Udaipur.",
    tips: [
      "Vehicles cannot enter the market around the lake; the driver drops you at the edge.",
      "Pushkar fair dates book out early — reserve months ahead.",
      "The Savitri temple hilltop is reached by steps or ropeway; go early for cooler weather.",
    ],
    see: ["Pushkar Lake", "Brahma Temple", "Savitri Temple", "Pushkar camel fair"],
    desc: "Taxi service in Pushkar for Ajmer pickups, Jaipur and Kishangarh airport transfers, and cabs to Jodhpur and Udaipur. Book for the Pushkar fair early.",
  },
  udaipur: {
    tag: "The city of lakes",
    hook: "Sightseeing, Airport & Outstation Cabs",
    intro:
      "Udaipur is built around Lake Pichola and Fateh Sagar, with the City Palace rising from the water's edge. It is a favourite for holidays and destination weddings, and the base for day trips to Kumbhalgarh, Ranakpur, Chittorgarh and Nathdwara. We handle Maharana Pratap Airport transfers, city sightseeing and wedding guest transport with coordinated multi-car schedules.",
    local:
      "Airport transfers, City Palace and lake sightseeing, wedding guest shuttles, and day trips to Kumbhalgarh, Ranakpur, Nathdwara and Chittorgarh.",
    tips: [
      "Kumbhalgarh and Ranakpur can be combined in one long day.",
      "Old-city lanes near the City Palace are narrow; a sedan is easier than a large SUV.",
      "Wedding season (October to February) books out — reserve early for groups.",
    ],
    see: ["City Palace", "Lake Pichola", "Sajjangarh (Monsoon Palace)", "Saheliyon ki Bari"],
    desc: "Book a taxi in Udaipur for airport transfers, lake and palace sightseeing, wedding transport and day trips to Kumbhalgarh, Ranakpur and Chittorgarh.",
  },

  // ── Punjab ──
  amritsar: {
    tag: "The Golden Temple and the Attari–Wagah border",
    hook: "Golden Temple, Wagah & Airport Cabs",
    intro:
      "Amritsar is home to Sri Harmandir Sahib, the Golden Temple, the holiest shrine of Sikhism, along with Jallianwala Bagh and the Partition Museum. Many visitors drive out to the Attari–Wagah border for the evening retreat ceremony. We handle Sri Guru Ram Dass Jee International Airport and station pickups, city sightseeing, and trips into the Himachal hills and Jammu.",
    local:
      "Airport and station transfers, Golden Temple and Wagah border trips, and outstation cabs to Dharamshala, Dalhousie, Jammu and Chandigarh.",
    tips: [
      "Reach Attari well before the retreat ceremony to get seating.",
      "Vehicles cannot reach the Golden Temple gates; the driver drops you at the nearest point.",
      "Dharamshala and Dalhousie are popular onward hill trips.",
    ],
    see: ["Golden Temple", "Jallianwala Bagh", "Attari–Wagah Border", "Partition Museum"],
    desc: "Taxi service in Amritsar for Golden Temple visits, Wagah border trips, airport transfers and outstation cabs to Dharamshala, Dalhousie and Jammu.",
  },
  bathinda: {
    tag: "Qila Mubarak and the Malwa plains",
    hook: "Local, Talwandi Sabo & Outstation Cabs",
    intro:
      "Bathinda is a major city in Punjab's Malwa region, built around Qila Mubarak, one of the oldest surviving forts in India. Takht Sri Damdama Sahib at Talwandi Sabo, one of the five Sikh takhts, is a short drive away. Bathinda's railway junction and its links to Haryana and Rajasthan make it a busy starting point for trips across north India.",
    local:
      "Station pickups, Talwandi Sabo pilgrimage trips, and outstation cabs to Chandigarh, Amritsar, Ludhiana, Delhi and Sri Ganganagar.",
    tips: [
      "Talwandi Sabo is close enough for a half-day pilgrimage.",
      "Winter fog in December and January can slow highway travel — start later in the morning.",
      "Chandigarh airport is the usual choice for flights.",
    ],
    see: ["Qila Mubarak", "Takht Sri Damdama Sahib", "Bathinda Lake"],
    desc: "Book a taxi in Bathinda for Talwandi Sabo, station pickups and outstation cabs to Chandigarh, Amritsar, Ludhiana and Delhi.",
  },
  jalandhar: {
    tag: "Sports goods city of the Doaba",
    hook: "Local, Amritsar & Airport Cabs",
    intro:
      "Jalandhar lies in Punjab's Doaba region and is famous for manufacturing sports goods used around the world. Many families here have relatives overseas, so airport runs to Amritsar, Chandigarh and Delhi are among our busiest trips. The Devi Talab Mandir and the Wonderland theme park are popular local stops.",
    local:
      "Airport transfers to Amritsar, Chandigarh and Delhi, station pickups, NRI family travel, and outstation cabs to the Himachal hills.",
    tips: [
      "Amritsar airport is the closest; Delhi offers more international connections.",
      "Share your flight number so we can track delays on international arrivals.",
      "Dharamshala and McLeod Ganj make a scenic weekend from Jalandhar.",
    ],
    see: ["Devi Talab Mandir", "Pushpa Gujral Science City", "Wonderland"],
    desc: "Taxi service in Jalandhar for Amritsar, Chandigarh and Delhi airport transfers, NRI family travel and trips to Dharamshala and the hills.",
  },
  ludhiana: {
    tag: "Punjab's industrial heart",
    hook: "Airport, Corporate & Outstation Cabs",
    intro:
      "Ludhiana is Punjab's largest city and a major centre for hosiery, bicycles and manufacturing. Business visitors, exporters and families with relatives abroad keep our cars busy on airport runs to Chandigarh, Amritsar and Delhi. The Punjab Agricultural University and the Rural Heritage Museum are worth a visit, and the Himachal hills are within comfortable reach.",
    local:
      "Corporate hire, factory visits, airport transfers, Ludhiana station pickups, and outstation cabs to Shimla, Manali, Amritsar and Delhi.",
    tips: [
      "Chandigarh airport is usually the closest for domestic flights.",
      "Winter fog can delay early-morning departures; we build in a buffer.",
      "Manali is a long drive — plan an early start or a stop on the way.",
    ],
    see: ["Punjab Rural Heritage Museum", "Phillaur Fort", "Gurudwara Manji Sahib, Alamgir"],
    desc: "Book a taxi in Ludhiana for airport transfers, corporate hire and outstation cabs to Chandigarh, Amritsar, Shimla, Manali and Delhi.",
  },
  pathankot: {
    tag: "Gateway to Himachal and Jammu & Kashmir",
    hook: "Dalhousie, Dharamshala & Jammu Cabs",
    intro:
      "Pathankot sits where Punjab, Himachal Pradesh and Jammu & Kashmir meet, so it is the natural starting point for trips to Dalhousie, Dharamshala, McLeod Ganj and Jammu. Pathankot Cantt and Chakki Bank stations receive trains from across India, and we meet passengers there for onward hill journeys. Our drivers are used to the mountain roads.",
    local:
      "Station pickups, hill transfers to Dalhousie, Khajjiar, Dharamshala and McLeod Ganj, and cabs to Jammu, Katra and Amritsar.",
    tips: [
      "Hill roads are slow; allow extra time for Dalhousie and Dharamshala.",
      "Snow can close upper roads in winter — we check conditions before you travel.",
      "Katra for Vaishno Devi is a common onward trip.",
    ],
    see: ["Shahpurkandi Fort", "Mukteshwar Mahadev Temple", "Ranjit Sagar Dam"],
    desc: "Taxi service in Pathankot for station pickups and hill trips to Dalhousie, Khajjiar, Dharamshala, McLeod Ganj, Jammu and Katra.",
  },
  patiala: {
    tag: "Royal city of pegs, juttis and the Qila Mubarak",
    hook: "Local, Chandigarh & Outstation Cabs",
    intro:
      "Patiala was the capital of a princely state, and its Qila Mubarak, Sheesh Mahal and Moti Bagh palace still reflect that royal past. The Gurudwara Dukh Niwaran Sahib is the city's most important shrine. Patiala is close to Chandigarh and Ambala, so we handle frequent airport runs, family visits and shopping trips for the city's famous juttis and parandis.",
    local:
      "Local sightseeing, Chandigarh airport transfers, Ambala and Rajpura station pickups, and outstation cabs to Delhi, Shimla and Amritsar.",
    tips: [
      "Chandigarh airport is close for most flights.",
      "The old-city bazaars near Qila Mubarak are congested — a smaller car is easier.",
      "Shimla makes a pleasant weekend trip.",
    ],
    see: ["Qila Mubarak", "Sheesh Mahal", "Gurudwara Dukh Niwaran Sahib", "Baradari Gardens"],
    desc: "Book a taxi in Patiala for Chandigarh airport transfers, city sightseeing and outstation cabs to Delhi, Shimla and Amritsar.",
  },
  "sas-nagar": {
    tag: "Mohali, Chandigarh's IT twin",
    hook: "Airport, Corporate & Outstation Cabs",
    intro:
      "SAS Nagar, better known as Mohali, forms part of the Chandigarh Tricity and is home to the Chandigarh International Airport, IT parks and the PCA cricket stadium. Our Mohali work is mostly airport transfers, corporate commutes and weekend trips into the Himachal hills. We pick up from any sector, IT City or Aerocity address.",
    local:
      "Chandigarh airport transfers, corporate hire, Tricity local travel, and outstation cabs to Shimla, Manali, Kasauli, Amritsar and Delhi.",
    tips: [
      "The airport is close to Aerocity and the southern sectors — still allow time for security.",
      "Kasauli and Shimla make easy weekend trips.",
      "Share your sector and house number for faster pickups.",
    ],
    see: ["Gurudwara Sri Amb Sahib", "Chhatbir Zoo (nearby)", "PCA Stadium"],
    desc: "Taxi service in Mohali (SAS Nagar) for Chandigarh airport transfers, corporate hire and outstation trips to Shimla, Manali, Kasauli and Amritsar.",
  },

  // ── Chandigarh ──
  chandigarh: {
    tag: "Le Corbusier's planned city at the foot of the Shivaliks",
    hook: "Airport, Local & Hill Station Cabs",
    intro:
      "Chandigarh, planned by Le Corbusier, is the shared capital of Punjab and Haryana and the main gateway to the Himachal hills. Its wide sector roads, the Rock Garden and Sukhna Lake make it pleasant to explore, and Shimla, Kasauli and Manali are all popular onward trips. We cover airport and station transfers, local hire across the Tricity, and long hill journeys.",
    local:
      "Chandigarh airport and station transfers, Tricity hire, and outstation cabs to Shimla, Kasauli, Manali, Amritsar and Delhi.",
    tips: [
      "Shimla is a comfortable half-day drive; Manali is best started early in the morning.",
      "Hill roads close or slow down in snow — we check conditions in winter.",
      "Sukhna Lake is best at sunrise or sunset.",
    ],
    see: ["Rock Garden", "Sukhna Lake", "Capitol Complex", "Rose Garden"],
    desc: "Book a taxi in Chandigarh for airport transfers, local Tricity travel and hill trips to Shimla, Kasauli and Manali.",
  },

  // ── Haryana ──
  ambala: {
    tag: "Cantonment junction on the road to the hills",
    hook: "Local, Chandigarh & Outstation Cabs",
    intro:
      "Ambala sits at the junction of the Delhi–Amritsar and Chandigarh–Shimla routes, and its Cantonment station is one of the busiest in north India. Many travellers arrive here by train and continue by road to Chandigarh, Shimla or the Punjab cities. Ambala is also known for its scientific instruments industry.",
    local:
      "Ambala Cantt station pickups, Chandigarh airport transfers, and outstation cabs to Shimla, Kasauli, Kurukshetra, Delhi and Amritsar.",
    tips: [
      "Share your train number for Ambala Cantt pickups so we can track delays.",
      "Kasauli and Shimla are easy onward trips.",
      "Winter fog can slow early-morning highway travel.",
    ],
    see: ["Gurudwara Manji Sahib", "Bhawani Amba Temple", "Ambala Cantonment"],
    desc: "Taxi service in Ambala for Ambala Cantt station pickups, Chandigarh airport transfers and trips to Shimla, Kasauli, Kurukshetra and Delhi.",
  },
  faridabad: {
    tag: "Industrial Haryana on Delhi's southern edge",
    hook: "Delhi Airport, NCR & Outstation Cabs",
    intro:
      "Faridabad is Haryana's largest city and part of Delhi NCR, linked to the capital by road and the Delhi Metro. Its industrial areas keep corporate travel steady, and residents use our cabs for Delhi airport, Agra and Mathura–Vrindavan trips via the nearby expressways. Surajkund, home to the annual crafts fair, is on the city's edge.",
    local:
      "Delhi IGI transfers, corporate and hourly hire, and outstation cabs to Agra, Mathura, Vrindavan, Jaipur and the hills.",
    tips: [
      "Allow extra time to Delhi airport at peak hours.",
      "The Surajkund crafts fair is held in February — expect heavy traffic nearby.",
      "Mathura and Vrindavan make an easy day trip.",
    ],
    see: ["Surajkund", "Badkhal Lake", "Raja Nahar Singh Palace, Ballabgarh"],
    desc: "Book a taxi in Faridabad for Delhi airport transfers, corporate hire and outstation trips to Agra, Mathura, Vrindavan and Jaipur.",
  },
  gurugram: {
    tag: "Corporate Gurugram, minutes from Delhi airport",
    hook: "Airport, Corporate & Outstation Cabs",
    intro:
      "Gurugram is one of India's leading corporate hubs, with Cyber City, Golf Course Road and the business parks along the Delhi–Jaipur highway. It is very close to Delhi's IGI Airport, so airport transfers, corporate hire and weekend trips to Jaipur, Alwar and Neemrana make up most of our work here. We pick up from any office campus, society or hotel.",
    local:
      "Delhi airport transfers, corporate and hourly hire, and outstation cabs to Jaipur, Agra, Alwar, Neemrana, Rishikesh and the hills.",
    tips: [
      "The airport is close, but peak-hour traffic on NH-48 can be heavy — leave a buffer.",
      "Jaipur is a comfortable road trip via the highway or the expressway.",
      "Share your tower and gate number for faster society pickups.",
    ],
    see: ["Leisure Valley Park", "Sultanpur National Park", "Cyber Hub", "Damdama Lake"],
    desc: "Taxi service in Gurugram for Delhi airport transfers, corporate hire and outstation trips to Jaipur, Agra, Alwar, Neemrana and the hills.",
  },
  hisar: {
    tag: "Steel city of western Haryana",
    hook: "Local, Delhi & Outstation Cabs",
    intro:
      "Hisar is a major city in western Haryana, known for its steel industry, its agricultural university and the archaeological site at Rakhigarhi, one of the largest Harappan settlements found in India. Families and business travellers book our cars for Delhi airport runs, trips to Chandigarh and journeys into Rajasthan and Punjab.",
    local:
      "Local hire, Hisar station pickups, Delhi airport transfers, and outstation cabs to Chandigarh, Rohtak, Sirsa and Jaipur.",
    tips: [
      "Delhi airport is a few hours away — allow time for NCR traffic.",
      "Rakhigarhi is a worthwhile half-day trip for history lovers.",
      "Winter fog can slow highway driving early in the morning.",
    ],
    see: ["Rakhigarhi", "Firoz Shah Palace Complex", "Agroha Dham"],
    desc: "Book a taxi in Hisar for Delhi airport transfers, Rakhigarhi and Agroha trips, and outstation cabs to Chandigarh, Rohtak and Jaipur.",
  },
  karnal: {
    tag: "On the Grand Trunk Road between Delhi and Chandigarh",
    hook: "Local, Delhi & Chandigarh Cabs",
    intro:
      "Karnal lies on the GT Road roughly midway between Delhi and Chandigarh, and is home to the National Dairy Research Institute. Its position makes it a common starting point for trips to both cities and to the hills beyond. Karna Lake on the highway is a familiar stop for travellers, and Kurukshetra is a short drive north.",
    local:
      "Local hire, Delhi and Chandigarh airport transfers, and outstation cabs to Kurukshetra, Panipat, Shimla, Haridwar and Rishikesh.",
    tips: [
      "Choose Delhi or Chandigarh airport depending on your flight; we help you compare.",
      "Kurukshetra makes an easy half-day pilgrimage.",
      "Haridwar is reachable via Yamunanagar and Saharanpur.",
    ],
    see: ["Karna Lake", "Kalandar Shah Tomb", "Kurukshetra (nearby)"],
    desc: "Taxi service in Karnal for Delhi and Chandigarh airport transfers and trips to Kurukshetra, Panipat, Shimla, Haridwar and Rishikesh.",
  },
  kurukshetra: {
    tag: "Land of the Bhagavad Gita",
    hook: "Pilgrimage, Delhi & Chandigarh Cabs",
    intro:
      "Kurukshetra is revered as the battlefield of the Mahabharata and the place where Krishna delivered the Bhagavad Gita to Arjuna at Jyotisar. Pilgrims bathe at the vast Brahma Sarovar, especially during solar eclipses and the International Gita Mahotsav. Sites are spread across the area, so a car with a driver who knows them makes visits much easier.",
    local:
      "Pilgrimage circuits covering Brahma Sarovar, Jyotisar, Sannihit Sarovar and Bhadrakali temple, station pickups, and cabs to Delhi, Chandigarh and Pehowa.",
    tips: [
      "Solar eclipse days and Gita Jayanti bring very large crowds.",
      "Allow a full day to see the main sites without rushing.",
      "Pehowa is a short trip for those performing rituals for ancestors.",
    ],
    see: ["Brahma Sarovar", "Jyotisar", "Sannihit Sarovar", "Kurukshetra Panorama & Science Centre"],
    desc: "Book a taxi in Kurukshetra for Brahma Sarovar, Jyotisar and pilgrimage circuits, plus cabs to Delhi, Chandigarh and Pehowa.",
  },
  palwal: {
    tag: "Southern Haryana between Delhi and Mathura",
    hook: "Delhi NCR, Mathura & Local Cabs",
    intro:
      "Palwal lies on the Delhi–Mathura highway in southern Haryana, close to Faridabad and the Western Peripheral and Eastern Peripheral expressways. It is a convenient starting point for Mathura and Vrindavan pilgrimages and for Delhi airport transfers. Families also book our cars for weddings and functions across the district.",
    local:
      "Local hire, Delhi airport transfers, Mathura–Vrindavan day trips, and cabs to Faridabad, Noida, Agra and Jaipur.",
    tips: [
      "Mathura and Vrindavan are close enough for a same-day visit.",
      "Allow extra time for Delhi airport at peak hours.",
      "Expressway tolls are itemised in your quotation.",
    ],
    see: ["Panchvati Temple", "Mathura and Vrindavan (nearby)"],
    desc: "Taxi service in Palwal for Delhi airport transfers, Mathura and Vrindavan day trips, weddings and travel to Faridabad, Noida and Agra.",
  },
  panipat: {
    tag: "Historic battlefields and the textile city",
    hook: "Local, Delhi & Outstation Cabs",
    intro:
      "Panipat is known for the three historic battles fought on its plains and today for its handloom and recycled-textile industry. It lies on the GT Road north of Delhi, so business travellers and families use our cabs for Delhi airport runs and trips towards Chandigarh, Haridwar and the hills. The Panipat Museum tells the story of the battles.",
    local:
      "Local hire, textile-industry business travel, Delhi airport transfers, and outstation cabs to Chandigarh, Kurukshetra, Haridwar and Rishikesh.",
    tips: [
      "Delhi airport traffic is heaviest in the evening — plan accordingly.",
      "Kurukshetra is a short drive north on the same highway.",
      "Haridwar is reachable via Shamli and Muzaffarnagar.",
    ],
    see: ["Panipat Museum", "Kabuli Bagh Mosque", "Kala Amb", "Tomb of Ibrahim Lodi"],
    desc: "Book a taxi in Panipat for Delhi airport transfers, business travel and outstation cabs to Chandigarh, Kurukshetra, Haridwar and Rishikesh.",
  },
  rewari: {
    tag: "Southern Haryana's railway junction",
    hook: "Local, Gurugram & Jaipur Cabs",
    intro:
      "Rewari is an old town in southern Haryana with a major railway junction and a heritage steam locomotive shed that still houses working engines. It lies between Gurugram and the Rajasthan border, so travellers here head both to Delhi NCR and towards Jaipur and Alwar. We handle station pickups, airport runs and family travel.",
    local:
      "Rewari station pickups, Delhi airport transfers, and outstation cabs to Gurugram, Jaipur, Alwar and Neemrana.",
    tips: [
      "Delhi airport is reached via Gurugram — allow a buffer for traffic.",
      "Neemrana Fort Palace is a short drive towards Jaipur.",
      "The steam loco shed has limited visiting hours; check before you go.",
    ],
    see: ["Rewari Steam Loco Shed", "Rao Tula Ram memorial", "Neemrana (nearby)"],
    desc: "Taxi service in Rewari for station pickups, Delhi airport transfers and trips to Gurugram, Jaipur, Alwar and Neemrana.",
  },
  rohtak: {
    tag: "Education hub west of Delhi",
    hook: "Local, Delhi & Outstation Cabs",
    intro:
      "Rohtak is an education and medical centre in Haryana, home to Maharshi Dayanand University, PGIMS and an IIM campus. Students, patients and their families travel here from across the state, and many continue to Delhi airport or Chandigarh. The Tilyar Lake is the city's main green space.",
    local:
      "Local hire, hospital transport, Delhi airport transfers, and outstation cabs to Chandigarh, Hisar, Jaipur and Haridwar.",
    tips: [
      "Delhi airport is usually around two hours away, more in peak traffic.",
      "Share hospital block or hostel details for faster campus pickups.",
      "Winter fog can slow morning departures.",
    ],
    see: ["Tilyar Lake", "Asthal Bohar Math", "PGIMS Rohtak"],
    desc: "Book a taxi in Rohtak for Delhi airport transfers, hospital and campus travel, and outstation cabs to Chandigarh, Hisar and Jaipur.",
  },
  sirsa: {
    tag: "Haryana's north-west, near Punjab and Rajasthan",
    hook: "Local, Bathinda & Outstation Cabs",
    intro:
      "Sirsa lies in north-west Haryana near the Punjab and Rajasthan borders, in a farming region of cotton and wheat. The city is known for several large religious deras and the Tara Baba Kutiya. Because it is far from the main airports, residents book our cars for long airport transfers to Delhi and Chandigarh, and trips to Bathinda, Hisar and Sri Ganganagar.",
    local:
      "Local hire, station pickups, Delhi and Chandigarh airport transfers, and outstation cabs to Bathinda, Hisar and Sri Ganganagar.",
    tips: [
      "Airport transfers are long — leave plenty of buffer for your flight.",
      "Winter fog can affect early-morning departures.",
      "Crossing into Punjab or Rajasthan is routine for our vehicles.",
    ],
    see: ["Tara Baba Kutiya", "Sirsa city markets"],
    desc: "Taxi service in Sirsa for Delhi and Chandigarh airport transfers and trips to Bathinda, Hisar and Sri Ganganagar.",
  },

  sonipat: {
    tag: "Education city on Delhi's northern edge",
    hook: "Delhi NCR, Murthal & Outstation Cabs",
    intro:
      "Sonipat lies just north of Delhi on the GT Road and has grown into an education hub, with several private universities in the Rajiv Gandhi Education City. Murthal, on the highway, is famous for its roadside dhabas and parathas. Students, parents and commuters book our cabs for Delhi airport runs, campus moves and trips towards Panipat, Chandigarh and the hills.",
    local:
      "University campus pickups, Delhi airport transfers, local hire, and outstation cabs to Panipat, Karnal, Chandigarh, Haridwar and Rishikesh.",
    tips: [
      "The Delhi airport trip can be slow at the Delhi border in peak hours — leave a buffer.",
      "Share your campus gate and hostel name for faster pickups.",
      "A Murthal dhaba stop is a popular break on any GT Road trip.",
    ],
    see: ["Murthal dhabas", "Rajiv Gandhi Education City", "Khwaja Khizr Tomb"],
    desc: "Taxi service in Sonipat for university campus travel, Delhi airport transfers and trips to Panipat, Chandigarh, Haridwar and Rishikesh.",
  },

  // ── Delhi ──
  "dwarka-delhi": {
    tag: "South-west Delhi, next to IGI Airport",
    hook: "Airport, Local & Outstation Cabs",
    intro:
      "Dwarka is a large planned sub-city in south-west Delhi, right next to Indira Gandhi International Airport and linked by the Blue Line and Airport Express metros. Its location makes it ideal for airport transfers, and the Yashobhoomi convention centre brings a steady stream of event visitors. We pick up from any Dwarka sector, society or hotel.",
    local:
      "IGI Airport transfers (all terminals), Yashobhoomi event travel, local hire, and outstation cabs to Agra, Jaipur, Rishikesh and the hills.",
    tips: [
      "Tell us your terminal (T1, T2 or T3) so the driver goes to the right pickup point.",
      "Share your sector, society and tower for faster pickups.",
      "Jaipur is quickly reached via the Dwarka Expressway and NH-48.",
    ],
    see: ["ISKCON Dwarka", "Yashobhoomi (IICC)", "Dwarka Sector 21 Metro hub"],
    desc: "Book a taxi in Dwarka, Delhi for IGI airport transfers, Yashobhoomi event travel and outstation cabs to Agra, Jaipur and Rishikesh.",
  },
};

export const northwestContent = compact(nw);
