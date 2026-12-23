const express = require("express");

const controller = require("../controller/review.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    reviewIdValidation,
    ratingValidation,
    createReviewValidation,
    reviewQueryValidation
} = require("../validations/review.validation");

const router = express.Router();

router.get(
    "/",
    reviewQueryValidation,
    validate,
    controller.getAll
);

router.get(
    "/me",
    authenticate,
    authorize("USER"),
    controller.getMine
);

router.get(
    "/rating/:id",
    reviewIdValidation,
    validate,
    controller.getRating
);

router.get(
    "/:id",
    reviewIdValidation,
    validate,
    controller.getById
);

router.post(
    "/",
    authenticate,
    authorize("USER"),
    createReviewValidation,
    validate,
    controller.create
);

router.put(
    "/:id",
    authenticate,
    authorize("USER"),
    reviewIdValidation,
    ratingValidation,
    validate,
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("USER"),
    reviewIdValidation,
    validate,
    controller.remove
);

module.exports = router;