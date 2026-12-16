const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Studio = sequelize.define(
    "Studio",
    {
        studio_id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING(120),
            allowNull: false,
            unique: true,
            validate: {
                notEmpty: true,
                len: [1, 120]
            }
        }
    },
    {
        tableName: "studios",
        schema: "public",
        timestamps: false
    }
);

module.exports = Studio;