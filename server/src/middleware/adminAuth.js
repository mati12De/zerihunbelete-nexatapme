const crypto = require("crypto");

function safeEqual(actual, expected) {
  const actualBuffer = Buffer.from(actual);
  const expectedBuffer = Buffer.from(expected);

  if (actualBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(actualBuffer, expectedBuffer);
}

function adminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_KEY;

  if (!configuredKey) {
    return res.status(503).json({
      message: "Admin API is not configured",
    });
  }

  const providedKey = req.get("x-admin-key");
  if (!providedKey || !safeEqual(providedKey, configuredKey)) {
    return res.status(401).json({
      message: "Invalid admin key",
    });
  }

  return next();
}

module.exports = adminAuth;
