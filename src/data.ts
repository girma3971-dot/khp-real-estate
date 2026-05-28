import { Property } from "./types";

// Mock data initialization
export const MOCK_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "Luxury Diplomatic Villa",
    description: "Nestled in the prestigious hills of Kololo, this secure, modern villa offers unparalleled privacy, state-of-the-art security, expansive living areas, and a private pool. Perfect for diplomatic missions or top executives.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Kololo",
    propertyType: "House",
    bedrooms: 5,
    bathrooms: 6,
    squareMeters: 650,
    imageUrls: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Private Pool", "24/7 Security", "Servant Quarters", "CCTV", "Backup Generator", "Air Conditioning"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-2",
    title: "Contemporary Nakasero Heights Apartment",
    description: "A stunning, fully-furnished 3-bedroom apartment offering panoramic views of the Kampala skyline. Features imported fittings, open-plan living, and access to a premium rooftop terrace.",
    priceMonthly: 2800000,
    currency: "UGX",
    neighborhood: "Nakasero",
    propertyType: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    squareMeters: 180,
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1de242484a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Rooftop Terrace", "Shared Gym", "Elevator", "Fiber Internet", "Balcony", "Dedicated Parking"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-3",
    title: "Serene Lakeside Retreat",
    description: "Experience tranquility in this beautiful Munyonyo home located moments from Lake Victoria. Enjoy lush, mature gardens, spacious patios, and contemporary finishes in a quiet cul-de-sac.",
    priceMonthly: 2900000,
    currency: "UGX",
    neighborhood: "Munyonyo",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 4,
    squareMeters: 420,
    imageUrls: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Lake Proximity", "Mature Garden", "Outdoor Patio", "Secure Wall", "Modern Kitchen", "Solar Water Heater"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-4",
    title: "Naguru Executive Penthouse",
    description: "The crown jewel of Naguru. This upscale penthouse boasts floor-to-ceiling windows, smart-home integration, a massive chef's kitchen, and a wraparound balcony ideal for entertaining.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Naguru",
    propertyType: "Penthouse",
    bedrooms: 4,
    bathrooms: 5,
    squareMeters: 380,
    imageUrls: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Wraparound Balcony", "Smart Home", "Chef's Kitchen", "Private Elevator Access", "Infinity Pool", "24/7 Concierge"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-5",
    title: "Chic Bugolobi Townhouse",
    description: "A secure and stylish townhouse located in the vibrant Bugolobi neighborhood. Steps away from Village Mall, cafes, and restaurants. Perfect for a young family or professionals.",
    priceMonthly: 2500000,
    currency: "UGX",
    neighborhood: "Bugolobi",
    propertyType: "Townhouse",
    bedrooms: 3,
    bathrooms: 2,
    squareMeters: 160,
    imageUrls: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Gated Community", "Shared Garden", "Pet Friendly", "In-unit Laundry", "Security Guard"],
    isFeatured: false,
    isAvailable: false,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-6",
    title: "Modern Muyenga Hillside Home",
    description: "Perched on Muyenga Hill, this recently built modern house catches the breeze and offers beautiful neighborhood views. Features a minimalist design with high-quality imported fixtures.",
    priceMonthly: 2700000,
    currency: "UGX",
    neighborhood: "Muyenga",
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    squareMeters: 310,
    imageUrls: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9c6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Hillside View", "Electric Fence", "Minimalist Design", "Ample Parking", "Backup Inverter"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-7",
    title: "Cozy Ntinda Annex",
    description: "A comfortable, budget-friendly 1-bedroom annex located in a quiet part of Ntinda. Ideal for a single professional or student. Secure compound with a shared garden.",
    priceMonthly: 600000,
    currency: "UGX",
    neighborhood: "Ntinda",
    propertyType: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 45,
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1de242484a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Shared Garden", "Secure Compound", "Prepaid Yaka Meter", "Water Included"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-8",
    title: "Bukoto Studio Apartment",
    description: "Modern, open-plan studio apartment near Bukoto market. Features a kitchenette, built-in wardrobes, and a small balcony. Easy access to public transport.",
    priceMonthly: 850000,
    currency: "UGX",
    neighborhood: "Bukoto",
    propertyType: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 35,
    imageUrls: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Kitchenette", "Balcony", "Built-in Wardrobes", "Easy Transport Access"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-9",
    title: "Spacious Kiwatule 2-Bed",
    description: "A well-maintained two-bedroom apartment in a secure complex in Kiwatule. Features a spacious living room, separate dining area, and dedicated parking.",
    priceMonthly: 1500000,
    currency: "UGX",
    neighborhood: "Kiwatule",
    propertyType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    squareMeters: 80,
    imageUrls: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918580421-b2feaf3cb583?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Dedicated Parking", "Secure Complex", "Separate Dining", "Tiled Floors"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-10",
    title: "Naalya Family Home",
    description: "A standalone 3-bedroom house in Naalya with a self-contained servant's quarter. Boasts a paved compound, modern kitchen, and proximity to Metroplex Mall.",
    priceMonthly: 2500000,
    currency: "UGX",
    neighborhood: "Naalya",
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 2,
    squareMeters: 180,
    imageUrls: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Servant Quarters", "Paved Compound", "Modern Kitchen", "Near Mall", "Perimeter Wall"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-11",
    title: "Entebbe Road Executive Flat",
    description: "Nestled in a secure estate along Entebbe Road. This fully furnished 3-bedroom apartment features modern European furnishings, standby power, and a communal swimming pool.",
    priceMonthly: 2800000,
    currency: "UGX",
    neighborhood: "Lweza",
    propertyType: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    squareMeters: 145,
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Communal Pool", "Standby Power", "Fully Furnished", "Air Conditioning"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-12",
    title: "Prime Nakasero Office Space",
    description: "Premium office space located in the heart of Nakasero. Features high-speed fiber internet, 10 dedicated parking spots, central A/C, and a stunning view of the city center.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Nakasero",
    propertyType: "Office",
    bedrooms: 0,
    bathrooms: 4,
    squareMeters: 450,
    imageUrls: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Fiber Internet", "Central A/C", "10 Parking Spots", "24/7 Security", "Elevator Access"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-13",
    title: "Bugolobi Retail Shop",
    description: "High-visibility retail shop situated on a busy street in Bugolobi. Large display windows, heavy foot traffic, and easy accessibility. Perfect for a boutique or electronics store.",
    priceMonthly: 2500000,
    currency: "UGX",
    neighborhood: "Bugolobi",
    propertyType: "Retail",
    bedrooms: 0,
    bathrooms: 1,
    squareMeters: 85,
    imageUrls: [
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Large Display Windows", "Heavy Foot Traffic", "Street Parking", "Secure Shutters"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-14",
    title: "Kololo Commercial Building",
    description: "A standalone commercial building in Kololo, ideal for a corporate headquarters, embassy, or large NGO. secure access, ample parking, and fully networked.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Kololo",
    propertyType: "Commercial",
    bedrooms: 0,
    bathrooms: 8,
    squareMeters: 1200,
    imageUrls: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545615707-1ea55ca0d2ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Standalone Building", "Ample Parking", "Fully Networked", "CCTV Camera System", "Backup Generator"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-15",
    title: "Large Industrial Warehouse",
    description: "Spacious warehouse located in 8th Street Industrial Area. Perfect for logistics, manufacturing, or large-scale storage. Features high clearance, loading docks, and 3-phase power.",
    priceMonthly: 2900000,
    currency: "UGX",
    neighborhood: "Bugolobi", // closest match or adapt
    propertyType: "Commercial",
    bedrooms: 0,
    bathrooms: 2,
    squareMeters: 850,
    imageUrls: [
      "https://images.unsplash.com/photo-1586528116311-ad8ed7c663e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Loading Docks", "High Clearance", "3-Phase Power", "Security Gate", "Office Space Attached"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-16",
    title: "Premium Restaurant Space",
    description: "Ready-to-fit restaurant space in prime Kololo. Features outdoor seating area, commercial gas connections, grease traps, and ample patron parking.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Kololo",
    propertyType: "Retail",
    bedrooms: 0,
    bathrooms: 4,
    squareMeters: 320,
    imageUrls: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Outdoor Seating", "Commercial Gas Connections", "Grease Traps", "Patron Parking"],
    isFeatured: true,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "prop-17",
    title: "Kisementi Boutique Space",
    description: "Chic retail space located near Acacia Mall in Kisementi. Excellent foot traffic, glass frontage for displays, and modern track lighting installed.",
    priceMonthly: 3000000,
    currency: "UGX",
    neighborhood: "Kololo",
    propertyType: "Retail",
    bedrooms: 0,
    bathrooms: 1,
    squareMeters: 45,
    imageUrls: [
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Glass Frontage", "Track Lighting", "High Foot Traffic", "Air Conditioning"],
    isFeatured: false,
    isAvailable: true,
    createdAt: new Date().toISOString()
  }
];
