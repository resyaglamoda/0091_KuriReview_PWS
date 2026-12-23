const { Op } = require("sequelize");

const {
    Anime,
    Genre,
    Studio
} = require("../models");

const includeRelations = [
    {
        model: Genre,
        as: "genre"
    },
    {
        model: Studio,
        as: "studio"
    }
];

function getAnimePayload(body) {
    const allowedFields = [
        "title",
        "synopsis",
        "genre_id",
        "studio_id",
        "season_year",
        "airing_status",
        "poster_path"
    ];

    return Object.fromEntries(
        allowedFields
            .filter(field => body[field] !== undefined)
            .map(field => [field, body[field]])
    );
}

async function checkRelations(data) {
    if (data.genre_id !== undefined) {
        const genre = await Genre.findByPk(data.genre_id);

        if (!genre) return "Genre not found";
    }

    if (data.studio_id !== undefined && data.studio_id !== null) {
        const studio = await Studio.findByPk(data.studio_id);

        if (!studio) return "Studio not found";
    }

    return null;
}

// GET ALL ANIME
exports.getAll = async (req, res, next) => {
    try {
        const {
            search,
            genre_id,
            studio_id,
            season_year,
            airing_status
        } = req.query;

        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 20);
        const offset = (page - 1) * limit;

        const where = {};

        if (search) {
            where.title = {
                [Op.iLike]: `%${search}%`
            };
        }

        if (genre_id) where.genre_id = genre_id;
        if (studio_id) where.studio_id = studio_id;
        if (season_year) where.season_year = season_year;
        if (airing_status) where.airing_status = airing_status;

        const result = await Anime.findAndCountAll({
            where,
            include: includeRelations,
            limit,
            offset,
            order: [
                ["title", "ASC"],
                ["anime_id", "ASC"]
            ]
        });

        return res.status(200).json({
            success: true,
            message: "Anime retrieved successfully",
            data: result.rows,
            pagination: {
                page,
                limit,
                total: result.count,
                total_pages: Math.ceil(result.count / limit)
            }
        });
    } catch (error) {
        next(error);
    }
};

// GET ANIME DETAIL
exports.getById = async (req, res, next) => {
    try {
        const anime = await Anime.findByPk(req.params.id, {
            include: includeRelations
        });

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: anime
        });
    } catch (error) {
        next(error);
    }
};

// CREATE ANIME
exports.create = async (req, res, next) => {
    try {
        const data = getAnimePayload(req.body);

        const relationError = await checkRelations(data);

        if (relationError) {
            return res.status(404).json({
                success: false,
                message: relationError
            });
        }

        const anime = await Anime.create(data);

        return res.status(201).json({
            success: true,
            message: "Anime created successfully",
            data: anime
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE ANIME
exports.update = async (req, res, next) => {
    try {
        const anime = await Anime.findByPk(req.params.id);

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        const data = getAnimePayload(req.body);
        const relationError = await checkRelations(data);

        if (relationError) {
            return res.status(404).json({
                success: false,
                message: relationError
            });
        }

        await anime.update(data);

        return res.status(200).json({
            success: true,
            message: "Anime updated successfully",
            data: anime
        });
    } catch (error) {
        next(error);
    }
};

// DELETE ANIME
exports.remove = async (req, res, next) => {
    try {
        const anime = await Anime.findByPk(req.params.id);

        if (!anime) {
            return res.status(404).json({
                success: false,
                message: "Anime not found"
            });
        }

        await anime.destroy();

        return res.status(200).json({
            success: true,
            message: "Anime deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};