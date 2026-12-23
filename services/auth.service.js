
require("dotenv").config({ quiet: true });

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { User } = require("../models");

// ============================================
// JWT CONFIGURATION
// ============================================

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

const ACCESS_EXPIRES =
    process.env.JWT_ACCESS_EXPIRES_IN || "15m";

const REFRESH_EXPIRES =
    process.env.JWT_REFRESH_EXPIRES_IN || "7d";

const SALT_ROUNDS = Number(
    process.env.BCRYPT_SALT_ROUNDS || 12
);

if (
    !ACCESS_SECRET ||
    !REFRESH_SECRET ||
    ACCESS_SECRET === REFRESH_SECRET
) {
    throw new Error("Invalid JWT secret configuration");
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
}

function sanitizeUser(user) {
    return {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_active: user.is_active,
        created_at: user.created_at,
        updated_at: user.updated_at
    };
}

function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

// ============================================
// GENERATE ACCESS TOKEN
// ============================================

function generateAccessToken(user) {
    return jwt.sign(
        {
            sub: String(user.user_id),
            role: user.role,
            type: "access"
        },
        ACCESS_SECRET,
        {
            algorithm: "HS256",
            expiresIn: ACCESS_EXPIRES,
            jwtid: crypto.randomUUID()
        }
    );
}

// ============================================
// GENERATE REFRESH TOKEN
// ============================================

function generateRefreshToken(user) {
    return jwt.sign(
        {
            sub: String(user.user_id),
            type: "refresh"
        },
        REFRESH_SECRET,
        {
            algorithm: "HS256",
            expiresIn: REFRESH_EXPIRES,
            jwtid: crypto.randomUUID()
        }
    );
}

function generateTokens(user) {
    return {
        access_token: generateAccessToken(user),
        refresh_token: generateRefreshToken(user),
        token_type: "Bearer"
    };
}

// ============================================
// REGISTER
// ============================================

async function register(data) {
    const { name, email, password } = data;

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        where: { email: normalizedEmail }
    });

    if (existingUser) {
        throw createError(
            "Email is already registered",
            409
        );
    }

    const passwordHash = await bcrypt.hash(
        password,
        SALT_ROUNDS
    );

    let user;

    try {
        user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password_hash: passwordHash,
            role: "USER",
            is_active: true
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            throw createError(
                "Email is already registered",
                409
            );
        }

        throw error;
    }

    return sanitizeUser(user);
}

// ============================================
// LOGIN
// ============================================

async function login(data) {
    const { email, password } = data;

    const user = await User.unscoped().findOne({
        where: {
            email: email.trim().toLowerCase()
        }
    });

    if (!user) {
        throw createError(
            "Invalid email or password",
            401
        );
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!validPassword) {
        throw createError(
            "Invalid email or password",
            401
        );
    }

    if (!user.is_active) {
        throw createError(
            "Account is inactive",
            403
        );
    }

    const tokens = generateTokens(user);

    await user.update({
        refresh_token_hash: hashToken(
            tokens.refresh_token
        )
    });

    return {
        user: sanitizeUser(user),
        ...tokens
    };
}

// ============================================
// REFRESH TOKEN
// ============================================

async function refresh(refreshToken) {
    let decoded;

    try {
        decoded = jwt.verify(
            refreshToken,
            REFRESH_SECRET,
            { algorithms: ["HS256"] }
        );
    } catch (error) {
        throw createError(
            "Invalid or expired refresh token",
            401
        );
    }

    if (
        decoded.type !== "refresh" ||
        typeof decoded.sub !== "string"
    ) {
        throw createError(
            "Invalid token type",
            401
        );
    }

    const user = await User.unscoped().findByPk(
        decoded.sub
    );

    if (!user || !user.is_active) {
        throw createError(
            "Invalid or inactive account",
            401
        );
    }

    const oldHash = hashToken(refreshToken);

    if (
        !user.refresh_token_hash ||
        user.refresh_token_hash !== oldHash
    ) {
        throw createError(
            "Refresh token is no longer valid",
            401
        );
    }

    const tokens = generateTokens(user);

    const [updatedRows] = await User.unscoped().update(
        {
            refresh_token_hash: hashToken(
                tokens.refresh_token
            )
        },
        {
            where: {
                user_id: user.user_id,
                refresh_token_hash: oldHash,
                is_active: true
            }
        }
    );

    if (updatedRows !== 1) {
        throw createError(
            "Refresh token is no longer valid",
            401
        );
    }

    return {
        user: sanitizeUser(user),
        ...tokens
    };
}

// ============================================
// LOGOUT
// ============================================

async function logout(userId) {
    await User.update(
        {
            refresh_token_hash: null
        },
        {
            where: {
                user_id: userId
            }
        }
    );

    return true;
}

// ============================================
// GET CURRENT USER
// ============================================

async function getMe(userId) {
    const user = await User.findByPk(userId);

    if (!user) {
        throw createError(
            "User not found",
            404
        );
    }

    if (!user.is_active) {
        throw createError(
            "Account is inactive",
            403
        );
    }

    return sanitizeUser(user);
}

// ============================================
// EXPORT SERVICES
// ============================================

module.exports = {
    register,
    login,
    refresh,
    logout,
    getMe
};
