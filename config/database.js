require("dotenv").config({ quiet: true });

const { Sequelize } = require("sequelize");
const pg = require("pg");

const sslEnabled = process.env.DB_SSL === "true";

const sslOptions = {
    require: true,
    rejectUnauthorized: true
};

if (sslEnabled && process.env.DB_SSL_CA_BASE64) {
    sslOptions.ca = Buffer.from(
        process.env.DB_SSL_CA_BASE64,
        "base64"
    ).toString("utf8");
}

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 5432),
        dialect: "postgres",
        dialectModule: pg,
        logging: false,

        dialectOptions: sslEnabled
            ? { ssl: sslOptions }
            : {},

        pool: {
            max: process.env.VERCEL === "1" ? 2 : 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

module.exports = sequelize;