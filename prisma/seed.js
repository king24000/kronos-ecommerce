// CHRÔNO — Database seed script
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

// Curated watch photography from Unsplash (free to use)
const IMG = {
  rolex1: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80",
  rolex2: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80",
  rolex3: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&q=80",
  omega1: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
  omega2: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=800&q=80",
  omega3: "https://images.unsplash.com/photo-1606293459339-aa5d34a7b0e1?w=800&q=80",
  tag1: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80",
  tag2: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80",
  casio1: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
  casio2: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
  casio3: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=800&q=80",
  seiko1: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
  seiko2: "https://images.unsplash.com/photo-1606293459339-aa5d34a7b0e1?w=800&q=80",
  tissot1: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80",
  tissot2: "https://images.unsplash.com/photo-1619134778706-7015533a6150?w=800&q=80",
  generic1: "https://images.unsplash.com/photo-1495856458515-0637185db551?w=800&q=80",
  generic2: "https://images.unsplash.com/photo-1780541027382-cf422369bdaa?w=800&q=80",
  generic3: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80",
  generic4: "https://images.unsplash.com/photo-1496588152823-86ff7695e68f?w=800&q=80",
  generic5: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
};

function specs(s) {
  return JSON.stringify(s);
}
function images(...arr) {
  return JSON.stringify(arr);
}

