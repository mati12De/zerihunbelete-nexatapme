// Run once with: node src/seed.js
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Profile = require("./models/profile");

const zerihun = {
  name: "Zerihun Belete",
  slug: "zerihun",
  role: "Branch Manager",
  organization: "Abay Bank",
  branch: "Yeka Abado Branch",
  location: "Yeka Abado, Addis Ababa",
  bio: "Leading customer service and banking operations at Abay Bank's Yeka Abado Branch with a focus on trust, care, and results.",
  email: "beletezerihun08@gmail.com",
  phone: "0911494025",
  website: "https://www.abaybanksc.com",
  photo: "/zerihun.jpg",
  socials: [
    { type: "telegram", label: "Telegram", url: "https://t.me/Justmezer" },
    {
      type: "x",
      label: "X",
      url: "https://x.com/BeleteZerihunB1",
    },
    {
      type: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/share/1LFJqz9Ycq/",
    },
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/251911494025?s=t",
    },
    {
      type: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/z.beyene?lqvp=ZXoyY3k1YzlsYnMy",
    },
  ],
  theme: { brand: "#004461", accent: "#d9a84e" },
};

(async () => {
  try {
    await connectDB();
    const saved = await Profile.findOneAndUpdate(
      { slug: zerihun.slug },
      zerihun,
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );
    console.log(`Seeded profile: /${saved.slug}`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
