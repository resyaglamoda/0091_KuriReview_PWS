const { body, param } = require("express-validator");

const studioIdValidation = [
    param("id")
        .isInt({ min: 1, max: "9223372036854775807" })
        .withMessage("Invalid studio ID")
];

const studioValidation = [
    body("name")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 120 })
        .withMessage("Studio name must contain 1-120 characters")
];

module.exports = {
    studioIdValidation,
    studioValidation
};