const { body, param, query } = require("express-validator");

const maxId = "9223372036854775807";

const reviewIdValidation = [
    param("id").isInt({ min: 1, max: maxId })
];

const ratingValidation = [
    body("rating")
        .isInt({ min: 1, max: 10 })
        .withMessage("Rating must be between 1 and 10"),

    body("review_text")
        .optional({ values: "null" })
        .isString()
        .trim()
        .isLength({ max: 5000 })
];

const createReviewValidation = [
    body("anime_id")
        .isInt({ min: 1, max: maxId }),

    ...ratingValidation
];

const reviewQueryValidation = [
    query("anime_id")
        .optional()
        .isInt({ min: 1, max: maxId }),

    query("search")
        .optional()
        .isString()
        .isLength({ max: 200 })
];

module.exports = {
    reviewIdValidation,
    ratingValidation,
    createReviewValidation,
    reviewQueryValidation
};