const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Anime = sequelize.define(
    "Anime",
    {
        anime_id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        genre_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        studio_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },

        title: {
            type: DataTypes.STRING(200),
            allowNull: false,
            validate: {
                notEmpty: true,
                len: [1, 200]
            }
        },

        synopsis: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        season_year: {
            type: DataTypes.SMALLINT,
            allowNull: true,
            validate: {
                isInt: true,
                min: 1900,
                max: 32767
            }
        },

        airing_status: {
            type: DataTypes.STRING(30),
            allowNull: false,
            validate: {
                notEmpty: true,
                len: [1, 30]
            }
        },

        poster_path: {
            type: DataTypes.STRING(500),
            allowNull: true
        }
    },
    {
        tableName: "anime",
        schema: "public",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Anime;