const { body, param, query } = require("express-validator");

const maxId = "9223372036854775807";

const animeIdValidation = [
    param("id")
        .isInt({ min: 1, max: maxId })
        .withMessage("Invalid anime ID")
];

const animeValidation = [
    body("title")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 200 }),

    body("genre_id")
        .isInt({ min: 1, max: maxId }),

    body("studio_id")
        .optional({ nullable: true })
        .isInt({ min: 1, max: maxId }),

    body("synopsis")
        .optional({ nullable: true })
        .isString(),

    body("season_year")
        .optional({ nullable: true })
        .isInt({ min: 1900, max: 32767 }),

    body("airing_status")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 30 }),

    body("poster_path")
        .optional({ nullable: true })
        .isString()
        .isLength({ max: 500 })
];

const animeQueryValidation = [
    query("page")
        .optional()
        .isInt({ min: 1, max: 100000 }),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 }),

    query("search")
        .optional()
        .isString()
        .isLength({ max: 200 }),

    query("genre_id")
        .optional()
        .isInt({ min: 1, max: maxId }),

    query("studio_id")
        .optional()
        .isInt({ min: 1, max: maxId }),

    query("season_year")
        .optional()
        .isInt({ min: 1900, max: 32767 }),

    query("airing_status")
        .optional()
        .isString()
        .isLength({ max: 30 })
];

module.exports = {
    animeIdValidation,
    animeValidation,
    animeQueryValidation
};