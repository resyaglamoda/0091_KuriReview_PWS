const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Genre = sequelize.define(
    "Genre",
    {
        genre_id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING(80),
            allowNull: false,
            unique: true,
            validate: {
                notEmpty: true,
                len: [1, 80]
            }
        },

        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    },
    {
        tableName: "genres",
        schema: "public",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Genre;