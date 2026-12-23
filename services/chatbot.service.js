const { Anime, Genre, Studio } = require("../models");

const genreKeywords = {
    action: ["action", "aksi", "pertarungan", "battle"],
    romance: ["romance", "romantis", "cinta"],
    comedy: ["comedy", "komedi", "lucu"],
    drama: ["drama", "sedih", "menangis"],
    fantasy: ["fantasy", "fantasi", "sihir"],
    horror: ["horror", "horor", "seram"],
    adventure: ["adventure", "petualangan"],
    mystery: ["mystery", "misteri"],
    sports: ["sports", "olahraga", "voli"],
    thriller: ["thriller", "menegangkan"],
    "sci-fi": ["sci-fi", "science fiction", "teknologi"],
    "slice of life": ["slice of life", "kehidupan", "santai"],
    supernatural: ["supernatural", "gaib"],
    psychological: ["psychological", "psikologi"]
};

async function getRecommendation(message) {
    const input = message.toLowerCase();

    const requestedGenres = Object.entries(genreKeywords)
        .filter(([genre, keywords]) =>
            keywords.some(keyword => input.includes(keyword))
        )
        .map(([genre]) => genre);

    const anime = await Anime.findAll({
        include: [
            { model: Genre, as: "genre" },
            { model: Studio, as: "studio" }
        ]
    });

    const results = anime.map(item => {
        let score = 0;

        const title = item.title.toLowerCase();
        const genre = item.genre?.name?.toLowerCase() || "";
        const synopsis = item.synopsis?.toLowerCase() || "";

        if (input.includes(title)) {
            score += 10;
        }

        for (const requested of requestedGenres) {
            if (genre.includes(requested)) {
                score += 5;
            }

            if (synopsis.includes(requested)) {
                score += 2;
            }
        }

        return { item, score };
    });

    const matched = results
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(result => result.item);

    if (!matched.length) {
        return {
            reply: "Halo! Aku KuriAI. Coba minta rekomendasi anime action, romance, comedy, drama, atau genre lainnya.",
            recommendations: []
        };
    }

    return {
        reply: `Aku menemukan ${matched.length} anime yang sesuai dengan permintaanmu!`,
        recommendations: matched.map(item => ({
            anime_id: item.anime_id,
            title: item.title,
            genre: item.genre?.name || null,
            studio: item.studio?.name || null,
            season_year: item.season_year,
            synopsis: item.synopsis,
            poster_path: item.poster_path
        }))
    };
}

module.exports = {
    getRecommendation
};