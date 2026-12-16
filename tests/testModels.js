const sequelize = require("../config/database");

const Genre = require("../models/genre.model");
const Studio = require("../models/studio.model");

const testModels = async () => {
    try {
        await sequelize.authenticate();

        console.log("================================");
        console.log("KuriReview PWS - Model Testing");
        console.log("================================");

        await Genre.findAll({ limit: 1 });
        const genreCount = await Genre.count();

        console.log("Genre Model: SUCCESS");
        console.log("Total genres:", genreCount);

        await Studio.findAll({ limit: 1 });
        const studioCount = await Studio.count();

        console.log("Studio Model: SUCCESS");
        console.log("Total studios:", studioCount);

        console.log("================================");
        console.log("ALL MODELS PASSED");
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