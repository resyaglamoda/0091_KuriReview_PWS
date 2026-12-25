const fs = require("fs");

const items = [];

function add(name, method, path, status = 200, body, token, save = []) {
    const tests = [
        `pm.test("HTTP ${status}", function () {`,
        `    pm.response.to.have.status(${status});`,
        `});`,
        `pm.test("Response is JSON", function () {`,
        `    pm.response.to.be.json;`,
        `});`,
        `if (pm.response.code !== ${status}) {`,
        `    pm.execution.setNextRequest(null);`,
        `    throw new Error("Unexpected response status");`,
        `}`,
        `const result = pm.response.json();`,
        `const data = result.data || result;`
    ];

    for (const [key, field] of save) {
        tests.push(
            `if (!data.${field}) {`,
            `    pm.execution.setNextRequest(null);`,
            `    throw new Error("Missing ${field}");`,
            `}`,
            `pm.variables.set("${key}", String(data.${field}));`
        );
    }

    const request = {
        method,
        header: [
            { key: "Content-Type", value: "application/json" }
        ],
        url: "{{baseUrl}}" + path,
        auth: token ? {
            type: "bearer",
            bearer: [
                { key: "token", value: "{{" + token + "}}", type: "string" }
            ]
        } : { type: "noauth" }
    };

    if (body !== undefined) {
        request.body = {
            mode: "raw",
            raw: JSON.stringify(body, null, 2),
            options: { raw: { language: "json" } }
        };
    }

    items.push({
        name,
        request,
        event: [
            {
                listen: "test",
                script: { type: "text/javascript", exec: tests }
            }
        ]
    });
}

// SYSTEM
add("01 - API Root", "GET", "/");
add("02 - Health Check", "GET", "/api/health");

// AUTHENTICATION
add("03 - Register Test User", "POST", "/api/auth/register", 201, {
    name: "Postman Test User",
    email: "{{test_email}}",
    password: "{{test_password}}"
}, null, [["user_id", "user_id"]]);

add("04 - Login User", "POST", "/api/auth/login", 200, {
    email: "{{test_email}}",
    password: "{{test_password}}"
}, null, [
    ["access_token", "access_token"],
    ["refresh_token", "refresh_token"]
]);

add("05 - User Profile", "GET", "/api/auth/me",
    200, undefined, "access_token");

add("06 - Refresh Token", "POST", "/api/auth/refresh", 200, {
    refresh_token: "{{refresh_token}}"
}, null, [
    ["access_token", "access_token"],
    ["refresh_token", "refresh_token"]
]);

add("07 - Admin Login", "POST", "/api/auth/login", 200, {
    email: "{{admin_email}}",
    password: "{{admin_password}}"
}, null, [["admin_token", "access_token"]]);

// GENRES
add("08 - Create Genre", "POST", "/api/genres", 201, {
    name: "Postman Genre {{run_id}}",
    description: "Temporary test genre"
}, "admin_token", [["genre_id", "genre_id"]]);

add("09 - Get Genres", "GET", "/api/genres?search={{run_id}}");

add("10 - Genre Detail", "GET", "/api/genres/{{genre_id}}");

add("11 - Update Genre", "PUT", "/api/genres/{{genre_id}}", 200, {
    name: "Postman Updated Genre {{run_id}}",
    description: "Updated test genre"
}, "admin_token");

// STUDIOS
add("12 - Create Studio", "POST", "/api/studios", 201, {
    name: "Postman Studio {{run_id}}"
}, "admin_token", [["studio_id", "studio_id"]]);

add("13 - Get Studios", "GET", "/api/studios?search={{run_id}}");

add("14 - Studio Detail", "GET", "/api/studios/{{studio_id}}");

add("15 - Update Studio", "PUT", "/api/studios/{{studio_id}}", 200, {
    name: "Postman Updated Studio {{run_id}}"
}, "admin_token");

// ANIME
add("16 - Create Anime", "POST", "/api/anime", 201, {
    title: "Postman Anime {{run_id}}",
    genre_id: "{{genre_id}}",
    studio_id: "{{studio_id}}",
    synopsis: "Temporary test anime",
    season_year: 2026,
    airing_status: "FINISHED"
}, "admin_token", [["anime_id", "anime_id"]]);

add("17 - Search Anime", "GET", "/api/anime?search={{run_id}}");

add("18 - Anime Detail", "GET", "/api/anime/{{anime_id}}");

add("19 - Update Anime", "PUT", "/api/anime/{{anime_id}}", 200, {
    title: "Postman Updated Anime {{run_id}}",
    genre_id: "{{genre_id}}",
    studio_id: "{{studio_id}}",
    synopsis: "Updated test anime",
    season_year: 2026,
    airing_status: "FINISHED"
}, "admin_token");

// REVIEWS
add("20 - Create Review", "POST", "/api/reviews", 201, {
    anime_id: "{{anime_id}}",
    rating: 9,
    review_text: "Postman Review {{run_id}}"
}, "access_token", [["review_id", "review_id"]]);

