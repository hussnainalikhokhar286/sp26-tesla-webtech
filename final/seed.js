require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  { name: 'Model 3', price: 39990, category: 'Vehicles', image: '/public/images/model-3.jpg', description: 'All-electric sedan with a minimalist interior and responsive performance.', stock: 12 },
  { name: 'Model Y', price: 44990, category: 'Vehicles', image: '/public/images/model-y.jpg', description: 'Versatile electric SUV with flexible seating and long-range capability.', stock: 3 },
  { name: 'Model S', price: 74990, category: 'Vehicles', image: '/public/images/model-s.jpg', description: 'Premium electric sedan engineered for exceptional speed and range.', stock: 8 },
  { name: 'Model X', price: 79990, category: 'Vehicles', image: '/public/images/model-x.jpg', description: 'Flagship SUV with Falcon Wing doors and expansive seating.', stock: 0 },
  { name: 'Wall Connector', price: 475, category: 'Charging', image: '/public/images/model-3.jpg', description: 'Fast, convenient home charging for Tesla vehicles.', stock: 25 },
  { name: 'Mobile Connector', price: 230, category: 'Charging', image: '/public/images/model-s.jpg', description: 'Portable charging connector for travel and everyday use.', stock: 2 },
  { name: 'Powerwall', price: 7400, category: 'Energy', image: '/public/images/model-x.jpg', description: 'Integrated home battery for stored solar energy and backup power.', stock: 6 },
  { name: 'Solar Panel Set', price: 4200, category: 'Energy', image: '/public/images/model-y.jpg', description: 'Durable solar panels designed for efficient clean-energy generation.', stock: 15 },
  { name: 'All-Weather Floor Mats', price: 275, category: 'Accessories', image: '/public/images/model-3.jpg', description: 'Custom-fit mats that protect the cabin interior in every season.', stock: 1 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded 9 products');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Unable to seed MongoDB:', error.message);
    process.exit(1);
  }
}

seed();
