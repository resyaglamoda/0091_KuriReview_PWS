const { Op } = require("sequelize");
const { Genre, Anime } = require("../models");

// ============================================
// GET ALL GENRES AND SEARCH
// ============================================

exports.getAll = async (req, res, next) => {
    try {
        const where = {};

        if (req.query.search) {
            where.name = {
                [Op.iLike]: `%${req.query.search}%`
            };
        }

        const genres = await Genre.findAll({
            where,
            order: [["name", "ASC"]]
        });

        return res.status(200).json({
            success: true,
            message: "Genres retrieved successfully",
            data: genres
        });
    } catch (error) {
        next(error);
    }
};

// ============================================
// GET GENRE BY ID
// ============================================

exports.getById = async (req, res, next) => {
    try {
        const genre = await Genre.findByPk(req.params.id);

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: "Genre not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: genre
        });
    } catch (error) {
        next(error);
    }
};

// ============================================
// CREATE GENRE
// ============================================

exports.create = async (req, res, next) => {
    try {
        const { name, description } = req.body;

        const genre = await Genre.create({
            name,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Genre created successfully",
            data: genre
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Genre already exists"
            });
        }

        next(error);
    }
};

// ============================================
// UPDATE GENRE
// ============================================

exports.update = async (req, res, next) => {
    try {
        const genre = await Genre.findByPk(req.params.id);

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: "Genre not found"
            });
        }

        const { name, description } = req.body;

        await genre.update({
            name,
            description
        });

        return res.status(200).json({
            success: true,
            message: "Genre updated successfully",
            data: genre
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Genre already exists"
            });
        }

        next(error);
    }
};

// ============================================
// DELETE GENRE
// ============================================

exports.remove = async (req, res, next) => {
    try {
        const genre = await Genre.findByPk(req.params.id);

        if (!genre) {
            return res.status(404).json({
                success: false,
                message: "Genre not found"
            });
        }

        const totalAnime = await Anime.count({
            where: {
                genre_id: genre.genre_id
            }
        });

        if (totalAnime > 0) {
            return res.status(409).json({
                success: false,
                message: "Genre is still used by anime"
            });
        }

        await genre.destroy();

        return res.status(200).json({
            success: true,
            message: "Genre deleted successfully"
        });
    } catch (error) {
        if (error.name === "SequelizeForeignKeyConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Genre is still used by anime"
            });
        }

        next(error);
    }
};