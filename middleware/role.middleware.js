
// ============================================
// ROLE-BASED AUTHORIZATION
// ============================================

function authorize(...allowedRoles) {
    return (req, res, next) => {

        // CHECK AUTHENTICATION

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication is required"
            });
        }

        // CHECK USER ROLE

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Insufficient permissions"
            });
        }

        return next();
    };
}

module.exports = authorize;
