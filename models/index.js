const sequelize = require("../config/database");

const Genre = require("./genre.model");
const Studio = require("./studio.model");
const Anime = require("./anime.model");
const User = require("./user.model");
const Review = require("./review.model");
const WatchlistItem = require("./watchlist.model");

// ============================================
// GENRE - ANIME
// ============================================

Genre.hasMany(Anime, {
    foreignKey: "genre_id",
    as: "anime",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
});

Anime.belongsTo(Genre, {
    foreignKey: "genre_id",
    as: "genre",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
});

// ============================================
// STUDIO - ANIME
// ============================================

Studio.hasMany(Anime, {
    foreignKey: "studio_id",
    as: "anime",
    onDelete: "SET NULL",
    onUpdate: "NO ACTION"
});

Anime.belongsTo(Studio, {
    foreignKey: "studio_id",
    as: "studio",
    onDelete: "SET NULL",
    onUpdate: "NO ACTION"
});

// ============================================
// USER - REVIEW
// ============================================

User.hasMany(Review, {
    foreignKey: "user_id",
    as: "reviews",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

Review.belongsTo(User, {
    foreignKey: "user_id",
    as: "user",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

// ============================================
// ANIME - REVIEW
// ============================================

Anime.hasMany(Review, {
    foreignKey: "anime_id",
    as: "reviews",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

Review.belongsTo(Anime, {
    foreignKey: "anime_id",
    as: "anime",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

// ============================================
// USER - WATCHLIST
// ============================================

User.hasMany(WatchlistItem, {
    foreignKey: "user_id",
    as: "watchlist",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

WatchlistItem.belongsTo(User, {
    foreignKey: "user_id",
    as: "user",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

// ============================================
// ANIME - WATCHLIST
// ============================================

Anime.hasMany(WatchlistItem, {
    foreignKey: "anime_id",
    as: "watchlist",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

WatchlistItem.belongsTo(Anime, {
    foreignKey: "anime_id",
    as: "anime",
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
});

// ============================================
// EXPORT ALL MODELS
// ============================================

module.exports = {
    sequelize,
    Genre,
    Studio,
    Anime,
    User,
    Review,
    WatchlistItem
};