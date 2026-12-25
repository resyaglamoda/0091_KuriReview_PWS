require("dotenv").config({ quiet: true });

const assert = require("node:assert/strict");
const { User, Genre, Studio, Anime, sequelize } = require("../models");

const BASE = "http://localhost:3000";
const unique = Date.now();
const email = `test_${unique}@example.com`;
const email2 = `test_other_${unique}@example.com`;
const password = "Testing123!";

let passed = 0;
let failed = 0;
let adminToken;
let userToken;
let otherToken;
let refreshToken;
let userId;
let genreId;
let studioId;
let animeId;
let reviewId;
let watchlistId;

async function api(method, path, expected, body, token) {
    const response = await fetch(BASE + path, {
        method,
        headers: {
            "Content-Type": "application/json",
            ...(token ? {
                Authorization: `Bearer ${token}`
            } : {})
        },
        ...(body !== undefined ? {
            body: JSON.stringify(body)
        } : {}),
        signal: AbortSignal.timeout(20000)
    });

    const result = await response.json();

    assert.equal(
        response.status,
        expected,
        `${method} ${path}: HTTP ${response.status}, expected ${expected}`
    );

    return result.data ?? result;
}

async function test(name, fn) {
    try {
        await fn();
        passed++;
        console.log(`[PASS] ${name}`);
    } catch (error) {
        failed++;
        console.log(`[FAIL] ${name}`);
        console.log(`       ${error.message}`);
    }
}

