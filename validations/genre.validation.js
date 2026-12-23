const { body, param } = require("express-validator");

const genreIdValidation = [
    param("id")
        .isInt({ min: 1, max: "9223372036854775807" })
        .withMessage("Invalid genre ID")
];

const genreValidation = [
    body("name")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 80 })
        .withMessage("Genre name must contain 1-80 characters"),

    body("description")
        .optional({ nullable: true })
        .isString()
        .withMessage("Description must be a string")
];

module.exports = {
    genreIdValidation,
    genreValidation
};