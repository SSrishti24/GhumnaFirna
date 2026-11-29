
import mandu from "../assets/heritages/mandu.png";
import maheshwar from "../assets/heritages/maheshwar.png";
import chittorgarh from "../assets/heritages/chittorgarh.png";
import khajuraho from "../assets/heritages/khajuraho.png";
import gwaliorfort from "../assets/heritages/gwalior-fort.png";
import orchha from "../assets/heritages/orchha.png";
import sanchi from "../assets/heritages/sanchi.png";

export const heritageData = [
  // 1. Mandu
  {
    id: 1,
    title: "Mandu Heritage Tour",
    name: "Mandu",
    duration: "1 Night / 2 Days",
    image: mandu,
    price: 3100,
    location: "Mandu, Madhya Pradesh",
    stayPlan: "1N Mandu",

    // Person-wise pricing (per person)
    pricing: {
      perPerson: [
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
      ],

      group: 3100,
    },

    description: "Historic forts, palaces and beautiful architecture",

    overview:
      "Explore the historic city of Mandu, known for its magnificent Afghan architecture, royal palaces, ancient monuments and scenic landscapes. Discover the stories of its glorious past while enjoying a memorable heritage journey.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Mandu & Heritage Sightseeing",
        activities: [
          "Arrive in Mandu and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit Jahaz Mahal and Hindola Mahal",
          "Explore the Royal Enclave and nearby monuments",
          "Visit Jami Masjid and Hoshang Shah's Tomb",
          "Overnight stay in Mandu",
        ],
      },
      {
        day: 2,
        title: "Mandu Sightseeing & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit Rani Roopmati Pavilion",
          "Explore Baz Bahadur's Palace",
          "Enjoy scenic views of the surrounding valleys",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to monuments and attractions",
      "Personal expenses and shopping",
      "Expenses for optional activities",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "The itinerary can be customized according to your travel preferences.",
        "Sightseeing order may change depending on local conditions and timings.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Comfortable walking shoes are recommended for sightseeing.",
        "Carry valid photo identification during travel.",
      ],
    },
  },

  // 2. Maheshwar
  {
    id: 2,
    title: "Maheshwar Heritage Tour",
    name: "Maheshwar",
    duration: "1 Night / 2 Days",
    image: maheshwar,
    price: 3100,
    location: "Maheshwar, Madhya Pradesh",
    stayPlan: "1N Maheshwar",

    pricing: {
      perPerson: [
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
      ],

      group: 3100,
    },

    description: "Sacred ghats, temples and riverside heritage",

    overview:
      "Experience the spiritual and cultural charm of Maheshwar, situated along the holy Narmada River. Explore the magnificent Ahilya Fort, beautiful ghats, ancient temples and the rich handloom tradition of this historic town.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Maheshwar & Local Exploration",
        activities: [
          "Arrive in Maheshwar and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit Ahilya Fort and Rajwada",
          "Explore Maheshwar Ghats along the Narmada River",
          "Visit nearby temples and historic sites",
          "Enjoy the riverside atmosphere",
          "Overnight stay in Maheshwar",
        ],
      },
      {
        day: 2,
        title: "Temples, Handloom & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit the famous temples of Maheshwar",
          "Explore the local Maheshwari handloom market",
          "Enjoy free time near the Narmada Ghats",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Boat rides and optional activities",
      "Entry fees wherever applicable",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "The itinerary can be customized according to your preferences.",
        "River activities and boat rides are subject to local conditions.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Modest clothing is recommended while visiting temples.",
        "Explore local Maheshwari sarees and handloom products.",
      ],
    },
  },

  // 3. Chittorgarh
  {
    id: 3,
    title: "Chittorgarh Heritage Tour",
    name: "Chittorgarh",
    duration: "1 Night / 2 Days",
    image: chittorgarh,
    price: 2100,
    location: "Chittorgarh, Rajasthan",
    stayPlan: "1N Chittorgarh",

    pricing: {
      perPerson: [
        { people: 4, price: 3000 },
        { people: 5, price: 2700 },
        { people: 6, price: 2500 },
      ],

      group: 2100,
    },

    description: "Majestic fort and stories of Rajput bravery",

    overview:
      "Discover the legendary heritage of Chittorgarh, famous for its magnificent fort, royal palaces, historic towers and stories of Rajput courage. Explore the architectural beauty and cultural legacy of one of Rajasthan's most remarkable destinations.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Chittorgarh & Fort Exploration",
        activities: [
          "Arrive in Chittorgarh and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit the historic Chittorgarh Fort",
          "Explore Vijay Stambh and Kirti Stambh",
          "Visit Rana Kumbha Palace",
          "Explore Padmini Palace and nearby attractions",
          "Overnight stay in Chittorgarh",
        ],
      },
      {
        day: 2,
        title: "Local Sightseeing & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit Meera Temple and Kalika Mata Temple",
          "Explore the fort's historic surroundings",
          "Enjoy local shopping and leisure time",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to forts and monuments",
      "Guide charges unless mentioned",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "Chittorgarh Fort involves considerable walking and exploration.",
        "The sightseeing schedule can be customized according to your preferences.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Comfortable walking shoes are recommended.",
        "Carry drinking water during fort sightseeing.",
      ],
    },
  },

  // 4. Khajuraho
  {
    id: 4,
    title: "Khajuraho Heritage Tour",
    name: "Khajuraho",
    duration: "2 Nights / 3 Days",
    image: khajuraho,
    price: 4500,
    location: "Khajuraho, Madhya Pradesh",
    stayPlan: "2N Khajuraho",

    pricing: {
      perPerson: [
        { people: 4, price: 5300 },
        { people: 5, price: 5000 },
        { people: 6, price: 4700 },
      ],

      group: 4500,
    },

    description: "World-famous temples and intricate stone carvings",

    overview:
      "Explore the UNESCO-listed temple heritage of Khajuraho, renowned for its magnificent architecture, intricate sculptures and remarkable stone carvings. Experience the artistic and cultural history of one of India's most celebrated heritage destinations.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Khajuraho & Local Sightseeing",
        activities: [
          "Arrive in Khajuraho and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit the Western Group of Temples",
          "Explore the magnificent Kandariya Mahadeva Temple",
          "Visit Lakshmana Temple and other nearby temples",
          "Overnight stay in Khajuraho",
        ],
      },
      {
        day: 2,
        title: "Eastern & Southern Group of Temples",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit the Eastern Group of Temples",
          "Explore the Jain temples and their architecture",
          "Visit the Southern Group of Temples",
          "Explore local museums and cultural attractions",
          "Return to the hotel for an overnight stay",
        ],
      },
      {
        day: 3,
        title: "Local Exploration & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Enjoy some leisure time and local shopping",
          "Complete hotel check-out",
          "Transfer for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to monuments and museums",
      "Licensed guide charges unless mentioned",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "Temple sightseeing involves walking around monument complexes.",
        "The itinerary can be customized according to your travel preferences.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Respect monument rules and photography restrictions.",
        "Comfortable footwear is recommended for sightseeing.",
      ],
    },
  },

  // 5. Gwalior Fort
  {
    id: 5,
    title: "Gwalior Heritage Tour",
    name: "Gwalior Fort",
    duration: "1 Night / 2 Days",
    image: gwaliorfort,
    price: 4000,
    location: "Gwalior, Madhya Pradesh",
    stayPlan: "1N Gwalior",

    pricing: {
      perPerson: [
        { people: 4, price: 5000 },
        { people: 5, price: 4500 },
        { people: 6, price: 4300 },
      ],

      group: 4000,
    },

    description: "Grand hilltop fort with magnificent architecture",

    overview:
      "Discover the royal history of Gwalior through its magnificent hilltop fort, historic palaces, temples and cultural landmarks. Experience the architectural beauty of the city and explore its fascinating heritage.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Gwalior & Fort Sightseeing",
        activities: [
          "Arrive in Gwalior and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit the magnificent Gwalior Fort",
          "Explore Man Singh Palace",
          "Visit Sas Bahu Temples",
          "Explore Teli Ka Mandir",
          "Overnight stay in Gwalior",
        ],
      },
      {
        day: 2,
        title: "Royal Heritage & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit Jai Vilas Palace and Museum",
          "Explore the historic Gwalior city area",
          "Visit other local attractions as time permits",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to forts, palaces and museums",
      "Guide charges unless mentioned",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "Some fort attractions require walking and exploring uneven pathways.",
        "Sightseeing order may change according to local timings.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Comfortable footwear is recommended for fort sightseeing.",
        "Museum visits are subject to their operating hours.",
      ],
    },
  },

  // 6. Orchha
  {
    id: 6,
    title: "Orchha Heritage Tour",
    name: "Orchha Fort & Raja Mahal",
    duration: "1 Night / 2 Days",
    image: orchha,
    price: 4000,
    location: "Orchha, Madhya Pradesh",
    stayPlan: "1N Orchha",

    pricing: {
      perPerson: [
        { people: 4, price: 5000 },
        { people: 5, price: 4500 },
        { people: 6, price: 4300 },
      ],

      group: 4000,
    },

    description: "Royal palaces and timeless Bundela architecture",

    overview:
      "Step into the royal history of Orchha, a beautiful heritage town known for its Bundela palaces, temples, cenotaphs and riverside landscapes. Discover the architectural charm of Raja Mahal and the historic Orchha Fort complex.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Orchha & Royal Heritage",
        activities: [
          "Arrive in Orchha and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Explore Orchha Fort Complex",
          "Visit Raja Mahal and Jahangir Mahal",
          "Explore Rai Praveen Mahal",
          "Visit the beautiful Chaturbhuj Temple",
          "Overnight stay in Orchha",
        ],
      },
      {
        day: 2,
        title: "Temples, Cenotaphs & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Visit Ram Raja Temple",
          "Explore the historic Chhatris along the Betwa River",
          "Enjoy the scenic riverside surroundings",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to monuments and palaces",
      "Guide charges unless mentioned",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "The itinerary can be customized according to your travel preferences.",
        "Temple visits are subject to local timings and special occasions.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Modest clothing is recommended while visiting temples.",
        "Comfortable walking shoes are recommended for heritage sightseeing.",
      ],
    },
  },

  // 7. Sanchi
  {
    id: 7,
    title: "Sanchi Buddhist Heritage Tour",
    name: "Buddhist Monuments at Sanchi",
    duration: "1 Night / 2 Days",
    image: sanchi,
    price: 3500,
    location: "Sanchi, Madhya Pradesh",
    stayPlan: "1N Sanchi / Bhopal",
    
    pricing: {
      perPerson: [
        { people: 4, price: 4500 },
        { people: 5, price: 4000 },
        { people: 6, price: 3700 },
      ],

      group: 3500,
    },

    description: "Ancient stupas and remarkable Buddhist heritage",

    overview:
      "Explore the ancient Buddhist heritage of Sanchi, famous for its magnificent stupas, historic gateways and archaeological monuments. Discover the spiritual and architectural legacy of this important heritage destination.",

    itinerary: [
      {
        day: 1,
        title: "Arrival in Sanchi & Buddhist Monuments",
        activities: [
          "Arrive in Sanchi and meet your travel representative",
          "Transfer to the hotel and complete check-in",
          "Visit the Great Stupa at Sanchi",
          "Explore the beautifully carved gateways",
          "Visit the Ashokan Pillar and nearby monuments",
          "Explore the Sanchi Archaeological Museum, subject to timings",
          "Overnight stay in Sanchi or Bhopal",
        ],
      },
      {
        day: 2,
        title: "Local Exploration & Departure",
        activities: [
          "Enjoy breakfast at the hotel",
          "Explore nearby heritage attractions",
          "Enjoy some leisure time",
          "Complete hotel check-out",
          "Depart for your onward journey",
        ],
      },
    ],

    inclusions: [
      "Accommodation on twin-sharing basis",
      "Daily breakfast at the hotel",
      "Private cab for planned transfers",
      "Sightseeing as per itinerary",
      "Driver allowance and parking charges",
    ],

    exclusions: [
      "Airfare or train tickets",
      "Lunch and dinner unless mentioned",
      "Entry fees to monuments and museums",
      "Guide charges unless mentioned",
      "Personal expenses and shopping",
      "GST and other applicable taxes",
    ],

    additionalInfo: {
      travelInformation: [
        "Sanchi sightseeing involves walking around the monument complex.",
        "Museum visits are subject to official opening hours.",
      ],

      bookingPolicy: [
        "Booking confirmation is subject to availability.",
        "Advance payment and balance payment schedule will be shared at the time of booking.",
        "Cancellation charges will be communicated before booking confirmation.",
      ],

      otherInformation: [
        "Maintain silence and respect the heritage site.",
        "Follow monument rules regarding photography and visitor access.",
      ],
    },
  },
];
