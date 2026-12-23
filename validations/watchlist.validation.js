const { body, param, query } = require("express-validator");

const maxId = "9223372036854775807";

const statuses = [
    "PLAN_TO_WATCH",
    "WATCHING",
    "COMPLETED"
];

const watchlistIdValidation = [
    param("id").isInt({ min: 1, max: maxId })
];

const createWatchlistValidation = [
    body("anime_id")
        .isInt({ min: 1, max: maxId }),

    body("watch_status")
        .optional()
        .isIn(statuses)
        .withMessage("Invalid watch status")
];

const updateWatchlistValidation = [
    body("watch_status")
        .isIn(statuses)
        .withMessage("Invalid watch status")
];

const watchlistQueryValidation = [
    query("watch_status")
        .optional()
        .isIn(statuses),

    query("search")
        .optional()
        .isString()
        .isLength({ max: 200 })
];

module.exports = {
    watchlistIdValidation,
    createWatchlistValidation,
    updateWatchlistValidation,
    watchlistQueryValidation
};