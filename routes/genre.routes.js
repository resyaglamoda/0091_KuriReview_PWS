const express = require("express");

const controller = require("../controller/genre.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    genreIdValidation,
    genreValidation
} = require("../validations/genre.validation");

const router = express.Router();

router.get("/", controller.getAll);

router.get(
    "/:id",
    genreIdValidation,
    validate,
    controller.getById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    genreValidation,
    validate,
    controller.create
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    genreIdValidation,
    genreValidation,
    validate,
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    genreIdValidation,
    validate,
    controller.remove
);

module.exports = router;