const {
    sequelize,
    Genre,
    Studio
} = require("../models");

// ============================================
// DATASET GENRES
// ============================================

const genres = [
    {
        name: "Action",
        description: "Anime dengan pertarungan dan aksi yang intens."
    },
    {
        name: "Adventure",
        description: "Anime tentang perjalanan, petualangan, dan eksplorasi."
    },
    {
        name: "Comedy",
        description: "Anime yang mengutamakan humor dan hiburan."
    },
    {
        name: "Drama",
        description: "Anime dengan konflik emosional dan kehidupan karakter."
    },
    {
        name: "Fantasy",
        description: "Anime dengan dunia fantasi, sihir, dan makhluk magis."
    },
    {
        name: "Horror",
        description: "Anime dengan unsur ketakutan dan suasana menyeramkan."
    },
    {
        name: "Mystery",
        description: "Anime tentang misteri, penyelidikan, dan teka-teki."
    },
    {
        name: "Romance",
        description: "Anime tentang hubungan dan kisah percintaan."
    },
    {
        name: "Sci-Fi",
        description: "Anime dengan unsur teknologi dan ilmu pengetahuan fiksi."
    },
    {
        name: "Slice of Life",
        description: "Anime yang menggambarkan kehidupan sehari-hari."
    },
    {
        name: "Sports",
        description: "Anime tentang olahraga dan kompetisi."
    },
    {
        name: "Supernatural",
        description: "Anime dengan fenomena dan kekuatan supranatural."
    },
    {
        name: "Thriller",
        description: "Anime dengan ketegangan dan konflik yang mendebarkan."
    },
    {
        name: "Music",
        description: "Anime yang berfokus pada musik dan perjalanan musisi."
    },
    {
        name: "Psychological",
        description: "Anime yang mengeksplorasi pikiran dan psikologi karakter."
    }
];

// ============================================
// DATASET STUDIOS
// ============================================

const studios = [
    "Studio Ghibli",
    "Toei Animation",
    "Pierrot",
    "Madhouse",
    "Bones",
    "Kyoto Animation",
    "Production I.G",
    "A-1 Pictures",
    "MAPPA",
    "Ufotable",
    "WIT Studio",
    "CloverWorks",
    "Sunrise",
    "J.C.Staff",
    "White Fox"
];

// ============================================
// SEED DATABASE
// ============================================

const seedCatalog = async () => {
    try {
        await sequelize.authenticate();

        // Memastikan seeder menggunakan database PWS
        const [rows] = await sequelize.query(
            "SELECT current_database() AS name"
        );

        const isLocal =
            rows[0].name === "kurireview_pws" &&
            ["localhost", "127.0.0.1"].includes(process.env.DB_HOST);

        const isSupabase =
            rows[0].name === "postgres" &&
            process.env.DB_HOST === "aws-1-eu-west-1.pooler.supabase.com" &&
            process.env.DB_USER === "postgres.wvxiorbjfkgontyczxmk" &&
            process.env.DB_SSL === "true";

        if (!isLocal && !isSupabase) {
            throw new Error(
                "Seeder hanya boleh dijalankan pada database KuriReview yang diizinkan"
            );
        }

        console.log("================================");
        console.log("KuriReview PWS - Catalog Seeder");
        console.log("================================");

        let insertedGenres = 0;
        let insertedStudios = 0;

        await sequelize.transaction(async (transaction) => {

            // Insert genres
            for (const genre of genres) {
                const [, created] = await Genre.findOrCreate({
                    where: {
                        name: genre.name
                    },
                    defaults: {
                        description: genre.description
                    },
                    transaction
                });

                if (created) {
                    insertedGenres++;
                }
            }

            // Insert studios
            for (const studioName of studios) {
                const [, created] = await Studio.findOrCreate({
                    where: {
                        name: studioName
                    },
                    transaction
                });

                if (created) {
                    insertedStudios++;
                }
            }
        });

        console.log("New genres:", insertedGenres);
        console.log("New studios:", insertedStudios);

        console.log("--------------------------------");
        console.log("Total genres:", await Genre.count());
        console.log("Total studios:", await Studio.count());
        console.log("--------------------------------");

        console.log("CATALOG SEEDING SUCCESSFUL");
        console.log("================================");

    } catch (error) {
        console.error("Catalog seeding failed:");
        console.error(error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
};

seedCatalog();