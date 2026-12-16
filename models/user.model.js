const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define(
    "User",
    {
        user_id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                notEmpty: true,
                len: [1, 100]
            }
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
                notEmpty: true
            }
        },

        password_hash: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        role: {
            type: DataTypes.STRING(5),
            allowNull: false,
            defaultValue: "USER",
            validate: {
                isIn: [["ADMIN", "USER"]]
            }
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },

        refresh_token_hash: {
            type: DataTypes.STRING(64),
            allowNull: true
        }
    },
    {
        tableName: "users",
        schema: "public",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",

        defaultScope: {
            attributes: {
                exclude: [
                    "password_hash",
                    "refresh_token_hash"
                ]
            }
        }
    }
);

module.exports = User;