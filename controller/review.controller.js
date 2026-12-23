const { Op } = require("sequelize");
const { Review, Anime, User } = require("../models");

const includeAnime = {
    model: Anime,
    as: "anime"
};

exports.getAll = async (req, res, next) => {
    try {
        const where = { status: "ACTIVE" };

        if (req.query.anime_id) {
            where.anime_id = req.query.anime_id;
        }

        if (req.query.search) {
            where.review_text = {
                [Op.iLike]: `%${req.query.search}%`
            };
        }

        const reviews = await Review.findAll({
            where,
            include: [
                includeAnime,
                {
                    model: User,
                    as: "user",
                    attributes: ["user_id", "name"]
                }
            ],
            order: [["created_at", "DESC"]]
        });

        res.json({
            success: true,
            data: reviews
        });
    } catch (error) {
        next(error);
    }
};

exports.getMine = async (req, res, next) => {
    try {
        const reviews = await Review.findAll({
            where: {
                user_id: req.user.user_id
            },
            include: [includeAnime],
            order: [["created_at", "DESC"]]
        });

        res.json({
            success: true,
            data: reviews
        });
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const review = await Review.findOne({
            where: {
                review_id: req.params.id,
                status: "ACTIVE"
            },
            include: [
                includeAnime,
                {
                    model: User,
                    as: "user",
                    attributes: ["user_id", "name"]
                }
            ]
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        res.json({
            success: true,
            data: review
        });
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
    try {
        const { anime_id, rating, review_text } = req.body;

        const anime = await Anime.findByPk(anime_id);

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        const review = await Review.create({
            user_id: req.user.user_id,
            anime_id,
            rating,
            review_text,
            status: "ACTIVE"
        });

        res.status(201).json({
            success: true,
            message: "Review created successfully",
            data: review
        });
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                success: false,
                message: "You have already reviewed this anime"
            });
        }

        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        const review = await Review.findOne({
            where: {
                review_id: req.params.id,
                user_id: req.user.user_id
            }
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        await review.update({
            rating: req.body.rating,
            review_text: req.body.review_text
        });

        res.json({
            success: true,
            message: "Review updated successfully",
            data: review
        });
    } catch (error) {
        next(error);
    }
};

exports.remove = async (req, res, next) => {
    try {
        const review = await Review.findOne({
            where: {
                review_id: req.params.id,
                user_id: req.user.user_id
            }
        });

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        await review.destroy();

        res.json({
            success: true,
            message: "Review deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

exports.getRating = async (req, res, next) => {
    try {
        const anime = await Anime.findByPk(req.params.id);

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        const reviews = await Review.findAll({
            where: {
                anime_id: req.params.id,
                status: "ACTIVE"
            },
            attributes: ["rating"]
        });

        const total = reviews.length;

        const average = total
            ? reviews.reduce(
                (sum, item) => sum + Number(item.rating),
                0
            ) / total
            : 0;

        res.json({
            success: true,
            data: {
                anime_id: anime.anime_id,
                title: anime.title,
                average_rating: Number(average.toFixed(2)),
                total_reviews: total
            }
        });
    } catch (error) {
        next(error);
    }
};