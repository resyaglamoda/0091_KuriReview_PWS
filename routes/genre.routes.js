const express = require("express");
const { query } = require("express-validator");

const controller = require("../controller/genre.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    genreIdValidation,
    genreValidation
} = require("../validations/genre.validation");

const router = express.Router();

// GET ALL GENRES AND SEARCH

router.get(
    "/",
    query("search")
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ max: 80 }),
    validate,
    controller.getAll
);

// GET GENRE BY ID

router.get(
    "/:id",
    genreIdValidation,
    validate,
    controller.getById
);

// CREATE GENRE

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    genreValidation,
    validate,
    controller.create
);

// UPDATE GENRE

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    genreIdValidation,
    genreValidation,
    validate,
    controller.update
);

// DELETE GENRE

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    genreIdValidation,
    validate,
    controller.remove
);

module.exports = router;