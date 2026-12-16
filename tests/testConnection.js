const sequelize = require("../config/database");

const testConnection = async () => {
    try {
        await sequelize.authenticate();

        console.log("================================");
        console.log("KuriReview PWS Database");
        console.log("PostgreSQL connected successfully!");
        console.log("Sequelize ORM is ready!");
        console.log("================================");

    } catch (error) {
        console.error("Database connection failed:");
        console.error(error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
};

testConnection();