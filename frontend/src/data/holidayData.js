import simcha from "../assets/holidays/simcha.jpeg";
import tincha from "../assets/holidays/tinchafall.jpeg";
import patalpani from "../assets/holidays/patalpani.jpeg";
import choral from "../assets/holidays/choralDam.jpeg";
import flyingrabbit from "../assets/holidays/flyingrabbit.jpeg";
import mohadi from "../assets/holidays/mohadifall.jpeg";
import hanuwantiya from "../assets/holidays/hanuwantiya.jpeg";
import aquaimagica from "../assets/holidays/aquaimagica.jpeg";
import yashwantsagar from "../assets/holidays/yashwantsagar.jpeg";
import safaripark from "../assets/holidays/safari.jpg";
import sailani from "../assets/holidays/sailani.jpeg";

export const holidayData = [
  // 1. SIMCHA ISLAND
  {
    id: 1,
    slug: "simcha-island",
    name: "Simcha Island",
    title: "Simcha Island Adventure",
    location: "Indore, Madhya Pradesh",
    category: "Adventure Parks",
    description:
      "Enjoy an exciting day with adventure activities, entertainment and fun experiences.",
    image: simcha,
    price: "Explore pricing",
    duration: "Full Day",
    stayPlan: "Full Day Adventure Experience",
    tag: "Adventure",
    pricing: {
      perPerson: [
        { people: 1, price: 10000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Simcha Island is an adventure and entertainment destination near Indore. It offers an opportunity to enjoy an activity-filled outing with friends and family. Visitors can explore available adventure experiences and entertainment facilities for a fun-filled day.",

    itinerary: [
      {
        day: 1,
        title: "Simcha Island Adventure Experience",
        activities: [
          "Arrive at Simcha Island and complete entry formalities",
          "Explore the available adventure and entertainment activities",
          "Enjoy the activities according to your interests",
          "Take breaks and enjoy refreshments",
          "Spend leisure time exploring the property",
        ],
      },
      {
        day: 2,
        title: "Leisure and Return",
        activities: [
          "Spend some leisure time at the property, enjoy the surroundings and return after completing your activities.",
        ]
        },
    ],

    inclusions: [
      "Destination visit planning",
      "Assistance with travel information",
      "Adventure activities only if included in the selected ticket",
    ],

    exclusions: [
      "Transportation to and from the destination",
      "Entry tickets unless included in the booking",
      "Individual activity charges unless specified",
      "Food and beverages",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Check current operating hours before visiting.",
        "Activity availability may vary depending on the day.",
        "Some activities may have separate ticket charges.",
        "Follow all safety instructions provided by the activity operators.",
      ],

      bookingPolicy: [
        "Entry and activity tickets are subject to availability.",
        "Confirm ticket inclusions before making payment.",
        "Any additional activities will be charged separately.",
      ],

      otherInformation: [
        "Suitable for friends, families and group outings.",
        "Carry comfortable clothing and footwear.",
        "Check age, height and weight restrictions for adventure activities.",
      ],
    },
  },

  // 2. TINCHA FALLS
  {
    id: 2,
    slug: "tincha-falls",
    name: "Tincha Falls",
    title: "Tincha Falls Nature Escape",
    location: "Near Indore, Madhya Pradesh",
    category: "Waterfalls",
    description:
      "Experience beautiful natural surroundings and a refreshing waterfall escape.",
    image: tincha,
    price: "Explore pricing",
    duration: "Day Trip",
    stayPlan: "One Day Nature Outing",
    tag: "Nature Escape",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Tincha Falls is a popular natural attraction near Indore, known for its seasonal waterfall and scenic surroundings. The destination is especially attractive during and after the monsoon when the waterfall is flowing. It is a great option for a short nature outing and photography.",

    itinerary: [
      {
        day: 1,
        title: "Tincha Falls Sightseeing",
        activities: [
          "Start your journey towards Tincha Falls",
          "Reach the destination and explore the surrounding landscape",
          "Enjoy the seasonal waterfall views",
          "Spend time capturing photographs and enjoying nature",
          "Explore accessible viewpoints while following safety guidelines",
          "Return after completing your visit",
        ],
      },
      {
        day: 2,
        title: "Nature Exploration and Return",
        activities: [
          "Spend time enjoying the waterfall viewpoint, photography and nearby natural surroundings. Return after your visit.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "One-day outing itinerary",
    ],

    exclusions: [
      "Transportation unless included in the booking",
      "Food and refreshments",
      "Parking charges if applicable",
      "Personal expenses",
      "Any additional activities",
    ],

    additionalInfo: {
      travelInformation: [
        "The waterfall is seasonal and is generally most impressive during monsoon.",
        "Check local weather and road conditions before travelling.",
        "Wear comfortable footwear suitable for uneven surfaces.",
        "Avoid entering dangerous water areas.",
      ],

      bookingPolicy: [
        "Travel arrangements are subject to confirmation.",
        "The sightseeing schedule may change depending on weather conditions.",
        "Any additional services will be charged separately.",
      ],

      otherInformation: [
        "Ideal for a short nature outing.",
        "Carry drinking water and basic essentials.",
        "Follow local instructions and avoid restricted areas.",
      ],
    },
  },

  // 3. PATALPANI WATERFALL
  {
    id: 3,
    slug: "patalpani-waterfall",
    name: "Patalpani Waterfall",
    title: "Patalpani Waterfall Getaway",
    location: "Mhow, Madhya Pradesh",
    category: "Waterfalls",
    description:
      "Enjoy a scenic nature outing surrounded by greenery and beautiful landscapes.",
    image: patalpani,
    price: "Explore pricing",
    duration: "Day Trip",
    stayPlan: "One Day Waterfall Trip",
    tag: "Popular",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Patalpani Waterfall is a well-known natural attraction in the Mhow region near Indore. Surrounded by greenery and rocky landscapes, it attracts visitors looking for a refreshing nature escape. The waterfall is particularly scenic during the monsoon season.",

    itinerary: [
      {
        day: 1,
        title: "Patalpani Waterfall Exploration",
        activities: [
          "Depart for Patalpani Waterfall",
          "Reach the destination and explore the surrounding area",
          "Enjoy the natural views and waterfall scenery",
          "Spend leisure time at permitted viewpoints",
          "Capture photographs of the beautiful landscape",
        ],
      },
      {
        day: 2,
        title: "Sightseeing and Return",
        activities: [
          "Enjoy the natural views and photography opportunities. Complete your visit and return to your starting point.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "One-day trip planning",
    ],

    exclusions: [
      "Transportation unless included in the booking",
      "Food and refreshments",
      "Parking charges if applicable",
      "Personal expenses",
      "Entry charges if applicable",
    ],

    additionalInfo: {
      travelInformation: [
        "Monsoon is generally the most scenic season.",
        "Check local weather and safety conditions before travelling.",
        "Avoid approaching the waterfall edge.",
        "Do not enter restricted or unsafe water areas.",
      ],

      bookingPolicy: [
        "Travel arrangements are subject to confirmation.",
        "Sightseeing may be adjusted according to weather and local access.",
        "Additional services will be charged separately.",
      ],

      otherInformation: [
        "Suitable for nature lovers and photography enthusiasts.",
        "Wear comfortable footwear.",
        "Follow local safety instructions at all times.",
      ],
    },
  },

  // 4. CHORAL DAM
  {
    id: 4,
    slug: "choral-dam",
    name: "Choral Dam",
    title: "Choral Dam Nature Retreat",
    location: "Near Mhow, Madhya Pradesh",
    category: "Dams & Lakes",
    description:
      "Spend some peaceful time enjoying reservoir views and natural surroundings.",
    image: choral,
    price: "Explore pricing",
    duration: "Day Trip",
    stayPlan: "One Day Lakeside Getaway",
    tag: "Peaceful Escape",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Choral Dam is a scenic reservoir destination near the Mhow region. Surrounded by natural landscapes, it is a peaceful option for visitors looking to take a break from city life. The area is suitable for enjoying scenic views and spending leisure time in nature, subject to local access conditions.",

    itinerary: [
      {
        day: 1,
        title: "Choral Dam Sightseeing",
        activities: [
          "Start your journey towards Choral Dam",
          "Reach the reservoir area and explore accessible surroundings",
          "Enjoy the scenic water and landscape views",
          "Spend leisure time with friends and family",
          "Capture photographs of the natural surroundings",
        ],
      },
      {
        day: 2,
        title: "Relaxation and Return",
        activities: [
          "Spend some time enjoying the surroundings and taking photographs. Return after your sightseeing visit.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "Day outing itinerary",
    ],

    exclusions: [
      "Transportation unless included in the booking",
      "Food and refreshments",
      "Boating or other activities unless specifically included",
      "Personal expenses",
      "Parking or local charges if applicable",
    ],

    additionalInfo: {
      travelInformation: [
        "Check local access and weather conditions before visiting.",
        "Water levels may change depending on the season.",
        "Avoid entering the reservoir or restricted areas.",
        "Follow local safety instructions.",
      ],

      bookingPolicy: [
        "Travel arrangements are subject to confirmation.",
        "Activities depend on availability and local permissions.",
        "Any additional services will be charged separately.",
      ],

      otherInformation: [
        "Suitable for a peaceful day outing.",
        "Carry drinking water and basic essentials.",
        "Keep the destination clean and avoid littering.",
      ],
    },
  },

  // 5. HANUWANTIYA ISLAND
  {
    id: 5,
    slug: "hanumantiya-island",
    name: "Hanuwantiya Island",
    title: "Hanuwantiya Island Water Adventure",
    location: "Khandwa, Madhya Pradesh",
    category: "Water Activities",
    description:
      "Discover a lakeside getaway with water-based recreation and holiday experiences.",
    image: hanuwantiya,
    price: "Explore pricing",
    duration: "Weekend Trip",
    stayPlan: "Weekend Water Adventure Getaway",
    tag: "Weekend Getaway",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Hanuwantiya Island is a popular tourism destination located near the backwaters of the Indira Sagar Dam in Madhya Pradesh. Known for its waterfront setting and recreational experiences, it offers visitors an opportunity to enjoy a relaxing getaway. Water-based activities may be available depending on the season and operations.",

    itinerary: [
      {
        day: 1,
        title: "Arrival and Lakeside Exploration",
        activities: [
          "Arrive at Hanuwantiya Island",
          "Explore the lakeside surroundings",
          "Enjoy the scenic reservoir views",
          "Check available water-based recreational activities",
          "Spend leisure time at the destination",
          "Overnight stay if separately booked",
        ],
      },
      {
        day: 2,
        title: "Water Activities and Departure",
        activities: [
          "Enjoy the morning views of the reservoir",
          "Explore available activities subject to operations",
          "Spend some free time around the destination",
          "Complete check-out if accommodation was booked",
          "Begin your return journey",
        ],
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "Weekend itinerary planning",
    ],

    exclusions: [
      "Transportation unless included in the booking",
      "Accommodation unless specifically included",
      "Water sports and activity tickets",
      "Meals and refreshments",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Activity availability depends on season and weather conditions.",
        "Check the operating status of water activities before travelling.",
        "Follow safety instructions for all water-based experiences.",
        "Advance booking may be required for selected activities.",
      ],

      bookingPolicy: [
        "Accommodation and activities require separate confirmation unless included.",
        "Activity charges depend on the selected experience.",
        "Travel arrangements are subject to availability.",
      ],

      otherInformation: [
        "Suitable for weekend trips and group outings.",
        "Carry comfortable clothes and basic travel essentials.",
        "Follow all boating and water safety guidelines.",
      ],
    },
  },

  // 6. FLYING RABBIT
  {
    id: 6,
    slug: "flying-rabbit",
    name: "Flying Rabbit",
    title: "Flying Rabbit Adventure Experience",
    location: "Indore, Madhya Pradesh",
    category: "Adventure Parks",
    description:
      "Enjoy indoor adventure and activity-based entertainment with friends and family.",
    image: flyingrabbit,
    price: "Explore pricing",
    duration: "Half Day",
    stayPlan: "Half Day Indoor Adventure",
    tag: "Family Fun",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Flying Rabbit is an indoor entertainment and adventure destination in Indore. It offers activity-based experiences for visitors looking for an exciting outing with friends and family. Visitors can explore the activities available at the venue and choose experiences according to their interests.",

    itinerary: [
      {
        day: 1,
        title: "Indoor Adventure and Entertainment",
        activities: [
          "Arrive at Flying Rabbit",
          "Complete entry and activity registration",
          "Explore the available indoor adventure activities",
          "Enjoy the selected recreational experiences",
          "Take breaks between activities",
          "Complete your visit and return",
        ],
      },
      {
        day: 2,
        title: "Leisure and Departure",
        activities:[
          "Enjoy the remaining activities and refreshments, if available, before completing your visit.",
        ]
      },
    ],

    inclusions: [
      "Destination visit planning",
      "Travel information assistance",
      "Activities only if included in the selected ticket",
    ],

    exclusions: [
      "Transportation",
      "Entry tickets unless included",
      "Additional activity charges",
      "Food and beverages",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Check venue timings before visiting.",
        "Activity availability may vary.",
        "Some experiences may require separate tickets.",
        "Follow age and safety restrictions.",
      ],

      bookingPolicy: [
        "Ticket confirmation is subject to availability.",
        "Check ticket inclusions before payment.",
        "Additional activities may have separate charges.",
      ],

      otherInformation: [
        "Suitable for friends and family outings.",
        "Wear comfortable clothing.",
        "Follow staff instructions during activities.",
      ],
    },
  },

  // 7. MOHADI FALLS
  {
    id: 7,
    slug: "mohaldi-falls",
    name: "Mohadi Falls",
    title: "Mohadi Falls Nature Getaway",
    location: "Near Indore, Madhya Pradesh",
    category: "Waterfalls",
    description:
      "Green valley, waterfall and short hiking experience near Berchha.",
    image: mohadi,
    price: "Explore pricing",
    duration: "Half Day",
    stayPlan: "Half Day Nature Outing",
    tag: "Nature Escape",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Mohadi Falls is a nature destination in the Indore region, known for its waterfall and green surroundings during the rainy season. It can be a refreshing outing for visitors who enjoy scenic landscapes and outdoor exploration. Conditions and access can vary with the season.",

    itinerary: [
      {
        day: 1,
        title: "Mohadi Falls Sightseeing",
        activities: [
          "Start your journey towards Mohadi Falls",
          "Reach the destination and explore accessible surroundings",
          "Enjoy the seasonal waterfall and green landscape",
          "Spend time enjoying the natural scenery",
          "Capture photographs from safe viewpoints",
          "Return after sightseeing",
        ],
      },
      {
        day: 2,
        title: "Sightseeing and Return",
        activities:[
          "Spend time enjoying the waterfall viewpoint and photography opportunities before returning.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "Half-day outing itinerary",
    ],

    exclusions: [
      "Transportation unless included",
      "Food and refreshments",
      "Parking or local charges if applicable",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Check the waterfall conditions before planning your visit.",
        "Monsoon weather may affect road and walking conditions.",
        "Wear appropriate footwear.",
        "Avoid slippery rocks and unsafe water areas.",
      ],

      bookingPolicy: [
        "Travel arrangements are subject to confirmation.",
        "The itinerary may change due to weather conditions.",
        "Additional services will be charged separately.",
      ],

      otherInformation: [
        "Ideal for nature lovers and short outings.",
        "Carry drinking water.",
        "Respect local surroundings and avoid littering.",
      ],
    },
  },

  // 8. AQUA IMAGICAA
  {
    id: 8,
    slug: "aqua-imagicaa-water-park",
    name: "Aqua Imagicaa Water Park",
    title: "Aqua Imagicaa Water Park Experience",
    location: "Indore, Madhya Pradesh",
    category: "Adventure Parks",
    description:
      "Water slides, pools and family water activities near Indore.",
    image: aquaimagica,
    price: "Explore pricing",
    duration: "Full Day",
    stayPlan: "Full Day Water Park Experience",
    tag: "Water Fun",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Aqua Imagicaa is listed here as a water park experience for visitors interested in pools, water slides and recreational activities. Please verify the exact venue name, location and current operating status before publishing this listing, as these details need confirmation.",

    itinerary: [
      {
        day: 1,
        title: "Water Park Activities",
        activities: [
          "Arrive at the water park",
          "Complete entry and ticket formalities",
          "Explore the available pools and water attractions",
          "Enjoy suitable water slides and recreational activities",
          "Take breaks and enjoy refreshments",
          "Complete your visit and return",
        ],
      },
      {
        day: 2,
        title: "Leisure and Departure",
        activities:[
          "Take breaks for refreshments, enjoy the remaining activities and leave after completing your visit.",
        ]
      },
    ],

    inclusions: [
      "Destination visit planning",
      "Travel information assistance",
      "Water park access only if included in the selected ticket",
    ],

    exclusions: [
      "Transportation",
      "Entry tickets unless included",
      "Food and beverages",
      "Locker or rental charges if applicable",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Verify the venue location and operating status before visiting.",
        "Check current ticket prices and opening hours.",
        "Follow all pool and water slide safety instructions.",
        "Carry suitable swimwear and a change of clothes.",
      ],

      bookingPolicy: [
        "Tickets are subject to availability.",
        "Check age and height restrictions before booking.",
        "Additional activities and facilities may have separate charges.",
      ],

      otherInformation: [
        "Suitable for families and groups.",
        "Follow the venue's dress code and safety guidelines.",
        "Keep personal belongings secure.",
      ],
    },
  },

  // 9. SAFARI ADVENTURE PARK
  {
    id: 9,
    slug: "safari-adventure-park",
    name: "Safari Adventure Park",
    title: "Safari Adventure Park Experience",
    location: "Indore Region, Madhya Pradesh",
    category: "Adventure Parks",
    description:
      "Outdoor adventure, rope activities and group outings near Indore-Dewas.",
    image: safaripark,
    price: "Explore pricing",
    duration: "Full Day",
    stayPlan: "Full Day Outdoor Adventure",
    tag: "Adventure",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Safari Adventure Park is included as an outdoor adventure outing option for visitors interested in group activities and recreational experiences. Visitors should check the exact venue location, available activities and operating status before planning their trip.",

    itinerary: [
      {
        day: 1,
        title: "Outdoor Adventure Activities",
        activities: [
          "Arrive at the adventure park",
          "Complete entry and registration formalities",
          "Explore the available outdoor activities",
          "Participate in selected adventure experiences",
          "Enjoy leisure time with friends and family",
          "Complete your visit and return",
        ],
      },
      {
        day: 2,
        title: "Leisure and Return",
        activities: [
          "Enjoy some leisure time, refreshments if available, and return after your planned activities.",
        ]
      },
    ],

    inclusions: [
      "Destination visit planning",
      "Travel information assistance",
      "Activities only if included in the selected ticket",
    ],

    exclusions: [
      "Transportation",
      "Entry tickets unless included",
      "Individual activity charges",
      "Meals and refreshments",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Verify the exact park location before travelling.",
        "Check opening hours and activity availability.",
        "Some activities may have age or fitness restrictions.",
        "Follow all safety instructions.",
      ],

      bookingPolicy: [
        "Entry and activities are subject to availability.",
        "Confirm the ticket inclusions before booking.",
        "Additional activities may be charged separately.",
      ],

      otherInformation: [
        "Suitable for group outings and adventure enthusiasts.",
        "Wear comfortable clothing and footwear.",
        "Follow the instructions of trained activity staff.",
      ],
    },
  },

  // 10. YASHWANT SAGAR DAM
  {
    id: 10,
    slug: "yashwant-sagar-dam",
    name: "Yashwant Sagar Dam",
    title: "Yashwant Sagar Nature Escape",
    location: "Near Indore, Madhya Pradesh",
    category: "Dams & Lakes",
    description:
      "Scenic reservoir and wetland bird habitat near Indore.",
    image: yashwantsagar,
    price: "Explore pricing",
    duration: "Day Trip",
    stayPlan: "One Day Nature and Birdwatching Trip",
    tag: "Peaceful Escape",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Yashwant Sagar is a reservoir near Indore and is known for its wetland surroundings and bird habitat. It offers an opportunity to enjoy peaceful landscapes and observe nature. Visitors interested in birdwatching and photography can consider a visit while respecting local access rules and wildlife habitats.",

    itinerary: [
      {
        day: 1,
        title: "Yashwant Sagar Nature Exploration",
        activities: [
          "Depart for Yashwant Sagar",
          "Reach an accessible viewpoint around the reservoir",
          "Enjoy the scenic water and landscape views",
          "Observe birds and natural surroundings from permitted areas",
          "Spend time capturing nature photographs",
          "Return after completing the outing",
        ],
      },
      {
        day: 2,
        title: "Photography and Return",
        activities:[
          "Spend time photographing the scenery and observing birds from permitted areas before returning.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "Day outing itinerary",
    ],

    exclusions: [
      "Transportation unless included",
      "Food and refreshments",
      "Guide charges if applicable",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Check local access permissions before visiting.",
        "Bird activity and sightings may vary by season.",
        "Carry binoculars if interested in birdwatching.",
        "Avoid disturbing birds and their natural habitat.",
      ],

      bookingPolicy: [
        "Travel arrangements are subject to confirmation.",
        "Access to restricted areas is not included.",
        "Additional services will be charged separately.",
      ],

      otherInformation: [
        "Ideal for nature lovers and photography enthusiasts.",
        "Maintain silence around bird habitats.",
        "Do not litter or disturb wildlife.",
      ],
    },
  },

  // 11. SAILANI ISLAND
  {
    id: 11,
    slug: "sailani-island",
    name: "Sailani Island",
    title: "Sailani Island Waterfront Getaway",
    location: "Near Omkareshwar, Madhya Pradesh",
    category: "Water Activities",
    description:
      "Enjoy a lakeside getaway on the Indira Sagar Dam backwaters with resort and water-based experiences.",
    image: sailani,
    price: "Explore pricing",
    duration: "Weekend Trip",
    stayPlan: "Weekend Lakeside Getaway",
    tag: "Weekend Getaway",
    pricing: {
      perPerson: [
        { people: 1, price: 7000 },
        { people: 2, price: 6000 },
        { people: 3, price: 5000 },
        { people: 4, price: 4000 },
        { people: 5, price: 3500 },
        { people: 6, price: 3300 },
        { people: 7, price: 3000 },
      ],

      group: 2800,
    },

    overview:
      "Sailani Island is a waterfront getaway destination located near the backwaters of the Indira Sagar Dam in Madhya Pradesh. Visitors can enjoy the natural surroundings and explore available recreational experiences. Activities such as boating and other water-based experiences should be confirmed with the local operator before planning the visit.",

    itinerary: [
      {
        day: 1,
        title: "Arrival and Island Exploration",
        activities: [
          "Travel towards Sailani Island",
          "Arrive at the destination and explore the surroundings",
          "Enjoy the scenic views of the Indira Sagar backwaters",
          "Check the availability of boating and recreational activities",
          "Enjoy leisure time at the destination",
          "Overnight stay if separately booked",
        ],
      },
      {
        day: 2,
        title: "Waterfront Activities and Departure",
        activities: [
          "Enjoy the morning waterfront views",
          "Explore available water-based activities subject to operations",
          "Spend free time enjoying the natural surroundings",
          "Complete check-out if accommodation was booked",
          "Begin your return journey",
        ],
      },
      {
        day: 3,
        title: "Departure",
        activities:[
          "Complete your checkout if applicable and begin your return journey.",
        ]
      },
    ],

    inclusions: [
      "Destination sightseeing",
      "Travel planning assistance",
      "Weekend trip itinerary planning",
    ],

    exclusions: [
      "Transportation unless included",
      "Resort accommodation unless specifically included",
      "Boating and water activity charges",
      "Meals and refreshments",
      "Personal expenses",
    ],

    additionalInfo: {
      travelInformation: [
        "Check resort availability and operating status before travelling.",
        "Water activities depend on weather and local operations.",
        "Confirm boating schedules and charges in advance.",
        "Follow all water safety instructions.",
      ],

      bookingPolicy: [
        "Accommodation requires separate confirmation unless included.",
        "Activity bookings are subject to availability.",
        "Additional services will be charged separately.",
      ],

      otherInformation: [
        "Suitable for weekend getaways and group trips.",
        "Carry comfortable clothing and basic travel essentials.",
        "Follow local instructions and maintain cleanliness.",
      ],
    },
  },
];

