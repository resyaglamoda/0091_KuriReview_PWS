const { body, param, query } = require("express-validator");

const adminIdValidation = [
    param("id").isInt({
        min: 1,
        max: "9223372036854775807"
    })
];

const userStatusValidation = [
    body("is_active")
        .custom(value => typeof value === "boolean")
        .withMessage("is_active must be a boolean")
];

const reviewStatusValidation = [
    body("status")
        .isIn(["ACTIVE", "HIDDEN"])
        .withMessage("Invalid review status")
];

const adminUserQueryValidation = [
    query("search")
        .optional()
        .isString()
        .isLength({ max: 150 })
];

const adminReviewQueryValidation = [
    query("status")
        .optional()
        .isIn(["ACTIVE", "HIDDEN"])
];

module.exports = {
    adminIdValidation,
    userStatusValidation,
    reviewStatusValidation,
    adminUserQueryValidation,
    adminReviewQueryValidation
};