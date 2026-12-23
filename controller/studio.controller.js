const { Studio } = require("../models");

exports.getAll = async (req, res, next) => {
    try {
        const studios = await Studio.findAll({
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