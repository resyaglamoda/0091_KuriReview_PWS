const express = require("express");

const controller = require("../controller/studio.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    studioIdValidation,
    studioValidation
} = require("../validations/studio.validation");

const router = express.Router();

router.get("/", controller.getAll);

router.get(
    "/:id",
    studioIdValidation,
    validate,
    controller.getById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    studioValidation,
    validate,
    controller.create
);

router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    studioIdValidation,
    studioValidation,
    validate,
    controller.update
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    studioIdValidation,
    validate,
    controller.remove
);

module.exports = router;