const sequelize = require("../config/database");

const Genre = require("../models/genre.model");
const Studio = require("../models/studio.model");
const Anime = require("../models/anime.model");
const User = require("../models/user.model");
const Review = require("../models/review.model");
const WatchlistItem = require("../models/watchlist.model");

const testModels = async () => {
    try {
        await sequelize.authenticate();

        console.log("================================");
        console.log("KuriReview PWS - Model Testing");
        console.log("================================");

        // Test Genre
        await Genre.findAll({ limit: 1 });
        console.log("Genre Model: SUCCESS");
        console.log("Total genres:", await Genre.count());

        // Test Studio
        await Studio.findAll({ limit: 1 });
        console.log("Studio Model: SUCCESS");
        console.log("Total studios:", await Studio.count());

        // Test Anime
        await Anime.findAll({ limit: 1 });
        console.log("Anime Model: SUCCESS");
        console.log("Total anime:", await Anime.count());

        // Test User
        await User.unscoped().findAll({ limit: 1 });
        console.log("User Model: SUCCESS");
        console.log("Total users:", await User.count());

        // Test Review
        await Review.findAll({ limit: 1 });
        console.log("Review Model: SUCCESS");
        console.log("Total reviews:", await Review.count());

        // Test Watchlist
        await WatchlistItem.findAll({ limit: 1 });
        console.log("Watchlist Model: SUCCESS");
        console.log(
            "Total watchlist items:",
            await WatchlistItem.count()
        );

        console.log("================================");
        console.log("ALL 6 MODELS PASSED");
        console.log("================================");

    } catch (error) {
        console.error("Model testing failed:");
        console.error(error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
};

testModels();