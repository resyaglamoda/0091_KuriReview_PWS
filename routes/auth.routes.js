
const express = require("express");
const { rateLimit } = require("express-rate-limit");

const authController = require("../controller/auth.controller");

const authenticate = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");

const {
    registerValidation,
    loginValidation,
    refreshValidation
} = require("../validations/auth.validation");

const router = express.Router();

// ============================================
// RATE LIMIT CONFIGURATION
// ============================================

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    skipSuccessfulRequests: true,

    message: {
        success: false,
        message: "Too many authentication attempts. Please try again later."
    }
});

const refreshLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: "draft-7",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many token refresh requests"
    }
});

// ============================================
// REGISTER
// ============================================

router.post(
    "/register",
    authLimiter,
    registerValidation,
    validate,
    authController.register
);

// ============================================
// LOGIN
// ============================================

router.post(
    "/login",
    authLimiter,
    loginValidation,
    validate,
    authController.login
);

// ============================================
// REFRESH TOKEN
// ============================================

router.post(
    "/refresh",
    refreshLimiter,
    refreshValidation,
    validate,
    authController.refresh
);

// ============================================
// LOGOUT
// ============================================

router.post(
    "/logout",
    authenticate,
    authController.logout
);

// ============================================
// CURRENT USER PROFILE
// ============================================

router.get(
    "/me",
    authenticate,
    authController.getMe
);

// ============================================
// EXPORT ROUTER
// ============================================

module.exports = router;
