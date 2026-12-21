const mongoose = require("mongoose");

// Only http/https links are allowed, so nobody can store a "javascript:" link.
const URL_REGEX = /^https?:\/\/\S+$/i;
const HEX_REGEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const SOCIAL_TYPES = [
  "telegram",
  "linkedin",
  "tiktok",
  "x",
  "instagram",
  "facebook",
  "youtube",
  "whatsapp",
];

const socialSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, enum: SOCIAL_TYPES },
    label: { type: String, trim: true, maxlength: 40 },
    url: {
      type: String,
      required: true,
      trim: true,
      match: [URL_REGEX, "Social link must start with http:// or https://"],
    },
  },
  { _id: false },
);

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    // The slug is the card's address: yourdomain.com/zerihun
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must use lowercase letters, numbers and hyphens only",
      ],
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
      maxlength: [100, "Role cannot exceed 100 characters"],
    },
    organization: {
      type: String,
      required: [true, "Organization is required"],
      trim: true,
      maxlength: [100, "Organization cannot exceed 100 characters"],
    },
    branch: { type: String, trim: true, maxlength: 100 },
    location: { type: String, trim: true, maxlength: 150 },
    bio: {
      type: String,
      trim: true,
      maxlength: [300, "Bio cannot exceed 300 characters"],
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email is not valid"],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9+\s()-]{7,20}$/, "Phone number is not valid"],
    },
    website: {
      type: String,
      trim: true,
      match: [URL_REGEX, "Website must start with http:// or https://"],
    },
    // Either a file in the Next.js public folder ("/zerihun.jpg") or a full link.
    photo: {
      type: String,
      trim: true,
      match: [
        /^(\/|https?:\/\/)\S+$/i,
        "Photo must be a /path or an http(s) link",
      ],
    },

    socials: { type: [socialSchema], default: [] },

    // Per-client colors, so every client can have their own brand look.
    theme: {
      brand: {
        type: String,
        trim: true,
        match: [HEX_REGEX, "Brand color must be a hex color"],
      },
      accent: {
        type: String,
        trim: true,
        match: [HEX_REGEX, "Accent color must be a hex color"],
      },
    },

    isActive: { type: Boolean, default: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Profile", profileSchema);
