const express = require("express");
const { query } = require("express-validator");

const controller = require("../controller/studio.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    studioIdValidation,
    studioValidation
} = require("../validations/studio.validation");

const router = express.Router();

// GET ALL STUDIOS AND SEARCH

router.get(
    "/",
    query("search")
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ max: 120 }),
    validate,
    controller.getAll
);

// GET STUDIO BY ID

router.get(
    "/:id",
    studioIdValidation,
    validate,
    controller.getById
);

// CREATE STUDIO

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    studioValidation,
    validate,
    controller.create
);

// UPDATE STUDIO

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    studioIdValidation,
    studioValidation,
    validate,
    controller.update
);

// DELETE STUDIO

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    studioIdValidation,
    validate,
    controller.remove
);

module.exports = router;