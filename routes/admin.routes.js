const express = require("express");

const controller = require("../controller/admin.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");

const {
    adminIdValidation,
    userStatusValidation,
    reviewStatusValidation,
    adminUserQueryValidation,
    adminReviewQueryValidation
} = require("../validations/admin.validation");

const router = express.Router();

router.use(authenticate, authorize("ADMIN"));

router.get("/dashboard", controller.getDashboard);

router.get(
    "/users",
    adminUserQueryValidation,
    validate,
    controller.getUsers
);

router.patch(
    "/users/:id/status",
    adminIdValidation,
    userStatusValidation,
    validate,
    controller.updateUserStatus
);

router.get(
    "/reviews",
    adminReviewQueryValidation,
    validate,
    controller.getReviews
);

router.patch(
    "/reviews/:id/status",
    adminIdValidation,
    reviewStatusValidation,
    validate,
    controller.moderateReview
);

module.exports = router;