async function run() {
    console.log("================================");
    console.log("KURIREVIEW FUNCTIONAL TESTING");
    console.log("================================");

    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
        throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD missing in .env");
    }

    // AUTHENTICATION

    await test("Admin login", async () => {
        const data = await api("POST", "/api/auth/login", 200, {
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD
        });

        assert.equal(data.user.role, "ADMIN");
        adminToken = data.access_token;
    });

    await test("Register user", async () => {
        const data = await api("POST", "/api/auth/register", 201, {
            name: "Automated Test User",
            email,
            password
        });

        userId = data.user_id;
        assert.equal(data.role, "USER");
    });

    await test("Duplicate email rejected", async () => {
        await api("POST", "/api/auth/register", 409, {
            name: "Duplicate User",
            email,
            password
        });
    });

    await test("Admin role injection rejected", async () => {
        await api("POST", "/api/auth/register", 400, {
            name: "Invalid Role",
            email: email2,
            password,
            role: "ADMIN"
        });
    });

    await test("Wrong password rejected", async () => {
        await api("POST", "/api/auth/login", 401, {
            email,
            password: "WrongPassword123"
        });
    });

    await test("User login", async () => {
        const data = await api("POST", "/api/auth/login", 200, {
            email,
            password
        });

        userToken = data.access_token;
        refreshToken = data.refresh_token;
        assert.equal(data.user.role, "USER");
    });

    await test("Get current profile", async () => {
        const data = await api(
            "GET", "/api/auth/me", 200, undefined, userToken
        );

        assert.equal(data.email, email);
        assert.equal(data.password_hash, undefined);
        assert.equal(data.refresh_token_hash, undefined);
    });

    await test("Refresh token rotation", async () => {
        const oldToken = refreshToken;

        const data = await api("POST", "/api/auth/refresh", 200, {
            refresh_token: refreshToken
        });

        userToken = data.access_token;
        refreshToken = data.refresh_token;

        assert.notEqual(refreshToken, oldToken);

        await api("POST", "/api/auth/refresh", 401, {
            refresh_token: oldToken
        });
    });

    await test("Register second user", async () => {
        await api("POST", "/api/auth/register", 201, {
            name: "Other Test User",
            email: email2,
            password
        });

        const data = await api("POST", "/api/auth/login", 200, {
            email: email2,
            password
        });

        otherToken = data.access_token;
    });

    // AUTHORIZATION

    await test("User cannot access admin dashboard", async () => {
        await api(
            "GET", "/api/admin/dashboard", 403,
            undefined, userToken
        );
    });

    await test("User cannot create genre", async () => {
        await api("POST", "/api/genres", 403, {
            name: "Forbidden Genre"
        }, userToken);
    });

    // GENRE CRUDS

    await test("Create genre", async () => {
        const data = await api("POST", "/api/genres", 201, {
            name: `Test Genre ${unique}`,
            description: "Automated testing"
        }, adminToken);

        genreId = data.genre_id;
        assert.ok(genreId);
    });

    await test("Get genre detail", async () => {
        const data = await api(
            "GET", `/api/genres/${genreId}`, 200
        );

        assert.equal(String(data.genre_id), String(genreId));
    });

    await test("Update genre", async () => {
        await api("PUT", `/api/genres/${genreId}`, 200, {
            name: `Updated Genre ${unique}`,
            description: "Updated description"
        }, adminToken);
    });

    await test("Search created genre", async () => {
        const data = await api(
            "GET", `/api/genres?search=${unique}`, 200
        );

        assert.ok(data.some(
            item => String(item.genre_id) === String(genreId)
        ));
    });

    // STUDIO CRUDS

    await test("Create studio", async () => {
        const data = await api("POST", "/api/studios", 201, {
            name: `Test Studio ${unique}`
        }, adminToken);

        studioId = data.studio_id;
        assert.ok(studioId);
    });

    await test("Get studio detail", async () => {
        const data = await api(
            "GET", `/api/studios/${studioId}`, 200
        );

        assert.equal(String(data.studio_id), String(studioId));
    });

    await test("Update studio", async () => {
        await api("PUT", `/api/studios/${studioId}`, 200, {
            name: `Updated Studio ${unique}`
        }, adminToken);
    });

    await test("Search created studio", async () => {
        const data = await api(
            "GET", `/api/studios?search=${unique}`, 200
        );

        assert.ok(data.some(
            item => String(item.studio_id) === String(studioId)
        ));
    });

    // ANIME CRUDS

    await test("Create anime", async () => {
        const data = await api("POST", "/api/anime", 201, {
            title: `Test Anime ${unique}`,
            genre_id: String(genreId),
            studio_id: String(studioId),
            synopsis: "Automated test anime",
            season_year: 2026,
            airing_status: "FINISHED"
        }, adminToken);

        animeId = data.anime_id;
        assert.ok(animeId);
    });

    await test("Get anime detail", async () => {
        const data = await api(
            "GET", `/api/anime/${animeId}`, 200
        );

        assert.equal(String(data.anime_id), String(animeId));
    });

    await test("Update anime", async () => {
        await api("PUT", `/api/anime/${animeId}`, 200, {
            title: `Updated Anime ${unique}`,
            genre_id: String(genreId),
            studio_id: String(studioId),
            synopsis: "Updated anime",
            season_year: 2026,
            airing_status: "FINISHED"
        }, adminToken);
    });

    await test("Search created anime", async () => {
        const data = await api(
            "GET", `/api/anime?search=${unique}`, 200
        );

        assert.ok(data.some(
            item => String(item.anime_id) === String(animeId)
        ));
    });

    await test("Filter anime by genre", async () => {
        const data = await api(
            "GET", `/api/anime?genre_id=${genreId}`, 200
        );

        assert.ok(data.some(
            item => String(item.anime_id) === String(animeId)
        ));
    });

    await test("Reject deletion of referenced genre", async () => {
        await api(
            "DELETE", `/api/genres/${genreId}`, 409,
            undefined, adminToken
        );
    });

    // REVIEW CRUDS

    await test("Create review", async () => {
        const data = await api("POST", "/api/reviews", 201, {
            anime_id: String(animeId),
            rating: 9,
            review_text: `Test Review ${unique}`
        }, userToken);

        reviewId = data.review_id;
        assert.ok(reviewId);
    });

    await test("Reject duplicate review", async () => {
        await api("POST", "/api/reviews", 409, {
            anime_id: String(animeId),
            rating: 8
        }, userToken);
    });

    await test("Reject invalid rating", async () => {
        await api("POST", "/api/reviews", 400, {
            anime_id: String(animeId),
            rating: 11
        }, userToken);
    });

    await test("Get review detail", async () => {
        await api("GET", `/api/reviews/${reviewId}`, 200);
    });

    await test("Get personal reviews", async () => {
        const data = await api(
            "GET", "/api/reviews/me", 200,
            undefined, userToken
        );

        assert.ok(data.some(
            item => String(item.review_id) === String(reviewId)
        ));
    });

    await test("Update personal review", async () => {
        await api("PUT", `/api/reviews/${reviewId}`, 200, {
            rating: 10,
            review_text: `Updated Review ${unique}`
        }, userToken);
    });

    await test("Search review", async () => {
        const data = await api(
            "GET", `/api/reviews?search=${unique}`, 200
        );

        assert.ok(data.some(
            item => String(item.review_id) === String(reviewId)
        ));
    });

    await test("Calculate anime rating", async () => {
        const data = await api(
            "GET", `/api/reviews/rating/${animeId}`, 200
        );

        assert.equal(Number(data.average_rating), 10);
    });

    await test("Reject another user's review update", async () => {
        await api("PUT", `/api/reviews/${reviewId}`, 404, {
            rating: 1
        }, otherToken);
    });

    // WATCHLIST CRUDS

    await test("Create watchlist item", async () => {
        const data = await api("POST", "/api/watchlist", 201, {
            anime_id: String(animeId),
            watch_status: "PLAN_TO_WATCH"
        }, userToken);

        watchlistId = data.watchlist_item_id;
        assert.ok(watchlistId);
    });

    await test("Reject duplicate watchlist", async () => {
        await api("POST", "/api/watchlist", 409, {
            anime_id: String(animeId)
        }, userToken);
    });

    await test("Get personal watchlist", async () => {
        await api(
            "GET", "/api/watchlist", 200,
            undefined, userToken
        );
    });

    await test("Get watchlist detail", async () => {
        await api(
            "GET", `/api/watchlist/${watchlistId}`, 200,
            undefined, userToken
        );
    });

    await test("Update watchlist status", async () => {
        await api("PUT", `/api/watchlist/${watchlistId}`, 200, {
            watch_status: "COMPLETED"
        }, userToken);
    });

    await test("Search watchlist", async () => {
        const data = await api(
            "GET", `/api/watchlist?search=${unique}`, 200,
            undefined, userToken
        );

        assert.ok(data.some(
            item => String(item.watchlist_item_id) === String(watchlistId)
        ));
    });

    await test("Filter watchlist status", async () => {
        const data = await api(
            "GET", "/api/watchlist?watch_status=COMPLETED", 200,
            undefined, userToken
        );

        assert.ok(data.some(
            item => String(item.watchlist_item_id) === String(watchlistId)
        ));
    });

    await test("Reject invalid watchlist status", async () => {
        await api("PUT", `/api/watchlist/${watchlistId}`, 400, {
            watch_status: "INVALID"
        }, userToken);
    });

    await test("Reject another user's watchlist access", async () => {
        await api(
            "GET", `/api/watchlist/${watchlistId}`, 404,
            undefined, otherToken
        );
    });

    // ADMIN MANAGEMENT

    await test("Admin dashboard", async () => {
        await api(
            "GET", "/api/admin/dashboard", 200,
            undefined, adminToken
        );
    });

    await test("Admin search users", async () => {
        const data = await api(
            "GET", `/api/admin/users?search=${email}`, 200,
            undefined, adminToken
        );

        assert.ok(data.some(item => item.email === email));
    });

    await test("Admin get reviews", async () => {
        await api(
            "GET", "/api/admin/reviews", 200,
            undefined, adminToken
        );
    });

    await test("Admin hide review", async () => {
        await api(
            "PATCH", `/api/admin/reviews/${reviewId}/status`, 200,
            { status: "HIDDEN" }, adminToken
        );
    });

    await test("Hidden review is not public", async () => {
        await api("GET", `/api/reviews/${reviewId}`, 404);
    });

    await test("Admin restore review", async () => {
        await api(
            "PATCH", `/api/admin/reviews/${reviewId}/status`, 200,
            { status: "ACTIVE" }, adminToken
        );
    });

    await test("Admin deactivate user", async () => {
        await api(
            "PATCH", `/api/admin/users/${userId}/status`, 200,
            { is_active: false }, adminToken
        );
    });

    await test("Inactive user cannot access API", async () => {
        await api(
            "GET", "/api/auth/me", 403,
            undefined, userToken
        );
    });

    await test("Admin reactivate user", async () => {
        await api(
            "PATCH", `/api/admin/users/${userId}/status`, 200,
            { is_active: true }, adminToken
        );

        const data = await api("POST", "/api/auth/login", 200, {
            email,
            password
        });

        userToken = data.access_token;
        refreshToken = data.refresh_token;
    });

    // CHATBOT

    await test("KuriAI anime recommendation", async () => {
        const data = await api("POST", "/api/chatbot", 200, {
            message: "Rekomendasikan anime action"
        }, userToken);

        assert.equal(typeof data.reply, "string");
        assert.ok(Array.isArray(data.recommendations));
    });

    await test("KuriAI empty message rejected", async () => {
        await api("POST", "/api/chatbot", 400, {
            message: ""
        }, userToken);
    });

    // DELETE OPERATIONS

    await test("Delete personal watchlist", async () => {
        await api(
            "DELETE", `/api/watchlist/${watchlistId}`, 200,
            undefined, userToken
        );
    });

    await test("Deleted watchlist not found", async () => {
        await api(
            "GET", `/api/watchlist/${watchlistId}`, 404,
            undefined, userToken
        );
    });

    await test("Delete personal review", async () => {
        await api(
            "DELETE", `/api/reviews/${reviewId}`, 200,
            undefined, userToken
        );
    });

    await test("Deleted review not found", async () => {
        await api("GET", `/api/reviews/${reviewId}`, 404);
    });

    await test("Delete anime", async () => {
        await api(
            "DELETE", `/api/anime/${animeId}`, 200,
            undefined, adminToken
        );
    });

    await test("Delete studio", async () => {
        await api(
            "DELETE", `/api/studios/${studioId}`, 200,
            undefined, adminToken
        );
    });

    await test("Delete genre", async () => {
        await api(
            "DELETE", `/api/genres/${genreId}`, 200,
            undefined, adminToken
        );
    });

    // LOGOUT

    await test("User logout", async () => {
        await api(
            "POST", "/api/auth/logout", 200,
            undefined, userToken
        );
    });

    await test("Refresh token rejected after logout", async () => {
        await api("POST", "/api/auth/refresh", 401, {
            refresh_token: refreshToken
        });
    });
}

