const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const WatchlistItem = sequelize.define(
    "WatchlistItem",
    {
        watchlist_item_id: {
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

        watch_status: {
            type: DataTypes.STRING(13),
            allowNull: false,
            defaultValue: "PLAN_TO_WATCH",
            validate: {
                isIn: [[
                    "PLAN_TO_WATCH",
                    "WATCHING",
                    "COMPLETED"
                ]]
            }
        }
    },
    {
        tableName: "watchlist_items",
        schema: "public",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",

        indexes: [
            {
                name: "unique_user_anime_watchlist",
                unique: true,
                fields: ["user_id", "anime_id"]
            }
        ]
    }
);

module.exports = WatchlistItem;