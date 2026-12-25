require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const { sequelize } = require("./models");

const authRoutes = require("./routes/auth.routes");
const genreRoutes = require("./routes/genre.routes");
const studioRoutes = require("./routes/studio.routes");
const animeRoutes = require("./routes/anime.routes");
const reviewRoutes = require("./routes/review.routes");
const watchlistRoutes = require("./routes/watchlist.routes");
const adminRoutes = require("./routes/admin.routes");
const chatbotRoutes = require("./routes/chatbot.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

if (process.env.VERCEL === "1") {
    app.set("trust proxy", 1);
}

const defaultHelmet = helmet();

const swaggerHelmet = helmet({
    contentSecurityPolicy: {
        directives: {
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:"]
        }
    }
});

app.use((req, res, next) => {
    if (
        req.path === "/api-docs" ||
        req.path.startsWith("/api-docs/")
    ) {
        return swaggerHelmet(req, res, next);
    }

    return defaultHelmet(req, res, next);
});

app.use(cors({
    origin: false
}));

app.use(express.json({
    limit: "100kb"
}));

app.use(express.urlencoded({
    extended: true,
    limit: "100kb"
}));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to KuriReview REST API",
        version: "1.0.0"
    });
});

app.get("/api/health", async (req, res) => {
    try {
        await sequelize.authenticate();

        res.json({
            success: true,
            message: "KuriReview API is running",
            status: "healthy",
            database: "connected",
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(503).json({
            success: false,
            status: "unhealthy",
            database: "disconnected"
        });
    }
});

// ============================================
// SWAGGER API DOCUMENTATION
// ============================================

app.get("/api-docs.json", (req, res) => {
    res.json(swaggerSpec);
});

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        customSiteTitle: "KuriReview API Documentation",

        customCss: `
            .swagger-ui .topbar {
                display: none;
            }

            .swagger-ui .info .title {
                color: #4338ca;
            }

            .swagger-ui .opblock {
                border-radius: 8px;
            }
        `,

        swaggerOptions: {
            persistAuthorization: false,
            docExpansion: "none",
            filter: true,
            displayRequestDuration: true,
            defaultModelsExpandDepth: 1
        }
    })
);

// API ROUTES

app.use("/api/auth", authRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/studios", studioRoutes);
app.use("/api/anime", animeRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chatbot", chatbotRoutes);

// NOT FOUND HANDLER

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found"
    });
});

// GLOBAL ERROR HANDLER

app.use((err, req, res, next) => {
    console.error(err.name, err.message);

    if (res.headersSent) {
        return next(err);
    }

    if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
            success: false,
            message: "Data already exists"
        });
    }

    if (err.name === "SequelizeValidationError") {
        return res.status(400).json({
            success: false,
            message: "Database validation failed"
        });
    }

    if (err.name === "SequelizeForeignKeyConstraintError") {
        return res.status(409).json({
            success: false,
            message: "Related data constraint violation"
        });
    }

    const status = Number.isInteger(err.status)
        && err.status >= 400
        && err.status < 600
        ? err.status
        : 500;

    res.status(status).json({
        success: false,
        message: status === 400
            ? "Invalid request"
            : status === 413
                ? "Request body too large"
                : "An error occurred while processing the request"
    });
});

// START SERVER

async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("================================");
        console.log("PostgreSQL connection successful");

        app.listen(PORT, () => {
            console.log("KuriReview REST API");
            console.log(`Server running on port ${PORT}`);
            console.log(`URL: http://localhost:${PORT}`);
            console.log("================================");
        });
    } catch (error) {
        console.error("Failed to start KuriReview API");
        console.error(error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = app;