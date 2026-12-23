const { Op } = require("sequelize");
const { Studio } = require("../models");

// ============================================
// GET ALL STUDIOS AND SEARCH
// ============================================

exports.getAll = async (req, res, next) => {
    try {
        const where = {};

        if (req.query.search) {
            where.name = {
                [Op.iLike]: `%${req.query.search}%`
            };
        }

        const studios = await Studio.findAll({
            where,
            order: [["name", "ASC"]]
        });

        return res.status(200).json({
            success: true,
            message: "Studios retrieved successfully",
            data: studios
        });
    } catch (error) {
        next(error);
    }
};

// ============================================
// GET STUDIO BY ID
// ============================================

exports.getById = async (req, res, next) => {
    try {
        const studio = await Studio.findByPk(req.params.id);

        if (!studio) {
            return res.status(404).json({
                success: false,
                message: "Studio not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: studio
        });
    } catch (error) {
        next(error);
    }
};

// ============================================
// CREATE STUDIO
// ============================================

exports.create = async (req, res, next) => {
    try {
        const studio = await Studio.create({
            name: req.body.name
        });

        return res.status(201).json({
            success: true,
            message: "Studio created successfully",
            data: studio
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Studio already exists"
            });
        }

        next(error);
    }
};

// ============================================
// UPDATE STUDIO
// ============================================

exports.update = async (req, res, next) => {
    try {
        const studio = await Studio.findByPk(req.params.id);

        if (!studio) {
            return res.status(404).json({
                success: false,
                message: "Studio not found"
            });
        }

        await studio.update({
            name: req.body.name
        });

        return res.status(200).json({
            success: true,
            message: "Studio updated successfully",
            data: studio
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Studio already exists"
            });
        }

        next(error);
    }
};

// ============================================
// DELETE STUDIO
// ============================================

exports.remove = async (req, res, next) => {
    try {
        const studio = await Studio.findByPk(req.params.id);

        if (!studio) {
            return res.status(404).json({
                success: false,
                message: "Studio not found"
            });
        }

        await studio.destroy();

        return res.status(200).json({
            success: true,
            message: "Studio deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};