async function cleanup() {
    console.log("--------------------------------");
    console.log("Cleaning temporary test data...");

    await sequelize.transaction(async transaction => {
        await User.destroy({
            where: { email: [email, email2] },
            transaction
        });

        await Anime.destroy({
            where: {
                title: [
                    `Test Anime ${unique}`,
                    `Updated Anime ${unique}`
                ]
            },
            transaction
        });

        await Studio.destroy({
            where: {
                name: [
                    `Test Studio ${unique}`,
                    `Updated Studio ${unique}`
                ]
            },
            transaction
        });

        await Genre.destroy({
            where: {
                name: [
                    `Test Genre ${unique}`,
                    `Updated Genre ${unique}`
                ]
            },
            transaction
        });
    });

    console.log("TEST DATA CLEANUP SUCCESSFUL");
}

async function main() {
    try {
        await run();
    } catch (error) {
        failed++;
        console.error(error.message);
    } finally {
        try {
            await cleanup();
        } catch (error) {
            failed++;
            console.error("CLEANUP FAILED:", error.message);
        }

        await sequelize.close();

        console.log("================================");
        console.log(`TOTAL  : ${passed + failed}`);
        console.log(`PASSED : ${passed}`);
        console.log(`FAILED : ${failed}`);
        console.log("================================");

        process.exitCode = failed > 0 ? 1 : 0;
    }
}

main();
