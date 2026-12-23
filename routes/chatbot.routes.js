const express = require("express");
const { body } = require("express-validator");
const { rateLimit } = require("express-rate-limit");

const controller = require("../controller/chatbot.controller");
const authenticate = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");

const router = express.Router();

const chatbotLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many chatbot requests"
    }
});

router.post(
    "/",
    authenticate,
    chatbotLimiter,
    body("message")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 500 })
        .withMessage("Message must contain 1-500 characters"),
    validate,
    controller.chat
);

module.exports = router;