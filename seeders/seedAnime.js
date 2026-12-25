const {
    sequelize,
    Anime,
    Genre,
    Studio
} = require("../models");

// ============================================
// DATASET 50 ANIME
// Judul, Genre, Studio, Tahun, Status, Sinopsis
// ============================================

const animeData = [
    [
        "Fullmetal Alchemist: Brotherhood",
        "Action", "Bones", 2009, "FINISHED",
        "Dua bersaudara mencari cara mengembalikan tubuh mereka setelah eksperimen alkimia yang gagal."
    ],
    [
        "Death Note",
        "Psychological", "Madhouse", 2006, "FINISHED",
        "Seorang pelajar menemukan buku misterius yang memiliki kekuatan untuk mengakhiri kehidupan seseorang."
    ],
    [
        "Attack on Titan",
        "Action", "WIT Studio", 2013, "FINISHED",
        "Manusia berjuang mempertahankan kehidupan dari ancaman makhluk raksasa bernama Titan."
    ],
    [
        "Demon Slayer",
        "Action", "Ufotable", 2019, "FINISHED",
        "Tanjiro berusaha menyelamatkan adiknya yang berubah menjadi iblis."
    ],
    [
        "Jujutsu Kaisen",
        "Supernatural", "MAPPA", 2020, "FINISHED",
        "Yuji Itadori memasuki dunia penyihir untuk menghadapi berbagai kutukan berbahaya."
    ],
    [
        "One Punch Man",
        "Action", "Madhouse", 2015, "FINISHED",
        "Seorang pahlawan berkekuatan luar biasa mencari lawan yang mampu memberikan tantangan."
    ],
    [
        "Hunter x Hunter",
        "Adventure", "Madhouse", 2011, "FINISHED",
        "Gon memulai perjalanan menjadi Hunter untuk menemukan ayahnya."
    ],
    [
        "Naruto",
        "Action", "Pierrot", 2002, "FINISHED",
        "Seorang ninja muda berjuang mendapatkan pengakuan dan mewujudkan impiannya menjadi Hokage."
    ],
    [
        "Naruto Shippuden",
        "Action", "Pierrot", 2007, "FINISHED",
        "Naruto melanjutkan perjalanan sebagai ninja sambil menghadapi ancaman organisasi Akatsuki."
    ],
    [
        "Bleach",
        "Supernatural", "Pierrot", 2004, "FINISHED",
        "Ichigo memperoleh kekuatan Shinigami dan melindungi manusia dari roh berbahaya."
    ],
    [
        "One Piece",
        "Adventure", "Toei Animation", 1999, "AIRING",
        "Luffy dan kelompok bajak lautnya menjelajahi lautan untuk mencari harta karun legendaris."
    ],
    [
        "Tokyo Ghoul",
        "Horror", "Pierrot", 2014, "FINISHED",
        "Kaneki harus menjalani kehidupan baru setelah berubah menjadi manusia setengah ghoul."
    ],
    [
        "Sword Art Online",
        "Fantasy", "A-1 Pictures", 2012, "FINISHED",
        "Para pemain terjebak dalam permainan virtual dan harus berjuang untuk keluar."
    ],
    [
        "No Game No Life",
        "Fantasy", "Madhouse", 2014, "FINISHED",
        "Dua saudara ahli permainan memasuki dunia yang menyelesaikan konflik melalui pertandingan."
    ],
    [
        "Steins;Gate",
        "Sci-Fi", "White Fox", 2011, "FINISHED",
        "Sekelompok teman menemukan teknologi yang memungkinkan mereka memengaruhi masa lalu."
    ],
    [
        "Re:Zero",
        "Fantasy", "White Fox", 2016, "FINISHED",
        "Subaru terdampar di dunia lain dan memiliki kemampuan kembali setelah kematian."
    ],
    [
        "Fate/Zero",
        "Fantasy", "Ufotable", 2011, "FINISHED",
        "Para penyihir dan pahlawan legendaris bersaing dalam perang memperebutkan Holy Grail."
    ],
    [
        "Fate/stay night: Unlimited Blade Works",
        "Action", "Ufotable", 2014, "FINISHED",
        "Seorang pelajar terlibat dalam pertarungan para Master dan Servant."
    ],
    [
        "Haikyuu!!",
        "Sports", "Production I.G", 2014, "FINISHED",
        "Hinata berusaha menjadi pemain bola voli hebat meskipun memiliki tubuh yang pendek."
    ],
    [
        "Haikyuu!! Second Season",
        "Sports", "Production I.G", 2015, "FINISHED",
        "Tim Karasuno meningkatkan kemampuan mereka untuk menghadapi kompetisi berikutnya."
    ],
    [
        "Haikyuu!! Third Season",
        "Sports", "Production I.G", 2016, "FINISHED",
        "Karasuno menghadapi pertandingan penting melawan tim Shiratorizawa."
    ],
    [
        "My Hero Academia",
        "Action", "Bones", 2016, "FINISHED",
        "Izuku Midoriya berusaha menjadi pahlawan di dunia yang dipenuhi kekuatan super."
    ],
    [
        "My Hero Academia Season 2",
        "Action", "Bones", 2017, "FINISHED",
        "Para siswa akademi pahlawan menghadapi kompetisi dan tantangan baru."
    ],
    [
        "Mob Psycho 100",
        "Supernatural", "Bones", 2016, "FINISHED",
        "Seorang remaja berkekuatan psikis mencoba menjalani kehidupan normal."
    ],
    [
        "Mob Psycho 100 II",
        "Supernatural", "Bones", 2019, "FINISHED",
        "Mob menghadapi perkembangan emosional dan berbagai ancaman supranatural."
    ],
    [
        "Psycho-Pass",
        "Sci-Fi", "Production I.G", 2012, "FINISHED",
        "Seorang penyelidik bekerja dalam masyarakat yang menilai potensi kriminal melalui teknologi."
    ],
    [
        "Your Lie in April",
        "Music", "A-1 Pictures", 2014, "FINISHED",
        "Seorang pianis kembali menemukan semangat bermusik setelah bertemu pemain biola."
    ],
    [
        "Spirited Away",
        "Fantasy", "Studio Ghibli", 2001, "FINISHED",
        "Chihiro memasuki dunia roh dan berusaha menyelamatkan kedua orang tuanya."
    ],
    [
        "Princess Mononoke",
        "Adventure", "Studio Ghibli", 1997, "FINISHED",
        "Seorang pemuda terlibat dalam konflik antara manusia dan penghuni hutan."
    ],
    [
        "My Neighbor Totoro",
        "Fantasy", "Studio Ghibli", 1988, "FINISHED",
        "Dua saudara perempuan bertemu makhluk ajaib ketika tinggal di pedesaan."
    ],
    [
        "Howl's Moving Castle",
        "Fantasy", "Studio Ghibli", 2004, "FINISHED",
        "Sophie mengalami kutukan dan menemukan petualangan bersama seorang penyihir."
    ],
    [
        "Grave of the Fireflies",
        "Drama", "Studio Ghibli", 1988, "FINISHED",
        "Dua saudara berusaha bertahan hidup dalam kesulitan akibat perang."
    ],
    [
        "Kiki's Delivery Service",
        "Fantasy", "Studio Ghibli", 1989, "FINISHED",
        "Seorang penyihir muda belajar hidup mandiri dengan membuka jasa pengiriman."
    ],
    [
        "Cowboy Bebop",
        "Sci-Fi", "Sunrise", 1998, "FINISHED",
        "Sekelompok pemburu hadiah menjelajahi luar angkasa untuk mencari penghasilan."
    ],
    [
        "Code Geass",
        "Sci-Fi", "Sunrise", 2006, "FINISHED",
        "Lelouch memperoleh kekuatan misterius dan memimpin perlawanan terhadap sebuah kekaisaran."
    ],
    [
        "Code Geass R2",
        "Sci-Fi", "Sunrise", 2008, "FINISHED",
        "Perjuangan Lelouch berlanjut dengan konflik politik dan keputusan yang semakin sulit."
    ],
    [
        "K-On!",
        "Music", "Kyoto Animation", 2009, "FINISHED",
        "Sekelompok siswi membentuk klub musik dan menikmati kehidupan sekolah."
    ],
    [
        "K-On!!",
        "Music", "Kyoto Animation", 2010, "FINISHED",
        "Para anggota klub musik menjalani tahun terakhir mereka bersama."
    ],
    [
        "Clannad",
        "Drama", "Kyoto Animation", 2007, "FINISHED",
        "Tomoya bertemu Nagisa dan mulai menemukan makna persahabatan serta keluarga."
    ],
    [
        "Clannad: After Story",
        "Drama", "Kyoto Animation", 2008, "FINISHED",
        "Tomoya dan Nagisa menghadapi kehidupan dewasa beserta berbagai tantangan keluarga."
    ],
    [
        "Btooom!",
        "Thriller", "Madhouse", 2012, "FINISHED",
        "Seorang pemain game terjebak dalam permainan bertahan hidup di sebuah pulau."
    ],
    [
        "Little Busters!",
        "Comedy", "J.C.Staff", 2012, "FINISHED",
        "Sekelompok sahabat membentuk tim bisbol dan menghadapi berbagai pengalaman sekolah."
    ],
    [
        "Toradora!",
        "Romance", "J.C.Staff", 2008, "FINISHED",
        "Dua pelajar bekerja sama untuk mendekati orang yang mereka sukai."
    ],
    [
        "Maid Sama!",
        "Romance", "J.C.Staff", 2010, "FINISHED",
        "Ketua OSIS menyembunyikan pekerjaan paruh waktunya di sebuah maid cafe."
    ],
    [
        "The Pet Girl of Sakurasou",
        "Drama", "J.C.Staff", 2012, "FINISHED",
        "Sekelompok pelajar berbakat menjalani kehidupan bersama di asrama Sakurasou."
    ],
    [
        "The Promised Neverland",
        "Mystery", "CloverWorks", 2019, "FINISHED",
        "Anak-anak panti asuhan menemukan rahasia mengerikan di balik tempat tinggal mereka."
    ],
    [
        "Horimiya",
        "Romance", "CloverWorks", 2021, "FINISHED",
        "Dua pelajar menemukan sisi kehidupan satu sama lain yang tidak diketahui teman sekolahnya."
    ],
    [
        "Lycoris Recoil",
        "Action", "A-1 Pictures", 2022, "FINISHED",
        "Dua agen muda menjalankan tugas menjaga keamanan sambil bekerja di sebuah kafe."
    ],
    [
        "Chainsaw Man",
        "Action", "MAPPA", 2022, "FINISHED",
        "Denji memperoleh kekuatan iblis dan bekerja sebagai pemburu iblis."
    ],
    [
        "Vinland Saga",
        "Adventure", "WIT Studio", 2019, "FINISHED",
        "Thorfinn menjalani kehidupan penuh konflik dalam dunia bangsa Viking."
    ]
];

