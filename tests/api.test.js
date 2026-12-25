require("dotenv").config({ quiet: true });

const assert = require("node:assert/strict");

const BASE = "http://localhost:3000";

let passed = 0;
let failed = 0;

async function request(method, path, body, token) {
    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(BASE + path, {
        method,
        headers,
        ...(body !== undefined
            ? { body: JSON.stringify(body) }
            : {}),
        signal: AbortSignal.timeout(15000)
    });

    const data = await response.json();

    return {
        status: response.status,
        data
    };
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

async function expect(method, path, status, body, token) {
    const result = await request(method, path, body, token);

    assert.equal(
        result.status,
        status,
        `${method} ${path}: ${JSON.stringify(result.data)}`
    );

    return result.data;
}

async function run() {
    console.log("================================");
    console.log("KURIREVIEW API AUTOMATED TESTING");
    console.log("================================");

    await test("API root", async () => {
        await expect("GET", "/", 200);
    });

    await test("Database health check", async () => {
        const result = await expect("GET", "/api/health", 200);
        assert.equal(result.database, "connected");
    });

    await test("Swagger documentation", async () => {
        const result = await expect("GET", "/api-docs.json", 200);

        const total = Object.values(result.paths)
            .reduce((n, path) => n + Object.keys(path).length, 0);

        assert.equal(total, 40);
    });

    await test("Get all genres", async () => {
        const result = await expect("GET", "/api/genres", 200);
        assert.ok(Array.isArray(result.data));
    });

    await test("Search genres", async () => {
        await expect("GET", "/api/genres?search=Action", 200);
    });

    await test("Get all studios", async () => {
        await expect("GET", "/api/studios", 200);
    });

    await test("Search studios", async () => {
        await expect("GET", "/api/studios?search=MAPPA", 200);
    });

    await test("Get anime catalog", async () => {
        await expect("GET", "/api/anime", 200);
    });

    await test("Search anime", async () => {
        await expect("GET", "/api/anime?search=Naruto", 200);
    });

    await test("Anime pagination", async () => {
        const result = await expect(
            "GET", "/api/anime?page=1&limit=5", 200
        );

        assert.ok(result.data.length <= 5);
    });

    await test("Invalid pagination", async () => {
        await expect("GET", "/api/anime?page=0", 400);
    });

    await test("Get public reviews", async () => {
        await expect("GET", "/api/reviews", 200);
    });

    await test("Search public reviews", async () => {
        await expect("GET", "/api/reviews?search=good", 200);
    });

    await test("Empty registration validation", async () => {
        await expect("POST", "/api/auth/register", 400, {});
    });

    await test("Invalid login validation", async () => {
        await expect("POST", "/api/auth/login", 400, {});
    });

    await test("Missing access token", async () => {
        await expect("GET", "/api/auth/me", 401);
    });

    await test("Invalid access token", async () => {
        await expect(
            "GET", "/api/auth/me", 401, undefined, "invalid-token"
        );
    });

    await test("Unauthorized genre creation", async () => {
        await expect("POST", "/api/genres", 401, {
            name: "Test"
        });
    });

    await test("Unauthorized watchlist access", async () => {
        await expect("GET", "/api/watchlist", 401);
    });

    await test("Unauthorized admin access", async () => {
        await expect("GET", "/api/admin/dashboard", 401);
    });

    await test("Unauthorized chatbot access", async () => {
        await expect("POST", "/api/chatbot", 401, {
            message: "Recommend anime"
        });
    });

    await test("Unknown endpoint", async () => {
        await expect("GET", "/api/not-found-test", 404);
    });

    console.log("================================");
    console.log(`TOTAL  : ${passed + failed}`);
    console.log(`PASSED : ${passed}`);
    console.log(`FAILED : ${failed}`);
    console.log("================================");

    process.exitCode = failed > 0 ? 1 : 0;
}

run().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
