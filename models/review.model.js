const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Review = sequelize.define(
    "Review",
    {
        review_id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        user_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        anime_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        rating: {
            type: DataTypes.SMALLINT,
            allowNull: false,
            validate: {
                isInt: true,
                min: 1,
                max: 10
            }
        },

        review_text: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        status: {
            type: DataTypes.STRING(6),
            allowNull: false,
            defaultValue: "ACTIVE",
            validate: {
                isIn: [["ACTIVE", "HIDDEN"]]
            }
        }
    },
    {
        tableName: "reviews",
        schema: "public",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",

        indexes: [
            {
                name: "unique_user_anime_review",
                unique: true,
                fields: ["user_id", "anime_id"]
            }
        ]
    }
);

module.exports = Review;