async function main() {
  console.log("🌱 Seeding CHRÔNO database...");

  // --- Users ---
  const adminPass = await bcrypt.hash("admin123", 12);
  const userPass = await bcrypt.hash("user123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@kronos.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@kronos.com",
      passwordHash: adminPass,
      role: "ADMIN",
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@kronos.com" },
    update: {},
    create: {
      name: "Demo Customer",
      email: "demo@kronos.com",
      passwordHash: userPass,
      role: "USER",
    },
  });

  console.log(`  ✓ Users: ${admin.email} (ADMIN), ${demoUser.email} (USER)`);

  // --- Categories ---
  const categories = {};
  const catData = [
    { name: "Luxury", slug: "luxury" },
    { name: "Diver", slug: "diver" },
    { name: "Sport", slug: "sport" },
    { name: "Dress", slug: "dress" },
    { name: "Smart", slug: "smart" },
  ];
  for (const c of catData) {
    categories[c.slug] = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name },
      create: c,
    });
  }
  console.log(`  ✓ ${Object.keys(categories).length} categories`);

  // --- Brands ---
  const brands = {};
  const brandData = [
    { name: "Rolex", slug: "rolex", country: "Switzerland", description: "The crown of Swiss watchmaking. Synonymous with prestige, precision, and timeless luxury since 1905." },
    { name: "Omega", slug: "omega", country: "Switzerland", description: "Pioneering Swiss watchmaker famous for the Speedmaster Moonwatch and James Bond's timepiece of choice." },
    { name: "TAG Heuer", slug: "tag-heuer", country: "Switzerland", description: "Avant-garde Swiss watches inspired by motorsport. Bold design meets precision chronograph engineering." },
    { name: "Casio", slug: "casio", country: "Japan", description: "Iconic Japanese timepieces. From the legendary G-Shock to digital classics that defined a generation." },
    { name: "Seiko", slug: "seiko", country: "Japan", description: "Innovator of the quartz revolution. Japanese craftsmanship blending tradition with cutting-edge technology." },
    { name: "Tissot", slug: "tissot", country: "Switzerland", description: "Swiss-made since 1853. Accessible luxury with a heritage of innovation and the T-Touch touchscreen." },
  ];
  for (const b of brandData) {
    brands[b.slug] = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: { name: b.name, country: b.country, description: b.description },
      create: b,
    });
  }
  console.log(`  ✓ ${Object.keys(brands).length} brands`);

  // --- Products ---
  // Clean slate for products (so re-seeding updates them)
  // Delete orders and order items first to avoid foreign key constraint violations
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.product.deleteMany({});

  const products = [
    // ===== ROLEX =====
    {
      name: "Submariner Date",
      slug: "rolex-submariner-date",
      brand: "rolex", category: "diver", price: 9500, compareAt: 10200,
      description: "The definitive diver's watch. Featuring a 41mm Oystersteel case, unidirectional Cerachrom bezel in black ceramic, and the self-winding Calibre 3235. Water resistant to 300 meters.",
      images: images(IMG.rolex1, IMG.rolex2),
      specs: specs({ Case: "41mm Oystersteel", Movement: "Automatic Calibre 3235", "Water Resistance": "300m", Crystal: "Scratch-resistant sapphire", Bezel: "Black Cerachrom ceramic" }),
      featured: true, rating: 4.9, reviewCount: 342,
    },
    {
      name: "Datejust 41",
      slug: "rolex-datejust-41",
      brand: "rolex", category: "dress", price: 12200,
      description: "A timeless classic. The Datejust features the iconic Cyclops lens over the date, a fluted yellow gold bezel, and a silver dial. The dress watch that defined a century.",
      images: images(IMG.rolex3, IMG.rolex1),
      specs: specs({ Case: "41mm Oystersteel & Yellow Gold", Movement: "Automatic Calibre 3235", "Water Resistance": "100m", Crystal: "Sapphire with Cyclops", Bracelet: "Jubilee" }),
      featured: true, rating: 4.8, reviewCount: 218,
    },
    {
      name: "GMT-Master II",
      slug: "rolex-gmt-master-ii",
      brand: "rolex", category: "sport", price: 10800,
      description: "The pilot's watch with the iconic two-tone 'Batman' bezel. Track two time zones simultaneously with the signature blue and black Cerachrom insert.",
      images: images(IMG.rolex2, IMG.rolex3),
      specs: specs({ Case: "40mm Oystersteel", Movement: "Automatic Calibre 3285", "Water Resistance": "100m", Bezel: "Blue/Black Cerachrom", Function: "Dual time zone" }),
      rating: 4.9, reviewCount: 187,
    },

    // ===== OMEGA =====
    {
      name: "Speedmaster Moonwatch",
      slug: "omega-speedmaster-moonwatch",
      brand: "omega", category: "sport", price: 7200,
      description: "The first watch worn on the Moon. Manual-winding Calibre 3861, Hesalite crystal, and the famous tachymeter bezel. A legend of space exploration.",
      images: images(IMG.omega1, IMG.omega3),
      specs: specs({ Case: "42mm Stainless Steel", Movement: "Manual Calibre 3861", "Water Resistance": "50m", Crystal: "Hesalite", Function: "Chronograph" }),
      featured: true, rating: 4.9, reviewCount: 421,
    },
    {
      name: "Seamaster Diver 300M",
      slug: "omega-seamaster-diver-300m",
      brand: "omega", category: "diver", price: 5900,
      description: "James Bond's trusted companion. Helium escape valve, wave-pattern blue dial, and a 300m water resistance rating make this a serious diver's instrument.",
      images: images(IMG.omega2, IMG.omega1),
      specs: specs({ Case: "42mm Stainless Steel", Movement: "Automatic Co-Axial Master Chronometer", "Water Resistance": "300m", Crystal: "Sapphire", Bezel: "Blue ceramic" }),
      featured: true, rating: 4.8, reviewCount: 263,
    },
    {
      name: "Constellation Globemaster",
      slug: "omega-constellation-globemaster",
      brand: "omega", category: "dress", price: 8100,
      description: "The world's first Master Chronometer. Pie-pan dial design inspired by the original 1952 Constellation, with an observatory medallion on the caseback.",
      images: images(IMG.omega3, IMG.omega2),
      specs: specs({ Case: "39mm Stainless Steel", Movement: "Automatic Co-Axial Master Chronometer", "Water Resistance": "100m", Dial: "Pie-pan blue sun-brushed", Certification: "METAS Master Chronometer" }),
      rating: 4.7, reviewCount: 96,
    },

    // ===== TAG HEUER =====
    {
      name: "Carrera Chronograph",
      slug: "tag-heuer-carrera-chronograph",
      brand: "tag-heuer", category: "sport", price: 4500,
      description: "Born for racing. Named after the dangerous Carrera Panamericana road race. Features the in-house Calibre Heuer 02 movement with 80-hour power reserve.",
      images: images(IMG.tag1, IMG.tag2),
      specs: specs({ Case: "42mm Stainless Steel", Movement: "Automatic Heuer 02", "Power Reserve": "80 hours", Crystal: "Sapphire", Function: "Chronograph" }),
      featured: true, rating: 4.7, reviewCount: 154,
    },
    {
      name: "Aquaracer Professional 300",
      slug: "tag-heuer-aquaracer-300",
      brand: "tag-heuer", category: "diver", price: 3200,
      description: "Professional diver's watch with a 12-sided unidirectional bezel and water resistance to 300 meters. Built for the deep.",
      images: images(IMG.tag2, IMG.tag1),
      specs: specs({ Case: "43mm Stainless Steel", Movement: "Automatic Calibre 7", "Water Resistance": "300m", Bezel: "12-sided ceramic", Crystal: "Sapphire" }),
      rating: 4.6, reviewCount: 88,
    },
    {
      name: "Monaco Calibre 11",
      slug: "tag-heuer-monaco",
      brand: "tag-heuer", category: "sport", price: 6800,
      description: "The world's first square-cased automatic chronograph, immortalized by Steve McQueen. Iconic blue dial with racing red accents.",
      images: images(IMG.tag2, IMG.generic5),
      specs: specs({ Case: "39mm Square Steel", Movement: "Automatic Calibre 11", "Water Resistance": "100m", Crystal: "Sapphire", Heritage: "Steve McQueen 1971" }),
      rating: 4.8, reviewCount: 112,
    },

    // ===== CASIO =====
    {
      name: "G-Shock Mudmaster GG-1000",
      slug: "casio-g-shock-mudmaster",
      brand: "casio", category: "sport", price: 280,
      description: "Built to survive. Mud-resistant construction, twin sensor compass and thermometer, and 200m water resistance. The ultimate adventure companion.",
      images: images(IMG.casio1, IMG.casio2),
      specs: specs({ Case: "55mm Resin", Movement: "Quartz", "Water Resistance": "200m", Sensors: "Compass, Thermometer", Resistance: "Mud & Shock" }),
      featured: true, rating: 4.8, reviewCount: 512,
    },
    {
      name: "G-Shock DW-5600E",
      slug: "casio-g-shock-dw5600",
      brand: "casio", category: "sport", price: 49,
      description: "The original icon. The digital G-Shock that started it all — retro square design, shock resistance, and a 10-year battery. Pure function.",
      images: images(IMG.casio2, IMG.casio1),
      specs: specs({ Case: "43mm Resin", Movement: "Quartz", "Water Resistance": "200m", Features: "EL Backlight, Alarm", Battery: "10-year life" }),
      featured: true, rating: 4.9, reviewCount: 1203,
    },
    {
      name: "Vintage Gold A1000",
      slug: "casio-vintage-a1000",
      brand: "casio", category: "dress", price: 120,
      description: "Retro gold digital watch with a stainless steel band. 80s-inspired design with modern reliability. A cult classic.",
      images: images(IMG.casio3, IMG.casio1),
      specs: specs({ Case: "38mm Gold-tone Steel", Movement: "Quartz", "Water Resistance": "30m", Display: "LCD Digital", Style: "Retro 80s" }),
      rating: 4.7, reviewCount: 287,
    },

    // ===== SEIKO =====
    {
      name: "Prospex 'Turtle' SRP777",
      slug: "seiko-prospex-turtle",
      brand: "seiko", category: "diver", price: 450,
      description: "Professional diver's automatic. The legendary cushion-shaped 'Turtle' case, 200m water resistance, and Seiko's reliable 4R36 movement.",
      images: images(IMG.seiko1, IMG.seiko2),
      specs: specs({ Case: "44mm Stainless Steel", Movement: "Automatic 4R36", "Water Resistance": "200m", Crystal: "Hardlex", Bezel: "Unidirectional" }),
      featured: true, rating: 4.8, reviewCount: 398,
    },
    {
      name: "Presage Cocktail Time",
      slug: "seiko-presage-cocktail",
      brand: "seiko", category: "dress", price: 380,
      description: "Inspired by the sparkling surface of a cocktail. The stunning blue sunburst dial shimmers in the light. An affordable dress watch masterpiece.",
      images: images(IMG.seiko2, IMG.seiko1),
      specs: specs({ Case: "40mm Stainless Steel", Movement: "Automatic Calibre 4R35", Crystal: "Box-shape Sapphire", Dial: "Blue sunburst", "Power Reserve": "41 hours" }),
      rating: 4.9, reviewCount: 176,
    },
    {
      name: "5 Sports SRPD",
      slug: "seiko-5-sports-srpd",
      brand: "seiko", category: "sport", price: 195,
      description: "The entry-level automatic that made Seiko famous. Day-date display, 100m water resistance, and the legendary reliability of the Seiko 5 line.",
      images: images(IMG.seiko1, IMG.seiko2),
      specs: specs({ Case: "42mm Stainless Steel", Movement: "Automatic Calibre 4R36", "Water Resistance": "100m", Crystal: "Hardlex", Display: "Day-Date" }),
      rating: 4.7, reviewCount: 644,
    },

    // ===== TISSOT =====
    {
      name: "T-Classic PRX Powermatic 80",
      slug: "tissot-prx-powermatic",
      brand: "tissot", category: "dress", price: 725,
      description: "70s retro design reborn. The integrated bracelet, waffle-pattern blue dial, and 80-hour power reserve movement. Best value in Swiss luxury.",
      images: images(IMG.tissot1, IMG.tissot2),
      specs: specs({ Case: "40mm Stainless Steel", Movement: "Automatic Powermatic 80", "Power Reserve": "80 hours", Crystal: "Sapphire", Dial: "Waffle blue" }),
      featured: true, rating: 4.8, reviewCount: 234,
    },
    {
      name: "Seastar 1000",
      slug: "tissot-seastar-1000",
      brand: "tissot", category: "diver", price: 495,
      description: "Swiss diver's watch at an accessible price. 300m water resistance, helium escape valve, and a bold ceramic bezel.",
      images: images(IMG.tissot2, IMG.tissot1),
      specs: specs({ Case: "43mm Stainless Steel", Movement: "Automatic Powermatic 80", "Water Resistance": "300m", Bezel: "Ceramic", Crystal: "Sapphire" }),
      rating: 4.6, reviewCount: 119,
    },
    {
      name: "Le Locle Automatic",
      slug: "tissot-le-locle",
      brand: "tissot", category: "dress", price: 575,
      description: "Named after Tissot's hometown. An elegant Roman-numeral dress watch with a transparent caseback revealing the Swiss automatic movement.",
      images: images(IMG.tissot1, IMG.generic4),
      specs: specs({ Case: "39mm Stainless Steel", Movement: "Automatic Powermatic 80", Crystal: "Sapphire", Dial: "White with Roman numerals", "Power Reserve": "80 hours" }),
      rating: 4.7, reviewCount: 142,
    },

    // ===== SMART / EXTRA =====
    {
      name: "Omega Aqua Terra Smart Edition",
      slug: "omega-aqua-terra-smart",
      brand: "omega", category: "smart", price: 6500,
      description: "Where luxury meets technology. The Aqua Terra with a hybrid smart display layer, activity tracking, and a classic teak-pattern dial.",
      images: images(IMG.omega2, IMG.generic2),
      specs: specs({ Case: "41mm Titanium", Movement: "Hybrid Quartz-Smart", "Water Resistance": "150m", Features: "Activity tracking, Notifications", Battery: "18 months" }),
      rating: 4.5, reviewCount: 54,
    },
    {
      name: "Casio G-Shock Move",
      slug: "casio-g-shock-move",
      brand: "casio", category: "smart", price: 399,
      description: "Tough solar smartwatch with GPS, heart rate monitor, and MIP display. Designed for triathletes and built G-Shock tough.",
      images: images(IMG.casio1, IMG.generic3),
      specs: specs({ Case: "50mm Resin", Movement: "Solar Quartz + Smart", "Water Resistance": "200m", Sensors: "GPS, Heart Rate, Altimeter", Power: "Solar" }),
      rating: 4.7, reviewCount: 203,
    },
  ];

  let count = 0;
  for (const p of products) {
    await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        compareAt: p.compareAt || null,
        images: p.images,
        specs: p.specs,
        stock: 15,
        featured: p.featured || false,
        rating: p.rating || 4.5,
        reviewCount: p.reviewCount || 0,
        brandId: brands[p.brand].id,
        categoryId: categories[p.category].id,
      },
    });
    count++;
  }
  console.log(`  ✓ ${count} products`);

  console.log("\n✅ Seed complete!\n");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  ADMIN LOGIN");
  console.log("  Email:    admin@kronos.com");
  console.log("  Password: admin123");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  DEMO USER");
  console.log("  Email:    demo@kronos.com");
  console.log("  Password: user123");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
