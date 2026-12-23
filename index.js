require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const { sequelize } = require("./models");

const authRoutes = require("./routes/auth.routes");
const genreRoutes = require("./routes/genre.routes");
const studioRoutes = require("./routes/studio.routes");
const animeRoutes = require("./routes/anime.routes");

const app = express();

const PORT = process.env.PORT || 3000;

// MIDDLEWARE
app.disable("x-powered-by");

app.use(helmet());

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

// ROOT ENDPOINT
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to KuriReview REST API",
        version: "1.0.0"
    });
});

// HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "KuriReview API is running",
        status: "healthy",
        timestamp: new Date().toISOString()
    });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/studios", studioRoutes);
app.use("/api/anime", animeRoutes);

// NOT FOUND HANDLER
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found"
    });
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
    console.error(err.message);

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

    const status = err.status >= 400 && err.status < 600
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