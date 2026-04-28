export interface Offering {
  name: string;
  description: string;
  image: string;
}

export interface Attraction {
  name: string;
  description: string;
  image: string;
}

export type ActivityIconKey = "utensils" | "room-service" | "mountain" | "map";

export interface Activity {
  title: string;
  description: string;
  icon: ActivityIconKey;
}

export type RoomAmenityKey = "wifi" | "housekeeping" | "ac" | "tv";

export interface Room {
  name: string;
  description: string;
  image: string;
  price: number;
  amenities: RoomAmenityKey[];
  badge?: string;
}

export interface Resort {
  id: number;
  slug: string;
  name: string;
  location: string;
  description: string;
  longDescription: string;
  rating: number;
  reviews: number;
  price: number;
  images: string[];
  offerings: Offering[];
  nearbyAttractions: Attraction[];
  activities: Activity[];
  rooms: Room[];
  mapQuery?: string;
  thingsToKnow: {
    accommodationPolicy: string[];
    houseRules: {
      checkIn: string;
      checkout: string;
    };
    contactInformation: {
      contactName: string;
      phoneNo: string;
      email: string;
    };
  };
}

export const resorts: Resort[] = [
  {
    id: 1,
    slug: "kallar-kahar",
    name: "TDCP Resort Kallar Kahar",
    location: "Kallar Kahar, Chakwal, Punjab, Pakistan",
    description:
      "The City Tour of Rawalpindi and Islamabad offers a comprehensive experience of Pakistan's twin cities.",
    longDescription:
      "TDCP Resort Kallar Kahar is nestled on the banks of the enchanting Kallar Kahar Lake, surrounded by the scenic Salt Range mountains. The resort offers a perfect blend of natural beauty and modern amenities, making it an ideal retreat for families and nature lovers. Guests can enjoy boating on the tranquil lake, exploring the historic Katas Raj temples nearby, and experiencing the rich cultural heritage of the Salt Range region. The resort provides well-furnished rooms with breathtaking lake views and world-class hospitality.",
    rating: 4.96,
    reviews: 6,
    price: 3000,
    images: [
      "https://picsum.photos/seed/kallar1/1200/800",
      "https://picsum.photos/seed/kallar2/800/600",
      "https://picsum.photos/seed/kallar3/800/600",
      "https://picsum.photos/seed/kallar4/800/600",
      "https://picsum.photos/seed/kallar5/800/600",
      "https://picsum.photos/seed/kallar6/800/600",
    ],
    offerings: [
      {
        name: "Barbecue & Picnic",
        description: "Take advantage of barbecue Facilities at nominal charges",
        image: "https://picsum.photos/seed/bbq1/600/500",
      },
      {
        name: "Boating",
        description:
          "Enjoy a peaceful boat ride on the scenic Kallar Kahar Lake",
        image: "https://picsum.photos/seed/boat1/600/500",
      },
      {
        name: "Scenic View",
        description:
          "Experience breathtaking views of the Salt Range mountains",
        image: "https://picsum.photos/seed/scenic1/600/500",
      },
      {
        name: "Heritage Tour",
        description: "Explore the historic Katas Raj temples and Salt Range",
        image: "https://picsum.photos/seed/heritage1/600/500",
      },
    ],
    nearbyAttractions: [
      {
        name: "Katas Raj Temples",
        description:
          "Ancient Hindu temple complex with a sacred pond, dating back thousands of years",
        image: "https://picsum.photos/seed/katas1/600/500",
      },
      {
        name: "Kallar Kahar Lake",
        description:
          "Serene saline lake surrounded by lush trees and the Salt Range mountains",
        image: "https://picsum.photos/seed/lake1/600/500",
      },
      {
        name: "Sakesar Peak",
        description:
          "Highest peak in the Salt Range offering panoramic views of the surroundings",
        image: "https://picsum.photos/seed/peak1/600/500",
      },
      {
        name: "Choa Saidan Shah",
        description:
          "Picturesque town with natural springs and scenic landscapes",
        image: "https://picsum.photos/seed/choa1/600/500",
      },
      {
        name: "Uchhali Lake",
        description:
          "Flamingo habitat and scenic wetland reserve in the Salt Range",
        image: "https://picsum.photos/seed/uchhali1/600/500",
      },
      {
        name: "Rawalpindi City",
        description:
          "Historic twin city to Islamabad with vibrant bazaars and heritage sites",
        image: "https://picsum.photos/seed/rwp1/600/500",
      },
      {
        name: "Katas Raj Temples",
        description:
          "Ancient Hindu temple complex with a sacred pond, dating back thousands of years",
        image: "https://picsum.photos/seed/katas1/600/500",
      },
      {
        name: "Kallar Kahar Lake",
        description:
          "Serene saline lake surrounded by lush trees and the Salt Range mountains",
        image: "https://picsum.photos/seed/lake1/600/500",
      },
      {
        name: "Sakesar Peak",
        description:
          "Highest peak in the Salt Range offering panoramic views of the surroundings",
        image: "https://picsum.photos/seed/peak1/600/500",
      },
      {
        name: "Choa Saidan Shah",
        description:
          "Picturesque town with natural springs and scenic landscapes",
        image: "https://picsum.photos/seed/choa1/600/500",
      },
      {
        name: "Uchhali Lake",
        description:
          "Flamingo habitat and scenic wetland reserve in the Salt Range",
        image: "https://picsum.photos/seed/uchhali1/600/500",
      },
      {
        name: "Rawalpindi City",
        description:
          "Historic twin city to Islamabad with vibrant bazaars and heritage sites",
        image: "https://picsum.photos/seed/rwp1/600/500",
      },
    ],
    activities: [
      {
        title: "Food & Dining",
        description:
          "Enjoy local and continental dining options with a relaxed atmosphere.",
        icon: "utensils",
      },
      {
        title: "Room Services",
        description:
          "In-room dining and assistance available for a comfortable stay.",
        icon: "room-service",
      },
      {
        title: "Nature Walks",
        description:
          "Explore nearby scenic trails and viewpoints around the Salt Range.",
        icon: "mountain",
      },
      {
        title: "Guided Tours",
        description:
          "Plan short trips to nearby landmarks and heritage sites with ease.",
        icon: "map",
      },
    ],
    rooms: [
      {
        name: "Standard Double Bed",
        description:
          "A comfortable double bed room offering a relaxing stay with essential amenities for a perfect getaway.",
        image: "https://picsum.photos/seed/room-kallar-1/900/650",
        price: 3000,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Standard Double Bed",
        description:
          "Room Service at TDCP resorts refers to the in-room dining facility that allows guests to order food and beverages.",
        image: "https://picsum.photos/seed/room-kallar-2/900/650",
        price: 3000,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Deluxe Lake View",
        description:
          "A brighter room with a scenic lake view and upgraded comfort for longer stays.",
        image: "https://picsum.photos/seed/room-kallar-3/900/650",
        price: 4500,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Family Suite",
        description:
          "Spacious option for families with extra seating and comfortable bedding setup.",
        image: "https://picsum.photos/seed/room-kallar-4/900/650",
        price: 6000,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
    ],
    thingsToKnow: {
      accommodationPolicy: [
        "Check-in / Check-out: Standard check-in is around 2:00 PM, and check-out is by 12:00 PM.",
        "Reservation: Advance booking is essential due to limited rooms. This is crucial for a remote location.",
        "Payment: Cash payment (Pakistani Rupees) is often the preferred or only method of payment. Confirm in advance.",
        "Identification: All guests must provide an original Computerized National Identity Card (CNIC) or passport at check-in.",
        "Visitors: Outside visitors may not be allowed in the guest rooms to ensure security and privacy for staying guests.",
        "Pets: Pets are generally not allowed.",
      ],
      houseRules: {
        checkIn: "02:00 PM",
        checkout: "12:00 PM",
      },
      contactInformation: {
        contactName: "Mr. Naeem Akbar",
        phoneNo: "+92 348 2270065",
        email: "info@tdcp.gop.pk",
      },
    },
  },
  {
    id: 2,
    slug: "daud-khel",
    name: "TDCP Daud Khel Resort",
    location: "Daud Khel, Mianwali, Punjab, Pakistan",
    description:
      "The City Tour of Rawalpindi and Islamabad offers a comprehensive experience of Pakistan's twin cities.",
    longDescription:
      "TDCP Daud Khel Resort is a serene getaway located along the banks of the mighty Indus River. Surrounded by lush green fields and the rugged terrain of Mianwali, this resort offers a unique experience of rural Punjab's natural beauty. Guests can enjoy river-side activities, local cuisine, and the peaceful ambiance of the countryside. The resort features comfortable accommodation with scenic views of the Indus River and its surrounding landscapes.",
    rating: 4.85,
    reviews: 12,
    price: 2500,
    images: [
      "https://picsum.photos/seed/daud1/1200/800",
      "https://picsum.photos/seed/daud2/800/600",
      "https://picsum.photos/seed/daud3/800/600",
      "https://picsum.photos/seed/daud4/800/600",
      "https://picsum.photos/seed/daud5/800/600",
      "https://picsum.photos/seed/daud6/800/600",
    ],
    offerings: [
      {
        name: "Barbecue & Picnic",
        description: "Take advantage of barbecue Facilities at nominal charges",
        image: "https://picsum.photos/seed/bbq2/600/500",
      },
      {
        name: "River Activities",
        description: "Enjoy fishing and riverside walks along the Indus River",
        image: "https://picsum.photos/seed/river1/600/500",
      },
      {
        name: "Scenic View",
        description: "Witness stunning sunsets over the Indus River valley",
        image: "https://picsum.photos/seed/scenic2/600/500",
      },
      {
        name: "Local Cuisine",
        description: "Savour authentic Punjabi dishes prepared by local chefs",
        image: "https://picsum.photos/seed/food1/600/500",
      },
    ],
    nearbyAttractions: [
      {
        name: "Mianwali City",
        description:
          "Historic city on the Indus with rich cultural heritage and local crafts",
        image: "https://picsum.photos/seed/mianwali1/600/500",
      },
      {
        name: "Indus River Bank",
        description:
          "Walk along the mighty Indus River and enjoy its serene natural beauty",
        image: "https://picsum.photos/seed/indus1/600/500",
      },
      {
        name: "Chashma Barrage",
        description:
          "Impressive barrage with scenic waterways and local fishing activities",
        image: "https://picsum.photos/seed/chashma1/600/500",
      },
      {
        name: "Sanghar Fort",
        description:
          "Ancient fort ruins offering a glimpse into the region's storied past",
        image: "https://picsum.photos/seed/sanghar1/600/500",
      },
      {
        name: "Thal Desert",
        description:
          "A vast sandy desert between the Indus and Jhelum rivers with unique flora",
        image: "https://picsum.photos/seed/thal1/600/500",
      },
      {
        name: "Pirsabak Area",
        description:
          "Scenic rural countryside with traditional Punjabi village life",
        image: "https://picsum.photos/seed/pirsabak1/600/500",
      },
    ],
    activities: [
      {
        title: "Food & Dining",
        description:
          "Savour regional flavours and comfort food during your stay.",
        icon: "utensils",
      },
      {
        title: "Room Services",
        description:
          "Request in-room services for added convenience any time.",
        icon: "room-service",
      },
      {
        title: "River-side Walks",
        description:
          "Take peaceful walks along the Indus River banks at sunset.",
        icon: "mountain",
      },
      {
        title: "Local Exploration",
        description:
          "Discover nearby towns and attractions with simple guided options.",
        icon: "map",
      },
    ],
    rooms: [
      {
        name: "Standard Double Bed",
        description:
          "A comfortable double bed room offering a relaxing stay with essential amenities for a perfect getaway.",
        image: "https://picsum.photos/seed/room-daud-1/900/650",
        price: 2500,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Standard Twin Bed",
        description:
          "A neat twin bed room ideal for friends traveling together, with all essentials included.",
        image: "https://picsum.photos/seed/room-daud-2/900/650",
        price: 2500,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Deluxe River View",
        description:
          "Enjoy a calm river-side ambiance with a room that opens into scenic views.",
        image: "https://picsum.photos/seed/room-daud-3/900/650",
        price: 3800,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Family Suite",
        description:
          "Extra space for families with a comfortable layout and convenient in-room amenities.",
        image: "https://picsum.photos/seed/room-daud-4/900/650",
        price: 5200,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
    ],
    thingsToKnow: {
      accommodationPolicy: [
        "Check-in / Check-out: Standard check-in is around 2:00 PM, and check-out is by 12:00 PM.",
        "Reservation: Advance booking is essential due to limited rooms.",
        "Payment: Cash payment (Pakistani Rupees) is often the preferred or only method of payment. Confirm in advance.",
        "Identification: All guests must provide an original CNIC or passport at check-in.",
        "Visitors: Outside visitors may not be allowed in the guest rooms to ensure security and privacy.",
        "Pets: Pets are generally not allowed.",
      ],
      houseRules: {
        checkIn: "02:00 PM",
        checkout: "12:00 PM",
      },
      contactInformation: {
        contactName: "Mr. Naeem Akbar",
        phoneNo: "+92 348 2270065",
        email: "info@tdcp.gop.pk",
      },
    },
  },
  {
    id: 3,
    slug: "derawar",
    name: "TDCP Derawar Resort",
    location: "Derawar Fort, Yazman, Bahawalpur, Punjab, Pakistan",
    description:
      "The City Tour of Rawalpindi and Islamabad offers a comprehensive experience of Pakistan's twin cities.",
    longDescription:
      "TDCP Derawar Resort is where Adventure Meets Heritage. Let you discover Pakistan's Majestic Desert Paradise, occupying the far south of Punjab. Cholistan is Pakistan's largest desert, covering over 25,000 square kilometers. Cholistan Gateway to Adventure Tourism, Archaeology and Museums Department Also known as Rohi, this breathtaking expanse of golden dunes extends south into the Thar Desert in Sindh and east into India's Rajasthan Desert. About 1000 years ago, Cholistan was a fertile plain watered by the Hakra River.",
    rating: 4.96,
    reviews: 18,
    price: 3500,
    images: [
      "https://picsum.photos/seed/derawar1/1200/800",
      "https://picsum.photos/seed/derawar2/800/600",
      "https://picsum.photos/seed/derawar3/800/600",
      "https://picsum.photos/seed/derawar4/800/600",
      "https://picsum.photos/seed/derawar5/800/600",
      "https://picsum.photos/seed/derawar6/800/600",
    ],
    offerings: [
      {
        name: "Barbecue & Picnic",
        description: "Take advantage of barbecue Facilities at nominal charges",
        image: "https://picsum.photos/seed/bbq3/600/500",
      },
      {
        name: "Scenic View",
        description: "Take advantage of barbecue Facilties at nominal charges",
        image: "https://picsum.photos/seed/scenic3/600/500",
      },
      {
        name: "Camel Ride",
        description: "Take advantage of barbecue Facilties at nominal charges",
        image: "https://picsum.photos/seed/camel1/600/500",
      },
      {
        name: "Fort Visit",
        description: "Take advantage of barbecue Facilties at nominal charges",
        image: "https://picsum.photos/seed/fort1/600/500",
      },
    ],
    nearbyAttractions: [
      {
        name: "Jeep Adventure",
        description: "Advanced aesthetic treatments tailored to",
        image: "https://picsum.photos/seed/jeep1/600/500",
      },
      {
        name: "Camel Safari Adventure",
        description: "Advanced aesthetic treatments tailored to",
        image: "https://picsum.photos/seed/camelsafari1/600/500",
      },
      {
        name: "The Crown Jewel",
        description: "Advanced aesthetic treatments tailored to",
        image: "https://picsum.photos/seed/crownj1/600/500",
      },
      {
        name: "Shrine of Channon",
        description:
          "Channan Pir is a village in the Punjab province of Pakistan, it is named after a Sufi saint and contains his tomb",
        image: "https://picsum.photos/seed/channon1/600/500",
      },
      {
        name: "Cholistan Desert",
        description:
          "Vast golden desert spanning 25,000 sq km with ancient ruins and nomadic culture",
        image: "https://picsum.photos/seed/cholistan1/600/500",
      },
      {
        name: "Bahawalpur City",
        description:
          "Historic city with magnificent palaces, museums, and vibrant bazaars",
        image: "https://picsum.photos/seed/bwp1/600/500",
      },
    ],
    activities: [
      {
        title: "Food & Dining",
        description:
          "Enjoy dining options inspired by local Cholistan hospitality.",
        icon: "utensils",
      },
      {
        title: "Room Services",
        description:
          "Convenient in-room services for a relaxed desert getaway.",
        icon: "room-service",
      },
      {
        title: "Desert Experiences",
        description:
          "Experience the desert landscape with curated outdoor activities.",
        icon: "mountain",
      },
      {
        title: "Heritage Visits",
        description:
          "Explore nearby forts and cultural landmarks with guided planning.",
        icon: "map",
      },
    ],
    rooms: [
      {
        name: "Standard Double Bed",
        description:
          "A comfortable room designed for rest after a day of desert exploration.",
        image: "https://picsum.photos/seed/room-derawar-1/900/650",
        price: 3500,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Standard Twin Bed",
        description:
          "A practical twin bed option with essential amenities for a comfortable stay.",
        image: "https://picsum.photos/seed/room-derawar-2/900/650",
        price: 3500,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Deluxe Desert View",
        description:
          "Relax with wide desert views and an upgraded room setup for added comfort.",
        image: "https://picsum.photos/seed/room-derawar-3/900/650",
        price: 5200,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Family Suite",
        description:
          "A roomy suite suited for families, with a comfortable layout and essentials.",
        image: "https://picsum.photos/seed/room-derawar-4/900/650",
        price: 6800,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
    ],
    thingsToKnow: {
      accommodationPolicy: [
        "Check-in / Check-out: Standard check-in is around 2:00 PM, and check-out is by 12:00 PM.",
        "Reservation: Advance booking is essential due to limited rooms. This is crucial for a remote location.",
        "Payment: Cash payment (Pakistani Rupees) is often the preferred or only method of payment. Confirm in advance.",
        "Identification: All guests must provide an original CNIC or passport at check-in.",
        "Visitors: Outside visitors may not be allowed in the guest rooms to ensure security and privacy.",
        "Pets: Pets are generally not allowed.",
      ],
      houseRules: {
        checkIn: "02:00 PM",
        checkout: "12:00 PM",
      },
      contactInformation: {
        contactName: "Mr. Naeem Akbar",
        phoneNo: "+92 348 2270065",
        email: "info@tdcp.gop.pk",
      },
    },
  },
  {
    id: 4,
    slug: "charehan",
    name: "TDCP Charehan Resort",
    location: "Charehan, Attock, Punjab, Pakistan",
    description:
      "The City Tour of Rawalpindi and Islamabad offers a comprehensive experience of Pakistan's twin cities.",
    longDescription:
      "TDCP Charehan Resort is a hidden gem located in the picturesque Attock district, offering stunning views of the confluence of the Indus and Kabul rivers. This historically rich area is home to the magnificent Attock Fort, and the resort provides the perfect base to explore this remarkable heritage. Surrounded by hills and rivers, guests can enjoy trekking, sightseeing, and experiencing the unique landscape where ancient civilizations once flourished.",
    rating: 4.78,
    reviews: 9,
    price: 2800,
    images: [
      "https://picsum.photos/seed/charehan1/1200/800",
      "https://picsum.photos/seed/charehan2/800/600",
      "https://picsum.photos/seed/charehan3/800/600",
      "https://picsum.photos/seed/charehan4/800/600",
      "https://picsum.photos/seed/charehan5/800/600",
      "https://picsum.photos/seed/charehan6/800/600",
    ],
    offerings: [
      {
        name: "Barbecue & Picnic",
        description: "Take advantage of barbecue Facilities at nominal charges",
        image: "https://picsum.photos/seed/bbq4/600/500",
      },
      {
        name: "Trekking",
        description:
          "Hike through scenic hills overlooking the river confluence",
        image: "https://picsum.photos/seed/trek1/600/500",
      },
      {
        name: "Scenic View",
        description:
          "Witness the magnificent meeting of Indus and Kabul rivers",
        image: "https://picsum.photos/seed/scenic4/600/500",
      },
      {
        name: "Fort Visit",
        description:
          "Explore the iconic Attock Fort and its rich Mughal history",
        image: "https://picsum.photos/seed/fort2/600/500",
      },
    ],
    nearbyAttractions: [
      {
        name: "Attock Fort",
        description:
          "Magnificent 16th century Mughal fort at the confluence of two rivers",
        image: "https://picsum.photos/seed/attockfort1/600/500",
      },
      {
        name: "River Confluence",
        description: "Spectacular meeting point of the Indus and Kabul rivers",
        image: "https://picsum.photos/seed/confluence1/600/500",
      },
      {
        name: "Hasan Abdal",
        description:
          "Historic town with the famous Panja Sahib Sikh shrine and Mughal gardens",
        image: "https://picsum.photos/seed/hasan1/600/500",
      },
      {
        name: "Taxila Ruins",
        description:
          "UNESCO World Heritage Site with ancient Gandharan Buddhist ruins",
        image: "https://picsum.photos/seed/taxila1/600/500",
      },
      {
        name: "Wah Gardens",
        description:
          "Historic Mughal garden dating back to Emperor Akbar's era",
        image: "https://picsum.photos/seed/wah1/600/500",
      },
      {
        name: "Islamabad Capital",
        description:
          "Modern capital city with lush Margalla Hills and cultural landmarks",
        image: "https://picsum.photos/seed/isb1/600/500",
      },
    ],
    activities: [
      {
        title: "Food & Dining",
        description:
          "Fresh meals and refreshments to keep you energized on your trip.",
        icon: "utensils",
      },
      {
        title: "Room Services",
        description:
          "Comfort-first service options designed for a smooth stay.",
        icon: "room-service",
      },
      {
        title: "Hiking & Views",
        description:
          "Enjoy hills, riverside views, and short trekking opportunities nearby.",
        icon: "mountain",
      },
      {
        title: "Day Trips",
        description:
          "Quick access to nearby historical spots and regional highlights.",
        icon: "map",
      },
    ],
    rooms: [
      {
        name: "Standard Double Bed",
        description:
          "A comfortable double bed room offering a relaxing stay with essential amenities for a perfect getaway.",
        image: "https://picsum.photos/seed/room-charehan-1/900/650",
        price: 2800,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Standard Twin Bed",
        description:
          "Simple twin bed accommodation with all basic amenities included.",
        image: "https://picsum.photos/seed/room-charehan-2/900/650",
        price: 2800,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Deluxe Hill View",
        description:
          "A brighter stay option featuring scenic hill views and added comfort.",
        image: "https://picsum.photos/seed/room-charehan-3/900/650",
        price: 4200,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
      {
        name: "Family Suite",
        description:
          "A spacious suite with extra seating—ideal for families and longer stays.",
        image: "https://picsum.photos/seed/room-charehan-4/900/650",
        price: 5600,
        amenities: ["wifi", "housekeeping", "ac", "tv"],
        badge: "Rooms Available",
      },
    ],
    thingsToKnow: {
      accommodationPolicy: [
        "Check-in / Check-out: Standard check-in is around 2:00 PM, and check-out is by 12:00 PM.",
        "Reservation: Advance booking is essential due to limited rooms.",
        "Payment: Cash payment (Pakistani Rupees) is often the preferred or only method of payment. Confirm in advance.",
        "Identification: All guests must provide an original CNIC or passport at check-in.",
        "Visitors: Outside visitors may not be allowed in the guest rooms to ensure security and privacy.",
        "Pets: Pets are generally not allowed.",
      ],
      houseRules: {
        checkIn: "02:00 PM",
        checkout: "12:00 PM",
      },
      contactInformation: {
        contactName: "Mr. Naeem Akbar",
        phoneNo: "+92 348 2270065",
        email: "info@tdcp.gop.pk",
      },
    },
  },
];
