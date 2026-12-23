const express = require("express");

const controller = require("../controller/watchlist.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    watchlistIdValidation,
    createWatchlistValidation,
    updateWatchlistValidation,
    watchlistQueryValidation
} = require("../validations/watchlist.validation");

const router = express.Router();

router.use(authenticate, authorize("USER"));

router.get(
    "/",
    watchlistQueryValidation,
    validate,
    controller.getAll
);

router.get(
    "/:id",
    watchlistIdValidation,
    validate,
    controller.getById
);

router.post(
    "/",
    createWatchlistValidation,
    validate,
    controller.create
);

router.put(
    "/:id",
    watchlistIdValidation,
    updateWatchlistValidation,
    validate,
    controller.update
);

router.delete(
    "/:id",
    watchlistIdValidation,
    validate,
    controller.remove
);

module.exports = router;