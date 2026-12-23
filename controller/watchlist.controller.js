const { Op } = require("sequelize");

const {
    WatchlistItem,
    Anime,
    Genre,
    Studio
} = require("../models");

exports.getAll = async (req, res, next) => {
    try {
        const where = {
            user_id: req.user.user_id
        };

        if (req.query.watch_status) {
            where.watch_status = req.query.watch_status;
        }

        const animeWhere = {};

        if (req.query.search) {
            animeWhere.title = {
                [Op.iLike]: `%${req.query.search}%`
            };
        }

        const watchlist = await WatchlistItem.findAll({
            where,
            include: [{
                model: Anime,
                as: "anime",
                where: animeWhere,
                include: [
                    { model: Genre, as: "genre" },
                    { model: Studio, as: "studio" }
                ]
            }],
            order: [["created_at", "DESC"]]
        });

        res.json({
            success: true,
            data: watchlist
        });
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const item = await WatchlistItem.findOne({
            where: {
                watchlist_item_id: req.params.id,
                user_id: req.user.user_id
            },
            include: [{
                model: Anime,
                as: "anime"
            }]
        });

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Watchlist item not found"
            });
        }

        res.json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
    try {
        const anime = await Anime.findByPk(req.body.anime_id);

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        const item = await WatchlistItem.create({
            user_id: req.user.user_id,
            anime_id: req.body.anime_id,
            watch_status: req.body.watch_status || "PLAN_TO_WATCH"
        });

        res.status(201).json({
            success: true,
            message: "Anime added to watchlist",
            data: item
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "Anime already exists in watchlist"
            });
        }

        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const item = await WatchlistItem.findOne({
            where: {
                watchlist_item_id: req.params.id,
                user_id: req.user.user_id
            }
        });

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Watchlist item not found"
            });
        }

        await item.update({
            watch_status: req.body.watch_status
        });

        res.json({
            success: true,
            message: "Watchlist updated successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

exports.remove = async (req, res, next) => {
    try {
        const item = await WatchlistItem.findOne({
            where: {
                watchlist_item_id: req.params.id,
                user_id: req.user.user_id
            }
        });

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Watchlist item not found"
            });
        }

        await item.destroy();

        res.json({
            success: true,
            message: "Anime removed from watchlist"
        });
    } catch (error) {
        next(error);
    }
};