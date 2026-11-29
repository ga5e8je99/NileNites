import { Hotel, Car, Tour, Review, User } from '@/types';
import bcrypt from 'bcryptjs';

export const initialHotels: Hotel[] = [
  {
    id: "cairo-pyramids-view",
    name: "Hotel Pyramids View",
    location: "Giza, Cairo",
    city: "Cairo",
    address: "Abu Al Hool Al Seiahi St, Giza Plateau, Cairo, Egypt",
    rating: "★★★★★",
    ratingValue: 4.8,
    reviewCount: 320,
    priceFrom: 120,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/05/11/dc/tolip-golden-plaza-hotel.jpg?w=1200&h=-1&s=1",
    galleryImages: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/05/11/dc/tolip-golden-plaza-hotel.jpg?w=1200&h=-1&s=1",
      "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/69/8d/92/triumph-plaza-hotel.jpg?w=1200&h=-1&s=1"
    ],
    description: "Experience direct, breathtaking panoramic views of the Great Pyramids and the Sphinx from your private balcony. Featuring luxury Egyptian hospitality, rooftop dining, outdoor heated pool, and private pyramid tours.",
    amenities: ["Free High-Speed Wi-Fi", "Pyramid View Terrace", "Swimming Pool", "Complimentary Breakfast", "Airport Shuttle", "Full-service Spa", "Fine Dining Restaurant"],
    rooms: [
      {
        id: "room-pv-1",
        name: "Deluxe King Room - Pyramid View",
        bedSize: "1 King Bed",
        maxPeople: 2,
        price: 120,
        options: ["Direct Pyramid View", "Free Breakfast", "Balcony", "Free Wi-Fi", "Air Conditioning"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      },
      {
        id: "room-pv-2",
        name: "Executive Royal Suite",
        bedSize: "2 Queen Beds or 1 King",
        maxPeople: 4,
        price: 210,
        options: ["Panoramic View", "Jacuzzi", "Executive Lounge Access", "Buffet Breakfast included", "Minibar"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      }
    ]
  },
  {
    id: "nile-river-hotel",
    name: "Nile River Palace Hotel",
    location: "Zamalek, Cairo",
    city: "Cairo",
    address: "26 July Street, Zamalek Island, Cairo, Egypt",
    rating: "★★★★★",
    ratingValue: 4.9,
    reviewCount: 480,
    priceFrom: 200,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/69/8d/92/triumph-plaza-hotel.jpg?w=1200&h=-1&s=1",
    galleryImages: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/69/8d/92/triumph-plaza-hotel.jpg?w=1200&h=-1&s=1",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/504400874.jpg?k=0790e9a7cdece983b7df88919a8c839d25209b6d6e45cf8ac34470c4513d8fdf&o=&hp=1"
    ],
    description: "Situated on the prestigious Zamalek Island directly on the tranquil banks of the River Nile. Features award-winning international cuisine, riverside terrace, marina dock, and opulent rooms with river vistas.",
    amenities: ["Nile River View", "Infinity Pool", "24/7 Room Service", "Valet Parking", "Cocktail Lounge", "Fitness Center", "High-speed Internet"],
    rooms: [
      {
        id: "room-nr-1",
        name: "Nile View Deluxe",
        bedSize: "1 King Bed",
        maxPeople: 2,
        price: 200,
        options: ["Nile River Balcony", "Soundproofed", "Coffee Machine", "Free Wi-Fi"],
        image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/504400874.jpg?k=0790e9a7cdece983b7df88919a8c839d25209b6d6e45cf8ac34470c4513d8fdf&o=&hp=1",
        available: true
      },
      {
        id: "room-nr-2",
        name: "Presidential Nile Suite",
        bedSize: "Master Bedroom + Living Area",
        maxPeople: 4,
        price: 380,
        options: ["Private Butler Service", "Wrap-around Nile Terrace", "Marble Bath", "Complimentary Champagne"],
        image: "https://pix10.agoda.net/hotelImages/947/947951/947951_15082411470034898372.jpg?ca=5&ce=1&s=702x392",
        available: true
      }
    ]
  },
  {
    id: "grand-cairo-hotel",
    name: "Grand Cairo Luxury Resort",
    location: "Downtown, Cairo",
    city: "Cairo",
    address: "Tahrir Square Heritage District, Cairo, Egypt",
    rating: "★★★★",
    ratingValue: 4.4,
    reviewCount: 215,
    priceFrom: 150,
    image: "https://www.hotelscombined.com/himg/76/b7/f9/leonardo-1128388-Exterior_Night_Shot_O-145902.jpg",
    galleryImages: [
      "https://www.hotelscombined.com/himg/76/b7/f9/leonardo-1128388-Exterior_Night_Shot_O-145902.jpg",
      "https://dq5r178u4t83b.cloudfront.net/wp-content/uploads/sites/23/2023/01/31113651/Infinty-pool-1170x780.jpg"
    ],
    description: "A historic icon in the pulsating heart of Downtown Cairo, moments away from the Egyptian Museum. Blends neoclassical architecture with cutting-edge 5-star comforts and vibrant culinary choices.",
    amenities: ["Central Location", "Rooftop Pool", "Free Breakfast", "Concierge Service", "Meeting Rooms", "Airport Transfer"],
    rooms: [
      {
        id: "room-gc-1",
        name: "Superior City View Room",
        bedSize: "Queen Bed",
        maxPeople: 2,
        price: 150,
        options: ["City Lights View", "Free Breakfast", "Wi-Fi", "Work Desk"],
        image: "https://dq5r178u4t83b.cloudfront.net/wp-content/uploads/sites/23/2023/01/31113651/Infinty-pool-1170x780.jpg",
        available: true
      }
    ]
  },
  {
    id: "alexandria-mediterranean-resort",
    name: "Alexandria Mediterranean Resort",
    location: "Corniche, Alexandria",
    city: "Alexandria",
    address: "El Gueish Avenue, Corniche, Alexandria, Egypt",
    rating: "★★★★★",
    ratingValue: 4.9,
    reviewCount: 510,
    priceFrom: 180,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5qTSGCLtNA1N0glGkUaZs8Zr9rnftSsQ6Mg&s",
    galleryImages: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5qTSGCLtNA1N0glGkUaZs8Zr9rnftSsQ6Mg&s",
      "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px"
    ],
    description: "Perched gracefully on the Mediterranean shore along Alexandria's famed Corniche. Enjoy fresh sea breezes, private sandy beach access, fresh Mediterranean seafood, and easy access to the Bibliotheca Alexandrina.",
    amenities: ["Private Beach", "Sea View Balcony", "Seafood Restaurant", "Indoor & Outdoor Pools", "Spa & Wellness", "Free Parking"],
    rooms: [
      {
        id: "room-alex-1",
        name: "Deluxe Mediterranean Sea View",
        bedSize: "1 King Bed",
        maxPeople: 2,
        price: 180,
        options: ["Front Sea View", "Balcony", "Breakfast Included", "High-speed Wi-Fi"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      },
      {
        id: "room-alex-2",
        name: "Family Seaside Suite",
        bedSize: "2 Queen Beds",
        maxPeople: 4,
        price: 290,
        options: ["Direct Beach Walkout", "Kitchenette", "Living Room", "Free Breakfast"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      }
    ]
  },
  {
    id: "sharm-el-sheikh-coral-bay",
    name: "Sharm El-Sheikh Coral Bay Luxury Resort",
    location: "Naama Bay, Sharm El Sheikh",
    city: "Sharm El Sheikh",
    address: "Peace Road, Naama Bay, Sharm El Sheikh, South Sinai, Egypt",
    rating: "★★★★★",
    ratingValue: 4.95,
    reviewCount: 740,
    priceFrom: 220,
    image: "https://www.zubludiving.com/images/Egypt-Red-Sea/Sharm-North/Sharm-El-Sheikh-Hurghada-Dahab-banner.jpg",
    galleryImages: [
      "https://www.zubludiving.com/images/Egypt-Red-Sea/Sharm-North/Sharm-El-Sheikh-Hurghada-Dahab-banner.jpg",
      "https://media.istockphoto.com/id/104731717/photo/luxury-resort.jpg?s=612x612&w=0&k=20&c=cODMSPemYyrn1FHake1xYz9M8r15iOfGz9Aosy9Db7mI="
    ],
    description: "An exotic oasis nestled between the Sinai Mountains and the vibrant turquoise coral reefs of the Red Sea. Private diving marina, aqua park, 6 international restaurants, and world-class snorkeling.",
    amenities: ["All-Inclusive Options", "Private Coral Reef & Pier", "Water Sports & Diving Center", "Olympic Pools", "Kids Club", "Nightly Entertainment"],
    rooms: [
      {
        id: "room-sharm-1",
        name: "Red Sea Lagoon View Room",
        bedSize: "1 King Bed or 2 Twins",
        maxPeople: 2,
        price: 220,
        options: ["All Inclusive Available", "Lagoon Access", "Terrace", "Mini Bar"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      },
      {
        id: "room-sharm-2",
        name: "Overwater Coral Villa",
        bedSize: "Master King Suite",
        maxPeople: 3,
        price: 450,
        options: ["Private Plunge Pool", "Direct Sea Access", "Butler Service", "VIP Lounge"],
        image: "https://www.hotelscombined.com/himg/b9/53/4e/ice-102818876-1685650_3XL-184145.jpg",
        available: true
      }
    ]
  },
  {
    id: "luxor-nile-heritage-palace",
    name: "Luxor Nile Heritage Palace",
    location: "East Bank, Luxor",
    city: "Luxor",
    address: "Corniche El Nile, East Bank, Luxor, Egypt",
    rating: "★★★★★",
    ratingValue: 4.85,
    reviewCount: 390,
    priceFrom: 165,
    image: "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg",
    galleryImages: [
      "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg"
    ],
    description: "A sanctuary steeped in history overlooking the ancient Valley of the Kings across the timeless Nile. Featuring lush tropical gardens, Egyptian royal architecture, and sunset felucca sails directly from the hotel dock.",
    amenities: ["Nile River Pier", "Heritage Architecture", "Heated Pool", "Spa with Hammam", "Fine Dining", "Tour Desk"],
    rooms: [
      {
        id: "room-lux-1",
        name: "Heritage Nile View Room",
        bedSize: "King Bed",
        maxPeople: 2,
        price: 165,
        options: ["West Bank Sunset View", "Antique Furnishings", "Egyptian Cotton Linens", "Free Breakfast"],
        image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/504400874.jpg?k=0790e9a7cdece983b7df88919a8c839d25209b6d6e45cf8ac34470c4513d8fdf&o=&hp=1",
        available: true
      }
    ]
  },
  {
    id: "marriott-miami-krakow",
    name: "AC Hotel by Marriott Beach Resort",
    location: "Miami Beach, Florida",
    city: "Miami",
    address: "2912 Collins Ave, Miami Beach, FL 33140",
    rating: "★★★★★",
    ratingValue: 4.75,
    reviewCount: 290,
    priceFrom: 100,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
      "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px"
    ],
    description: "Located steps away from Miami Beach Boardwalk with pristine ocean views, modern rooftop pool, European-style breakfast, and coastal elegance.",
    amenities: ["Beachfront", "Rooftop Pool", "Cocktail Bar", "Free High-Speed Wi-Fi", "Fitness Center"],
    rooms: [
      {
        id: "room-mia-1",
        name: "Deluxe King Room",
        bedSize: "King Bed",
        maxPeople: 2,
        price: 100,
        options: ["Wi-Fi", "King Bed", "Smart TV", "Modern Bath"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      },
      {
        id: "room-mia-2",
        name: "Ocean View Luxury Suite",
        bedSize: "King Suite",
        maxPeople: 2,
        price: 150,
        options: ["Wi-Fi", "Ocean View", "Balcony", "Espresso Maker"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-suite-0040-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      }
    ]
  },
  {
    id: "capital-hilton-ny",
    name: "Capital Hilton New York",
    location: "Manhattan, New York City",
    city: "New York",
    address: "1001 16th St NW, Manhattan, NY",
    rating: "★★★★",
    ratingValue: 4.6,
    reviewCount: 420,
    priceFrom: 250,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A luxury landmark hotel in the epicenter of New York City. Premium business amenities, signature steakhouse, and walking distance to Central Park.",
    amenities: ["Manhattan Skyline View", "Executive Lounge", "Business Hub", "Gym", "Valet Parking"],
    rooms: [
      {
        id: "room-hilton-1",
        name: "Manhattan Skyline Suite",
        bedSize: "1 King Bed",
        maxPeople: 2,
        price: 250,
        options: ["Skyline Views", "Wi-Fi", "Marble Bath", "Room Service"],
        image: "https://cache.marriott.com/content/dam/marriott-renditions/MIAAC/miaac-guestroom-0033-hor-clsc.jpg?output-quality=90&interpolation=progressive-bilinear&downsize=562px:366px",
        available: true
      }
    ]
  }
];

export const initialCars: Car[] = [
  {
    id: "car-corolla",
    name: "Toyota Corolla 2024",
    location: "Cairo & Alexandria, Egypt",
    rating: "★★★★★",
    ratingValue: 4.8,
    availability: 10,
    type: "Sedan",
    image: "https://toyota.com.eg/storage/39982/conversions/image025-optimized.jpg",
    description: "Reliable, exceptionally fuel-efficient sedan equipped with modern safety sensors, Apple CarPlay, and smooth automatic transmission. Ideal for city tours and long highway drives across Egypt.",
    models: [
      {
        id: "model-corolla-auto",
        type: "Sedan Automatic",
        maxPeople: 5,
        price: 45,
        features: "Automatic, Air Conditioning, Bluetooth, Rear Camera, Cruise Control",
        image: "https://toyota.com.eg/storage/39982/conversions/image025-optimized.jpg"
      },
      {
        id: "model-corolla-hybrid",
        type: "Sedan Hybrid Eco",
        maxPeople: 5,
        price: 55,
        features: "Eco Hybrid Engine, Ultra Low Fuel, GPS Navigation, Keyless Entry",
        image: "https://toyota.com.eg/storage/39982/conversions/image025-optimized.jpg"
      }
    ]
  },
  {
    id: "car-mustang",
    name: "Ford Mustang GT Convertible",
    location: "Cairo / Hurghada, Egypt",
    rating: "★★★★★",
    ratingValue: 4.9,
    availability: 4,
    type: "Sports Coupe",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80",
    description: "Unleash power with the legendary V8 engine and open-top convertible thrill along coastal roads or Cairo by night. Turn heads wherever you cruise.",
    models: [
      {
        id: "model-mustang-v8",
        type: "Convertible V8",
        maxPeople: 4,
        price: 130,
        features: "V8 Engine 450HP, Premium Sound System, Leather Interior, Sport Mode",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  {
    id: "car-tesla",
    name: "Tesla Model 3 Long Range",
    location: "Cairo / Giza, Egypt",
    rating: "★★★★★",
    ratingValue: 4.95,
    availability: 8,
    type: "Electric Luxury",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80",
    description: "Experience the ultimate in silent, zero-emission luxury. Features Tesla Autopilot, panoramic glass roof, 15-inch touchscreen navigation, and access to rapid charging networks.",
    models: [
      {
        id: "model-tesla-lr",
        type: "Electric Long Range",
        maxPeople: 5,
        price: 110,
        features: "Dual Motor AWD, Autopilot, 580km Range, Premium Audio, Heated Seats",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  {
    id: "car-landcruiser",
    name: "Toyota Land Cruiser Prado 4x4",
    location: "Cairo / Luxor / Sinai, Egypt",
    rating: "★★★★★",
    ratingValue: 5.0,
    availability: 6,
    type: "SUV & Desert Safari",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    description: "The king of versatility and desert safaris. Spacious 7-passenger capacity, rugged 4WD capability, supreme highway comfort and large luggage space.",
    models: [
      {
        id: "model-prado-4x4",
        type: "7-Seater Luxury SUV",
        maxPeople: 7,
        price: 140,
        features: "Full-time 4WD, 7 Leather Seats, Dual AC, Sunroof, Terrain Control",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80"
      }
    ]
  }
];

export const initialTours: Tour[] = [
  {
    id: "tour-pyramids",
    name: "Giza Pyramids & Sphinx VIP Expedition",
    location: "Giza Plateau",
    city: "Giza",
    rating: "★★★★★",
    ratingValue: 5.0,
    spotsAvailable: 25,
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80",
    description: "Embark on an unforgettable journey through 4,500 years of pharaonic wonders. Visit the Great Pyramid of Khufu, Khafre, Menkaure, the enigmatic Sphinx, and the Valley Temple with a certified Egyptologist.",
    packages: [
      {
        id: "pkg-pyr-std",
        type: "Classic Discovery",
        duration: "4 Hours",
        price: 65,
        highlights: "Guided exploration of Pyramids, Sphinx photo spot, panoramic viewpoint, private air-conditioned vehicle",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "pkg-pyr-vip",
        type: "VIP Sunset & Camel Safari",
        duration: "6 Hours",
        price: 120,
        highlights: "Everything in Classic + 1-hour sunset camel ride in deep desert dunes, entry ticket to Khufu pyramid interior, traditional Egyptian BBQ lunch",
        image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "tour-karnak-luxor",
    name: "Karnak & Valley of the Kings Master Tour",
    location: "Luxor East & West Bank",
    city: "Luxor",
    rating: "★★★★★",
    ratingValue: 4.95,
    spotsAvailable: 20,
    image: "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg",
    description: "Discover the world's greatest open-air museum. Walk among the towering hypostyle columns of Karnak, explore Hatshepsut's Temple, and enter the colorful subterranean royal tombs of the Pharaohs.",
    packages: [
      {
        id: "pkg-lux-std",
        type: "Full Day Historic Tour",
        duration: "8 Hours",
        price: 95,
        highlights: "Karnak Temple, Valley of the Kings (3 tombs), Colossi of Memnon, Egyptologist guide, hotel transfers",
        image: "https://cdn.britannica.com/08/178108-050-F19D0A38/statues-entrance-Ramses-II-Luxor-temple-complex.jpg"
      },
      {
        id: "pkg-lux-hotair",
        type: "VIP Hot Air Balloon & Temples",
        duration: "10 Hours",
        price: 180,
        highlights: "Sunrise Hot Air Balloon flight over Luxor temples + Complete VIP West & East Bank Guided Expedition + Lunch on Nile Island",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "tour-nile-cruise",
    name: "5-Star Luxury Nile River Cruise",
    location: "Aswan to Luxor",
    city: "Aswan / Luxor",
    rating: "★★★★★",
    ratingValue: 4.9,
    spotsAvailable: 30,
    image: "https://d3rr2gvhjw0wwy.cloudfront.net/uploads/activity_galleries/134763/900x600-1-50-b11c1f4f7e3b8f9c8acc4721719e558a.jpg",
    description: "Glide in majestic luxury along the river of life between Aswan and Luxor. All-inclusive fine dining, sun deck pool, nightly Egyptian cultural shows, and stops at Kom Ombo, Edfu, and Philae temples.",
    packages: [
      {
        id: "pkg-nile-4d",
        type: "4 Days / 3 Nights Cruise",
        duration: "4 Days",
        price: 450,
        highlights: "Full Board Luxury Cabin, All Temple Guided Excursions with Egyptologist, Sun Deck Pool, Sunset Tea",
        image: "https://d3rr2gvhjw0wwy.cloudfront.net/uploads/activity_galleries/134763/900x600-1-50-b11c1f4f7e3b8f9c8acc4721719e558a.jpg"
      },
      {
        id: "pkg-nile-5d",
        type: "5 Days / 4 Nights Royal Cruise",
        duration: "5 Days",
        price: 680,
        highlights: "Royal Suite Cabin with Private Balcony, Abu Simbel Day Excursion included, Private Felucca Sail, Gourmet Dining",
        image: "https://d3rr2gvhjw0wwy.cloudfront.net/uploads/activity_galleries/134763/900x600-1-50-b11c1f4f7e3b8f9c8acc4721719e558a.jpg"
      }
    ]
  }
];

export const initialReviews: Review[] = [
  {
    id: "rev-1",
    userName: "Nourhan El-Sayed",
    userRole: "Verified Traveler",
    rating: 5,
    comment: "The booking process was so smooth and the view of the pyramids from our balcony was simply magical! Customer service handled our late check-in with perfection.",
    createdAt: "2026-11-20"
  },
  {
    id: "rev-2",
    userName: "Mark Stevenson",
    userRole: "International Guest",
    rating: 5,
    comment: "Rented the Tesla Model 3 and booked the Nile Cruise. The car was spotless and the cruise was the highlight of our vacation in Egypt. Outstanding platform!",
    createdAt: "2026-11-15"
  },
  {
    id: "rev-3",
    userName: "Karim Mansour",
    userRole: "Business Traveler",
    rating: 5,
    comment: "Clean, responsive, modern interface. Instant confirmation with booking voucher made expense reporting effortless. Highly recommended!",
    createdAt: "2026-11-10"
  }
];

export const initialUsers: User[] = [
  {
    id: "user-1",
    name: "Ahmed Gamal",
    email: "user@example.com",
    password: bcrypt.hashSync(process.env.DEFAULT_USER_PASSWORD || "Guest#NileNites2026!Secured", 10),
    role: "user",
    createdAt: new Date().toISOString()
  },
  {
    id: "admin-1",
    name: "System Administrator",
    email: process.env.ADMIN_EMAIL || "admin@nilenites.com",
    password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || "Admin#NileNites2026!Secured", 10),
    role: "admin",
    createdAt: new Date().toISOString()
  }
];
