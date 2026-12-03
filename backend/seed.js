const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const CropAdvisory = require('./models/CropAdvisory');
const Equipment = require('./models/Equipment');
const MandiPrice = require('./models/MandiPrice');
const ForumPost = require('./models/ForumPost');

dotenv.config({ path: path.join(__dirname, '.env') });

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});
    await CropAdvisory.deleteMany({});
    await Equipment.deleteMany({});
    await MandiPrice.deleteMany({});
    await ForumPost.deleteMany({});

    const farmer = await User.create({
      name: 'Ramesh Kumar',
      email: 'farmer@example.com',
      password: 'password123',
      role: 'farmer',
      phone: '9876543210',
      location: 'Indore, Madhya Pradesh',
      farmSize: '8 Acres',
      primaryCrops: 'Wheat, Soybean, Tomato',
    });

    const buyer = await User.create({
      name: 'Suresh Traders',
      email: 'buyer@example.com',
      password: 'password123',
      role: 'buyer',
      phone: '9123456780',
      location: 'Bhopal, Madhya Pradesh',
    });

    await Product.insertMany([
      {
        seller: farmer._id,
        sellerName: farmer.name,
        name: 'Sharbati Wheat (Premium Grade)',
        category: 'Crops',
        price: 32,
        unit: 'kg',
        quantity: 500,
        location: 'Indore, MP',
        description: 'Freshly harvested MP Sharbati wheat, sun-dried and cleaned.',
      },
      {
        seller: farmer._id,
        sellerName: farmer.name,
        name: 'Organic Vermicompost',
        category: 'Fertilizers',
        price: 14,
        unit: 'kg',
        quantity: 1000,
        location: 'Ujjain, MP',
        description: '100% natural nutrient-rich vermicompost for healthy soil.',
      },
      {
        seller: farmer._id,
        sellerName: farmer.name,
        name: 'Hybrid Tomato Seeds (Arka Rakshak)',
        category: 'Seeds',
        price: 450,
        unit: 'packet',
        quantity: 60,
        location: 'Nashik, MH',
        description: 'High-yield disease-resistant F1 hybrid tomato seeds.',
      },
      {
        seller: farmer._id,
        sellerName: farmer.name,
        name: 'Neem Oil Organic Pesticide',
        category: 'Pesticides',
        price: 320,
        unit: 'litre',
        quantity: 80,
        location: 'Jaipur, RJ',
        description: 'Cold-pressed neem oil for eco-friendly pest and aphid control.',
      },
      {
        seller: farmer._id,
        sellerName: farmer.name,
        name: 'Basmati Paddy (1121)',
        category: 'Crops',
        price: 48,
        unit: 'kg',
        quantity: 800,
        location: 'Karnal, HR',
        description: 'Aromatic long-grain 1121 Basmati directly from farm.',
      },
    ]);

    await CropAdvisory.insertMany([
      {
        cropName: 'Wheat (Gehu)',
        season: 'Rabi',
        soilType: 'Well-drained Loamy / Clay Loam (pH 6.0 - 7.5)',
        irrigation: '4-6 irrigations; critical at Crown Root Initiation (21 days) & Flowering.',
        fertilizerSchedule: 'NPK 120:60:40 kg/ha. Apply 50% N + full P & K at sowing; rest N in 2 splits.',
        commonDiseases: [
          {
            name: 'Yellow Rust',
            symptoms: 'Yellow powdery stripes on leaves.',
            remedy: 'Spray Propiconazole 25 EC @ 1 ml/litre water.',
          },
          {
            name: 'Loose Smut',
            symptoms: 'Black powdery mass replacing grain heads.',
            remedy: 'Seed treatment with Carboxin or Carbendazim @ 2g/kg seed.',
          },
        ],
        tips: 'Sow between Nov 1 - Nov 25 for best yield. Avoid waterlogging.',
        authorName: 'Dr. A. K. Verma (ICAR)',
      },
      {
        cropName: 'Rice / Paddy (Dhaan)',
        season: 'Kharif',
        soilType: 'Clayey / Silty Loam with good water retention (pH 5.5 - 7.0)',
        irrigation: 'Maintain 2-5 cm standing water during vegetative phase; drain before harvest.',
        fertilizerSchedule: 'NPK 100:50:50 kg/ha + Zinc Sulphate 25 kg/ha in zinc-deficient soil.',
        commonDiseases: [
          {
            name: 'Blast Disease',
            symptoms: 'Spindle-shaped spots with grey center on leaves.',
            remedy: 'Spray Tricyclazole 75 WP @ 0.6 g/litre water.',
          },
        ],
        tips: 'Adopt SRI (System of Rice Intensification) to save 30% water and boost yield.',
        authorName: 'Krishi Vigyan Kendra',
      },
      {
        cropName: 'Tomato (Tamatar)',
        season: 'All Season',
        soilType: 'Sandy Loam rich in organic matter (pH 6.0 - 7.0)',
        irrigation: 'Drip irrigation every 3-4 days; avoid irregular watering to prevent fruit cracking.',
        fertilizerSchedule: 'FYM 20 tonnes/ha + NPK 100:60:60 kg/ha.',
        commonDiseases: [
          {
            name: 'Early Blight',
            symptoms: 'Dark concentric rings on lower leaves.',
            remedy: 'Spray Mancozeb @ 2.5 g/litre or Copper Oxychloride.',
          },
        ],
        tips: 'Use staking for indeterminate varieties and mulching to retain soil moisture.',
        authorName: 'Dr. Priya Nair',
      },
    ]);

    await Equipment.insertMany([
      {
        owner: farmer._id,
        ownerName: farmer.name,
        name: 'Mahindra 575 DI Tractor (45 HP)',
        type: 'Tractor',
        pricePerDay: 1800,
        location: 'Indore, MP',
        contactPhone: '9876543210',
        description: 'Well-maintained 45 HP tractor available with trolley or cultivator.',
        available: true,
      },
      {
        owner: farmer._id,
        ownerName: farmer.name,
        name: '6-Feet Heavy Duty Rotavator',
        type: 'Rotavator',
        pricePerDay: 900,
        location: 'Dewas, MP',
        contactPhone: '9876543210',
        description: 'Ideal for quick seedbed preparation in single pass.',
        available: true,
      },
      {
        owner: farmer._id,
        ownerName: farmer.name,
        name: 'Battery Operated Knapsack Sprayer (16L)',
        type: 'Sprayer',
        pricePerDay: 250,
        location: 'Ujjain, MP',
        contactPhone: '9876543210',
        description: 'High-pressure double motor sprayer for uniform pesticide application.',
        available: true,
      },
    ]);

    await MandiPrice.insertMany([
      { cropName: 'Wheat (Sharbati)', mandiName: 'Indore Mandi', state: 'Madhya Pradesh', minPrice: 2450, maxPrice: 3100, modalPrice: 2780, trend: 'up' },
      { cropName: 'Soybean', mandiName: 'Ujjain Mandi', state: 'Madhya Pradesh', minPrice: 4300, maxPrice: 4850, modalPrice: 4620, trend: 'up' },
      { cropName: 'Onion', mandiName: 'Lasalgaon Mandi', state: 'Maharashtra', minPrice: 1600, maxPrice: 2400, modalPrice: 2050, trend: 'down' },
      { cropName: 'Tomato', mandiName: 'Kolar Mandi', state: 'Karnataka', minPrice: 1200, maxPrice: 1900, modalPrice: 1550, trend: 'stable' },
      { cropName: 'Basmati Paddy (1121)', mandiName: 'Karnal Mandi', state: 'Haryana', minPrice: 3800, maxPrice: 4450, modalPrice: 4150, trend: 'up' },
      { cropName: 'Mustard (Sarson)', mandiName: 'Alwar Mandi', state: 'Rajasthan', minPrice: 5100, maxPrice: 5650, modalPrice: 5400, trend: 'stable' },
    ]);

    await ForumPost.insertMany([
      {
        author: farmer._id,
        authorName: farmer.name,
        authorRole: 'farmer',
        title: 'Best time for first irrigation in Wheat?',
        category: 'Crop Help',
        content: 'I sowed Sharbati wheat 18 days ago. Should I give first irrigation now or wait till 25 days?',
        replies: [
          {
            user: buyer._id,
            userName: 'Krishi Advisor',
            text: '21 days after sowing (CRI stage) is the most critical and ideal time for the first irrigation.',
          },
        ],
      },
      {
        author: farmer._id,
        authorName: farmer.name,
        authorRole: 'farmer',
        title: 'Whiteflies on Tomato leaves - organic solution?',
        category: 'Pest Control',
        content: 'Seeing small white flies under tomato leaves. Looking for an organic spray before flowering.',
        replies: [
          {
            user: buyer._id,
            userName: 'Suresh Traders',
            text: 'Install yellow sticky traps (10-12 per acre) and spray 3% Neem oil solution in the evening.',
          },
        ],
      },
    ]);

    console.log('Seed data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedData();
