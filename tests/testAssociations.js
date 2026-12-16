const {
    sequelize,
    Genre,
    Studio,
    Anime,
    User,
    Review,
    WatchlistItem
} = require("../models");

const testAssociations = async () => {
    try {
        await sequelize.authenticate();

        console.log("================================");
        console.log("KuriReview PWS - Association Test");
        console.log("================================");

        // Genre - Anime
        await Genre.findAll({
            include: [{
                model: Anime,
                as: "anime"
            }],
            limit: 1
        });

        console.log("Genre - Anime: SUCCESS");

        // Studio - Anime
        await Studio.findAll({
            include: [{
                model: Anime,
                as: "anime"
            }],
            limit: 1
        });

        console.log("Studio - Anime: SUCCESS");

        // Anime - Genre and Studio
        await Anime.findAll({
            include: [
                {
                    model: Genre,
                    as: "genre"
                },
                {
                    model: Studio,
                    as: "studio"
                }
            ],
            limit: 1
        });

        console.log("Anime - Genre - Studio: SUCCESS");

        // User - Review
        await User.findAll({
            include: [{
                model: Review,
                as: "reviews"
            }],
            limit: 1
        });

        console.log("User - Review: SUCCESS");

        // Anime - Review
        await Anime.findAll({
            include: [{
                model: Review,
                as: "reviews"
            }],
            limit: 1
        });

        console.log("Anime - Review: SUCCESS");

        // User - Watchlist
        await User.findAll({
            include: [{
                model: WatchlistItem,
                as: "watchlist"
            }],
            limit: 1
        });

        console.log("User - Watchlist: SUCCESS");

        // Anime - Watchlist
        await Anime.findAll({
            include: [{
                model: WatchlistItem,
                as: "watchlist"
            }],
            limit: 1
        });

        console.log("Anime - Watchlist: SUCCESS");

        console.log("================================");
        console.log("ALL ASSOCIATION QUERIES PASSED");
        console.log("================================");

    } catch (error) {
        console.error("Association testing failed:");
        console.error(error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
};

testAssociations();