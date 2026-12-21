const express = require("express");
const controller = require("../controllers/profileController");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

// Admin only
router.get("/", adminAuth, controller.listProfiles);
router.post("/", adminAuth, controller.createProfile);

// Public
router.get("/:slug/vcard", controller.getVCard);
router.get("/:slug", controller.getProfileBySlug);

// Admin only
router.put("/:slug", adminAuth, controller.updateProfile);
router.delete("/:slug", adminAuth, controller.deleteProfile);

module.exports = router;
