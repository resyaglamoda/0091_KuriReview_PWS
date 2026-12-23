
require("dotenv").config({ quiet: true });

const jwt = require("jsonwebtoken");
const { User } = require("../models");

// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================

async function authenticate(req, res, next) {
    const authorization = req.headers.authorization;

    // CHECK AUTHORIZATION HEADER

    if (!authorization) {
        return res.status(401).json({
            success: false,
            message: "Access token is required"
        });
    }

    const parts = authorization.trim().split(/\s+/);

    if (
        parts.length !== 2 ||
        parts[0].toLowerCase() !== "bearer" ||
        !parts[1]
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format"
        });
    }

    const token = parts[1];

    let decoded;

    // VERIFY ACCESS TOKEN

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET,
            {
                algorithms: ["HS256"]
            }
        );
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.name === "TokenExpiredError"
                ? "Access token has expired"
                : "Invalid access token"
        });
    }

    // CHECK TOKEN TYPE

    if (
        decoded.type !== "access" ||
        typeof decoded.sub !== "string" ||
        !/^[1-9]\d*$/.test(decoded.sub)
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid token payload"
        });
    }

    // CHECK USER IN DATABASE

    try {
        const user = await User.findByPk(decoded.sub);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found"
            });
        }

        if (!user.is_active) {
            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            });
        }

        // ATTACH AUTHENTICATED USER

        req.user = {
            user_id: user.user_id,
            name: user.name,
            email: user.email,
            role: user.role,
            is_active: user.is_active
        };

        return next();

    } catch (error) {
        return next(error);
    }
}

module.exports = authenticate;
