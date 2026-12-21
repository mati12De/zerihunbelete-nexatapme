const Profile = require("../models/profile");

// Fields an API caller may set. Anything else in the request body is ignored.
const WRITABLE_FIELDS = [
  "name",
  "slug",
  "role",
  "organization",
  "branch",
  "location",
  "bio",
  "email",
  "phone",
  "website",
  "photo",
  "socials",
  "theme",
  "isActive",
];

// What the public card page is allowed to see.
const PUBLIC_SELECT = "-__v -isActive -views -createdAt -updatedAt";

function pickWritable(body = {}) {
  const data = {};
  for (const key of WRITABLE_FIELDS) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
}

// ---- vCard (the .vcf contact file) ----------------------------------------

function esc(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function buildVCard(p) {
  const parts = p.name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts.pop() : "";
  const first = parts.join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(p.name)}`,
  ];

  if (p.organization) {
    lines.push(
      `ORG:${esc(p.organization)}${p.branch ? ";" + esc(p.branch) : ""}`,
    );
  }
  if (p.role) lines.push(`TITLE:${esc(p.role)}`);
  if (p.phone) lines.push(`TEL;TYPE=CELL:${esc(p.phone)}`);
  if (p.email) lines.push(`EMAIL;TYPE=INTERNET:${esc(p.email)}`);
  if (p.location) lines.push(`ADR;TYPE=WORK:;;${esc(p.location)};;;;`);
  if (p.website) lines.push(`URL:${p.website}`);
  // Social links are saved as extra URLs, which both iPhone and Android keep.
  (p.socials || []).forEach((s) => lines.push(`URL:${s.url}`));

  lines.push("END:VCARD");
  return lines.join("\r\n");
}

// ---- Public routes --------------------------------------------------------

// GET /api/profiles/:slug  -> the data for one card page
exports.getProfileBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();

    // $inc adds 1 to "views" in the same database call (counts every page load).
    const profile = await Profile.findOneAndUpdate(
      { slug, isActive: true },
      { $inc: { views: 1 } },
      { new: true },
    )
      .select(PUBLIC_SELECT)
      .lean();

    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (err) {
    next(err);
  }
};

// GET /api/profiles/:slug/vcard  -> downloads the contact file
exports.getVCard = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    const profile = await Profile.findOne({ slug, isActive: true }).lean();
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.setHeader("Content-Type", "text/vcard; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${profile.slug}.vcf"`,
    );
    res.send(buildVCard(profile));
  } catch (err) {
    next(err);
  }
};

// ---- Admin routes (need the x-admin-key header) -----------------------------

// GET /api/profiles  -> list of all clients, with tap counts
exports.listProfiles = async (req, res, next) => {
  try {
    const profiles = await Profile.find()
      .sort({ createdAt: -1 })
      .select("name slug role organization isActive views createdAt")
      .lean();
    res.json(profiles);
  } catch (err) {
    next(err);
  }
};

// POST /api/profiles  -> add a new client
exports.createProfile = async (req, res, next) => {
  try {
    const profile = await Profile.create(pickWritable(req.body));
    res.status(201).json(profile);
  } catch (err) {
    next(err);
  }
};

// PUT /api/profiles/:slug  -> edit a client
exports.updateProfile = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    const data = pickWritable(req.body);

    // The slug is printed on the card, so it can never change after creation.
    delete data.slug;

    const profile = await Profile.findOneAndUpdate(
      { slug },
      { $set: data },
      { new: true, runValidators: true },
    ).select("-__v");

    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/profiles/:slug  -> switches the card off (data is kept)
exports.deleteProfile = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    const profile = await Profile.findOneAndUpdate(
      { slug },
      { isActive: false },
      { new: true },
    );

    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json({ message: `Profile "${slug}" deactivated` });
  } catch (err) {
    next(err);
  }
};
