
const { body } = require("express-validator");

// ============================================
// REGISTER VALIDATION
// ============================================

const registerValidation = [
    body("name")
        .isString()
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 1, max: 100 })
        .withMessage("Name must not exceed 100 characters"),

    body("email")
        .isString()
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email format")
        .isLength({ max: 150 })
        .withMessage("Email must not exceed 150 characters")
        .toLowerCase(),

    body("password")
        .isString()
        .bail()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters")
        .custom((value) => {
            if (Buffer.byteLength(value, "utf8") > 72) {
                throw new Error("Password must not exceed 72 bytes");
            }
            return true;
        }),

    body("role")
        .not()
        .exists()
        .withMessage("Role cannot be assigned during registration")
];

// ============================================
// LOGIN VALIDATION
// ============================================

const loginValidation = [
    body("email")
        .isString()
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email format")
        .toLowerCase(),

    body("password")
        .isString()
        .bail()
        .notEmpty()
        .withMessage("Password is required")
        .custom((value) => {
            if (Buffer.byteLength(value, "utf8") > 72) {
                throw new Error("Invalid password");
            }
            return true;
        })
];

// ============================================
// REFRESH TOKEN VALIDATION
// ============================================

const refreshValidation = [
    body("refresh_token")
        .isString()
        .bail()
        .notEmpty()
        .withMessage("Refresh token is required")
        .isJWT()
        .withMessage("Invalid refresh token format")
];

// ============================================
// EXPORT VALIDATIONS
// ============================================

module.exports = {
    registerValidation,
    loginValidation,
    refreshValidation
};