add("21 - Get Reviews", "GET", "/api/reviews?search={{run_id}}");

add("22 - Review Detail", "GET", "/api/reviews/{{review_id}}");

add("23 - My Reviews", "GET", "/api/reviews/me",
    200, undefined, "access_token");

add("24 - Update Review", "PUT", "/api/reviews/{{review_id}}", 200, {
    rating: 10,
    review_text: "Updated Postman Review {{run_id}}"
}, "access_token");

add("25 - Anime Rating", "GET", "/api/reviews/rating/{{anime_id}}");

// WATCHLIST
add("26 - Create Watchlist", "POST", "/api/watchlist", 201, {
    anime_id: "{{anime_id}}",
    watch_status: "PLAN_TO_WATCH"
}, "access_token", [["watchlist_id", "watchlist_item_id"]]);

add("27 - Get Watchlist", "GET", "/api/watchlist?search={{run_id}}",
    200, undefined, "access_token");

add("28 - Watchlist Detail", "GET", "/api/watchlist/{{watchlist_id}}",
    200, undefined, "access_token");

add("29 - Update Watchlist", "PUT", "/api/watchlist/{{watchlist_id}}", 200, {
    watch_status: "COMPLETED"
}, "access_token");

// ADMIN
add("30 - Admin Dashboard", "GET", "/api/admin/dashboard",
    200, undefined, "admin_token");

add("31 - Admin Search Users", "GET", "/api/admin/users?search={{test_email}}",
    200, undefined, "admin_token");

add("32 - Admin Get Reviews", "GET", "/api/admin/reviews",
    200, undefined, "admin_token");

add("33 - Hide Review", "PATCH", "/api/admin/reviews/{{review_id}}/status", 200, {
    status: "HIDDEN"
}, "admin_token");

add("34 - Restore Review", "PATCH", "/api/admin/reviews/{{review_id}}/status", 200, {
    status: "ACTIVE"
}, "admin_token");

add("35 - Update User Status", "PATCH", "/api/admin/users/{{user_id}}/status", 200, {
    is_active: true
}, "admin_token");

// CHATBOT
add("36 - KuriAI Recommendation", "POST", "/api/chatbot", 200, {
    message: "Rekomendasikan anime action"
}, "access_token");

// CLEANUP
add("37 - Delete Watchlist", "DELETE", "/api/watchlist/{{watchlist_id}}",
    200, undefined, "access_token");

add("38 - Delete Review", "DELETE", "/api/reviews/{{review_id}}",
    200, undefined, "access_token");

add("39 - Delete Anime", "DELETE", "/api/anime/{{anime_id}}",
    200, undefined, "admin_token");

add("40 - Delete Studio", "DELETE", "/api/studios/{{studio_id}}",
    200, undefined, "admin_token");

add("41 - Delete Genre", "DELETE", "/api/genres/{{genre_id}}",
    200, undefined, "admin_token");

add("42 - User Logout", "POST", "/api/auth/logout",
    200, undefined, "access_token");

add("43 - Deactivate Test User", "PATCH", "/api/admin/users/{{user_id}}/status", 200, {
    is_active: false
}, "admin_token");

// SAFETY AND INITIALIZATION
const pre = [
    'const base = pm.variables.get("baseUrl");',
    'if (base !== "http://localhost:3000") {',
    '    pm.execution.setNextRequest(null);',
    '    pm.execution.skipRequest();',
    '}',
    'if (pm.info.requestName === "01 - API Root") {',
    '    const id = Date.now().toString();',
    '    pm.variables.set("run_id", id);',
    '    pm.variables.set("test_email", "postman_" + id + "@example.com");',
    '    pm.variables.set("test_password", "PostmanTest123!");',
    '    ["user_id","genre_id","studio_id","anime_id","review_id","watchlist_id","access_token","refresh_token","admin_token"].forEach(k => pm.variables.set(k, ""));',
    '}',
    'if (!pm.variables.get("run_id")) {',
    '    pm.execution.setNextRequest(null);',
    '    pm.execution.skipRequest();',
    '}',
    'const raw = pm.request.url.toString();',
    'const keys = ["user_id","genre_id","studio_id","anime_id","review_id","watchlist_id"];',
    'for (const key of keys) {',
    '    if (raw.includes("{{" + key + "}}") && !/^\\d+$/.test(pm.variables.get(key) || "")) {',
    '        pm.execution.setNextRequest(null);',
    '        pm.execution.skipRequest();',
    '    }',
    '}'
];

const collection = {
    info: {
        name: "KuriReview Automated Runner",
        description: "Local API testing with temporary data and dynamic tokens.",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    event: [
        {
            listen: "prerequest",
            script: { type: "text/javascript", exec: pre }
        }
    ],
    variable: [
        { key: "baseUrl", value: "http://localhost:3000" }
    ],
    item: items
};

fs.writeFileSync(
    "postman/KuriReview.runner.postman_collection.json",
    JSON.stringify(collection, null, 2)
);

console.log("================================");
console.log("POSTMAN RUNNER CREATED");
console.log("Total requests:", items.length);
console.log("================================");
