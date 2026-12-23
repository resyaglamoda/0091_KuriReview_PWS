
const authService = require("../services/auth.service");

// ============================================
// AUTH ERROR HANDLER
// ============================================

function handleError(error, res, next) {
    if ([400, 401, 403, 404, 409].includes(error.status)) {
        return res.status(error.status).json({
            success: false,
            message: error.message
        });
    }

    return next(error);
}

// ============================================
// REGISTER
// ============================================

async function register(req, res, next) {
    try {
        const user = await authService.register(req.body);

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data: user
        });
    } catch (error) {
        return handleError(error, res, next);
    }
}

// ============================================
// LOGIN
// ============================================

async function login(req, res, next) {
    try {
        const result = await authService.login(req.body);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    } catch (error) {
        return handleError(error, res, next);
    }
}

// ============================================
// REFRESH TOKEN
// ============================================

async function refresh(req, res, next) {
    try {
        const result = await authService.refresh(
            req.body.refresh_token
        );

        return res.status(200).json({
            success: true,
            message: "Token refreshed successfully",
            data: result
        });
    } catch (error) {
        return handleError(error, res, next);
    }
}

// ============================================
// LOGOUT
// ============================================

async function logout(req, res, next) {
    try {
        await authService.logout(req.user.user_id);

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });
    } catch (error) {
        return handleError(error, res, next);
    }
}

// ============================================
// GET CURRENT USER
// ============================================

async function getMe(req, res, next) {
    try {
        const user = await authService.getMe(
            req.user.user_id
        );

        return res.status(200).json({
            success: true,
            message: "User profile retrieved successfully",
            data: user
        });
    } catch (error) {
        return handleError(error, res, next);
    }
}

// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    register,
    login,
    refresh,
    logout,
    getMe
};