// ============================================
// OFFLINE ANIME SEEDER
// ============================================

const seedAnime = async () => {
    try {

        // Menguji koneksi database
        await sequelize.authenticate();

        // Memastikan menggunakan database PWS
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

        // Memastikan jumlah dataset
        if (animeData.length !== 50) {
            throw new Error(
                "Dataset harus berisi 50 anime"
            );
        }

        console.log("================================");
        console.log("KuriReview PWS - Offline Anime Seeder");
        console.log("================================");

        // ============================================
        // MENGAMBIL DATA GENRE DAN STUDIO
        // ============================================

        const genres = await Genre.findAll({
            raw: true
        });

        const studios = await Studio.findAll({
            raw: true
        });

        const genreMap = new Map(
            genres.map((genre) => [
                genre.name,
                genre.genre_id
            ])
        );

        const studioMap = new Map(
            studios.map((studio) => [
                studio.name,
                studio.studio_id
            ])
        );

        let inserted = 0;
        let skipped = 0;

        // ============================================
        // INSERT DATA ANIME
        // ============================================

        await sequelize.transaction(
            async (transaction) => {

                for (const [
                    title,
                    genreName,
                    studioName,
                    seasonYear,
                    airingStatus,
                    synopsis
                ] of animeData) {

                    const genreId = genreMap.get(
                        genreName
                    );

                    const studioId = studioMap.get(
                        studioName
                    );

                    // Validasi genre
                    if (!genreId) {
                        throw new Error(
                            `Genre not found: ${genreName}`
                        );
                    }

                    // Validasi studio
                    if (!studioId) {
                        throw new Error(
                            `Studio not found: ${studioName}`
                        );
                    }

                    // Mencegah duplikasi anime
                    const [, created] =
                        await Anime.findOrCreate({

                            where: {
                                title: title
                            },

                            defaults: {
                                genre_id: genreId,
                                studio_id: studioId,
                                title: title,
                                synopsis: synopsis,
                                season_year: seasonYear,
                                airing_status: airingStatus,
                                poster_path: null
                            },

                            transaction
                        });

                    if (created) {

                        inserted++;

                        console.log(
                            `[INSERT ${inserted + skipped}/50] ${title}`
                        );

                    } else {

                        skipped++;

                        console.log(
                            `[SKIP ${inserted + skipped}/50] ${title}`
                        );
                    }
                }
            }
        );

        // ============================================
        // HASIL SEEDING
        // ============================================

        const totalAnime = await Anime.count();

        console.log("================================");
        console.log("New anime:", inserted);
        console.log("Skipped anime:", skipped);
        console.log("Total anime:", totalAnime);
        console.log("ANIME SEEDING SUCCESSFUL");
        console.log("================================");

    } catch (error) {

        console.error("Anime seeding failed:");
        console.error(error.message);

        process.exitCode = 1;

    } finally {

        await sequelize.close();
    }
};

// ============================================
// RUN SEEDER
// ============================================

seedAnime();