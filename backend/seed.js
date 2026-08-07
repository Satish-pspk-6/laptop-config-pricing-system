// One-time seed script for demo/video purposes.
// Run with: node seed.js
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Component from "./models/Component.js";

dotenv.config();

const components = [
  { category: "Processor", name: "Intel Core i5-1335U", brand: "Intel", currentPrice: 18000, specs: { cores: 10, baseClock: "1.3GHz" } },
  { category: "Processor", name: "Intel Core i7-13700H", brand: "Intel", currentPrice: 28000, specs: { cores: 14, baseClock: "2.4GHz" } },
  { category: "RAM", name: "8GB DDR4", brand: "Kingston", currentPrice: 2500, specs: { size: "8GB", type: "DDR4" } },
  { category: "RAM", name: "16GB DDR5", brand: "Corsair", currentPrice: 5500, specs: { size: "16GB", type: "DDR5" } },
  { category: "Storage", name: "512GB NVMe SSD", brand: "Samsung", currentPrice: 4000, specs: { size: "512GB", type: "NVMe" } },
  { category: "Storage", name: "1TB NVMe SSD", brand: "Samsung", currentPrice: 7000, specs: { size: "1TB", type: "NVMe" } },
  { category: "GraphicsCard", name: "Integrated Iris Xe", brand: "Intel", currentPrice: 0, specs: {} },
  { category: "GraphicsCard", name: "RTX 4050 6GB", brand: "NVIDIA", currentPrice: 15000, specs: { vram: "6GB" } },
  { category: "Display", name: '14" FHD IPS', brand: "Generic", currentPrice: 3500, specs: { size: "14 inch", resolution: "1920x1080" } },
  { category: "Display", name: '15.6" QHD OLED', brand: "Generic", currentPrice: 9000, specs: { size: "15.6 inch", resolution: "2560x1440" } },
  { category: "Battery", name: "50Wh Li-ion", brand: "Generic", currentPrice: 2000, specs: { capacity: "50Wh" } },
  { category: "Battery", name: "70Wh Li-ion", brand: "Generic", currentPrice: 3200, specs: { capacity: "70Wh" } },
  { category: "Keyboard", name: "Standard Backlit", brand: "Generic", currentPrice: 1000, specs: {} },
  { category: "Keyboard", name: "RGB Mechanical", brand: "Generic", currentPrice: 3500, specs: {} },
  { category: "OS", name: "Windows 11 Home", brand: "Microsoft", currentPrice: 6000, specs: {} },
  { category: "OS", name: "Ubuntu 24.04 LTS", brand: "Canonical", currentPrice: 0, specs: {} },
];

const run = async () => {
  await connectDB();

  await User.deleteMany({ email: { $in: ["admin@demo.com", "sales@demo.com"] } });
  await User.create([
    { name: "Admin User", email: "admin@demo.com", password: "admin123", role: "admin" },
    { name: "Sales Executive", email: "sales@demo.com", password: "sales123", role: "sales_exec" },
  ]);

  await Component.deleteMany({});
  await Component.insertMany(components);

  console.log("Seed complete.");
  console.log("Admin login:  admin@demo.com / admin123");
  console.log("Sales login:  sales@demo.com / sales123");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
