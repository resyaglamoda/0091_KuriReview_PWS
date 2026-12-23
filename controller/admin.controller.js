const { Op } = require("sequelize");

const {
    User,
    Anime,
    Genre,
    Studio,
    Review,
    WatchlistItem
} = require("../models");

exports.getDashboard = async (req, res, next) => {
    try {
        const [
            users,
            anime,
            genres,
            studios,
            reviews,
            watchlist
        ] = await Promise.all([
            User.count({ where: { role: "USER" } }),
            Anime.count(),
            Genre.count(),
            Studio.count(),
            Review.count(),
            WatchlistItem.count()
        ]);

        res.json({
            success: true,
            data: {
                total_users: users,
                total_anime: anime,
                total_genres: genres,
                total_studios: studios,
                total_reviews: reviews,
                total_watchlist: watchlist
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getUsers = async (req, res, next) => {
    try {
        const where = { role: "USER" };

        if (req.query.search) {
            where[Op.or] = [
                {
                    name: {
                        [Op.iLike]: `%${req.query.search}%`
                    }
                },
                {
                    email: {
                        [Op.iLike]: `%${req.query.search}%`
                    }
                }
            ];
        }

        const users = await User.findAll({
            where,
            order: [["created_at", "DESC"]]
        });

        res.json({
            success: true,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

exports.updateUserStatus = async (req, res, next) => {
    try {
        const user = await User.findOne({
            where: {
                user_id: req.params.id,
                role: "USER"
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const data = {
            is_active: req.body.is_active
        };

        if (!req.body.is_active) {
            data.refresh_token_hash = null;
        }

        await user.update(data);

        res.json({
            success: true,
            message: "User status updated successfully",
            data: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role,
                is_active: user.is_active
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getReviews = async (req, res, next) => {
    try {
        const where = {};

        if (req.query.status) {
            where.status = req.query.status;
        }

        const reviews = await Review.findAll({
            where,
            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["user_id", "name"]
                },
                {
                    model: Anime,
                    as: "anime"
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

exports.moderateReview = async (req, res, next) => {
    try {
        const review = await Review.findByPk(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        await review.update({
            status: req.body.status
        });

        res.json({
            success: true,
            message: "Review status updated successfully",
            data: review
        });
    } catch (error) {
        next(error);
    }
};