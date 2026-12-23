const express = require("express");

const controller = require("../controller/anime.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    animeIdValidation,
    animeValidation,
    animeQueryValidation
} = require("../validations/anime.validation");

const router = express.Router();

router.get(
    "/",
    animeQueryValidation,
    validate,
    controller.getAll
);

router.get(
    "/:id",
    animeIdValidation,
    validate,
    controller.getById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    animeValidation,
    validate,
    controller.create
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    animeIdValidation,
    animeValidation,
    validate,
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    animeIdValidation,
    validate,
    controller.remove
);

module.exports = router;