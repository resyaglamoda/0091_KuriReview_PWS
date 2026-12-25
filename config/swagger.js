const swaggerJsdoc = require("swagger-jsdoc");

const ref = name => ({
    $ref: `#/components/schemas/${name}`
});

const string = (example, options = {}) => ({
    type: "string",
    example,
    ...options
});

const integer = (example, options = {}) => ({
    type: "integer",
    example,
    ...options
});

const id = string("1", {
    pattern: "^[1-9][0-9]*$"
});

const boolean = {
    type: "boolean",
    example: true
};

const object = (properties, required = []) => ({
    type: "object",
    properties,
    ...(required.length ? { required } : {})
});

const array = items => ({
    type: "array",
    items
});

const nullable = schema => ({
    ...schema,
    nullable: true
});

const timestamp = {
    type: "string",
    format: "date-time"
};

const watchStatus = string("PLAN_TO_WATCH", {
    enum: [
        "PLAN_TO_WATCH",
        "WATCHING",
        "COMPLETED"
    ]
});

const reviewStatus = string("ACTIVE", {
    enum: ["ACTIVE", "HIDDEN"]
});

// ============================================
// REQUEST AND RESPONSE SCHEMAS
// ============================================

const schemas = {
    Error: object({
        success: {
            type: "boolean",
            example: false
        },
        message: string("Request failed")
    }),

    Success: object({
        success: boolean,
        message: string("Operation successful")
    }),

    User: object({
        user_id: id,
        name: string("KuriReview User"),
        email: string("user@example.com", {
            format: "email"
        }),
        role: string("USER", {
            enum: ["USER", "ADMIN"]
        }),
        is_active: boolean,
        created_at: timestamp,
        updated_at: timestamp
    }),

    RegisterRequest: object({
        name: string("KuriReview User", {
            minLength: 1,
            maxLength: 100
        }),
        email: string("user@example.com", {
            format: "email",
            maxLength: 150
        }),
        password: string("ExamplePassword123!", {
            format: "password",
            minLength: 8,
            description: "Maximum 72 UTF-8 bytes"
        })
    }, ["name", "email", "password"]),

    LoginRequest: object({
        email: string("user@example.com", {
            format: "email"
        }),
        password: string("ExamplePassword123!", {
            format: "password"
        })
    }, ["email", "password"]),

    RefreshRequest: object({
        refresh_token: string("YOUR_REFRESH_TOKEN")
    }, ["refresh_token"]),

    TokenData: object({
        user: ref("User"),
        access_token: string("YOUR_ACCESS_TOKEN"),
        refresh_token: string("YOUR_REFRESH_TOKEN"),
        token_type: string("Bearer")
    }),

    GenreRequest: object({
        name: string("Action", {
            minLength: 1,
            maxLength: 80
        }),
        description: nullable(
            string("Action anime genre")
        )
    }, ["name"]),

    Genre: object({
        genre_id: id,
        name: string("Action"),
        description: nullable(
            string("Action anime genre")
        ),
        created_at: timestamp,
        updated_at: timestamp
    }),

    StudioRequest: object({
        name: string("MAPPA", {
            minLength: 1,
            maxLength: 120
        })
    }, ["name"]),

    Studio: object({
        studio_id: id,
        name: string("MAPPA")
    }),

    AnimeRequest: object({
        title: string("Jujutsu Kaisen", {
            minLength: 1,
            maxLength: 200
        }),
        genre_id: id,
        studio_id: nullable(id),
        synopsis: nullable(
            string("A supernatural action anime.")
        ),
        season_year: nullable(
            integer(2020, {
                minimum: 1900,
                maximum: 32767
            })
        ),
        airing_status: string("FINISHED", {
            minLength: 1,
            maxLength: 30
        }),
        poster_path: nullable(
            string("https://example.com/poster.jpg", {
                maxLength: 500
            })
        )
    }, ["title", "genre_id", "airing_status"]),

    Anime: object({
        anime_id: id,
        genre_id: id,
        studio_id: nullable(id),
        title: string("Jujutsu Kaisen"),
        synopsis: nullable(
            string("A supernatural action anime.")
        ),
        season_year: nullable(integer(2020)),
        airing_status: string("FINISHED"),
        poster_path: nullable(
            string("https://example.com/poster.jpg")
        ),
        genre: ref("Genre"),
        studio: {
            type: "object",
            nullable: true,
            allOf: [ref("Studio")]
        },
        created_at: timestamp,
        updated_at: timestamp
    }),

    ReviewRequest: object({
        anime_id: id,
        rating: integer(9, {
            minimum: 1,
            maximum: 10
        }),
        review_text: nullable(
            string("Excellent anime!", {
                maxLength: 5000
            })
        )
    }, ["anime_id", "rating"]),

    ReviewUpdateRequest: object({
        rating: integer(10, {
            minimum: 1,
            maximum: 10
        }),
        review_text: nullable(
            string("Updated review", {
                maxLength: 5000
            })
        )
    }, ["rating"]),

    Review: object({
        review_id: id,
        user_id: id,
        anime_id: id,
        rating: integer(9),
        review_text: nullable(
            string("Excellent anime!")
        ),
        status: reviewStatus,
        anime: ref("Anime"),
        user: object({
            user_id: id,
            name: string("KuriReview User")
        }),
        created_at: timestamp,
        updated_at: timestamp
    }),

    Rating: object({
        anime_id: id,
        title: string("Jujutsu Kaisen"),
        average_rating: {
            type: "number",
            example: 9.5
        },
        total_reviews: integer(10)
    }),

    WatchlistRequest: object({
        anime_id: id,
        watch_status: watchStatus
    }, ["anime_id"]),

    WatchlistUpdateRequest: object({
        watch_status: watchStatus
    }, ["watch_status"]),

    Watchlist: object({
        watchlist_item_id: id,
        user_id: id,
        anime_id: id,
        watch_status: watchStatus,
        anime: ref("Anime"),
        created_at: timestamp,
        updated_at: timestamp
    }),

    UserStatusRequest: object({
        is_active: {
            type: "boolean",
            example: false
        }
    }, ["is_active"]),

    ReviewStatusRequest: object({
        status: reviewStatus
    }, ["status"]),

    Dashboard: object({
        total_users: integer(10),
        total_anime: integer(50),
        total_genres: integer(15),
        total_studios: integer(15),
        total_reviews: integer(20),
        total_watchlist: integer(30)
    }),

    ChatbotRequest: object({
        message: string(
            "Rekomendasikan anime action",
            {
                minLength: 1,
                maxLength: 500
            }
        )
    }, ["message"]),

    Recommendation: object({
        anime_id: id,
        title: string("Jujutsu Kaisen"),
        genre: nullable(string("Action")),
        studio: nullable(string("MAPPA")),
        season_year: nullable(integer(2020)),
        synopsis: nullable(string("Anime synopsis")),
        poster_path: nullable(string("poster.jpg"))
    }),

    Chatbot: object({
        success: boolean,
        assistant: string("KuriAI"),
        data: object({
            reply: string(
                "Aku menemukan anime yang sesuai!"
            ),
            recommendations: array(
                ref("Recommendation")
            )
        })
    }),

    Health: object({
        success: boolean,
        message: string("KuriReview API is running"),
        status: string("healthy"),
        database: string("connected"),
        timestamp
    }),

    Unhealthy: object({
        success: {
            type: "boolean",
            example: false
        },
        status: string("unhealthy"),
        database: string("disconnected")
    }),

    Root: object({
        success: boolean,
        message: string(
            "Welcome to KuriReview REST API"
        ),
        version: string("1.0.0")
    })
};

// ============================================
// OPENAPI HELPERS
// ============================================

const jsonContent = schema => ({
    "application/json": {
        schema
    }
});

const response = (description, schema) => ({
    description,
    content: jsonContent(schema)
});

const requestBody = name => ({
    required: true,
    content: jsonContent(ref(name))
});

const successData = data => object({
    success: boolean,
    message: string("Operation successful"),
    data
});

const pathId = {
    name: "id",
    in: "path",
    required: true,
    description: "Resource ID",
    schema: id
};

const queryParam = (name, schema, description) => ({
    name,
    in: "query",
    required: false,
    description,
    schema
});

const searchParam = maxLength => queryParam(
    "search",
    string("action", { maxLength }),
    "Search by keyword"
);

const errorDescriptions = {
    400: "Invalid request or validation error",
    401: "Authentication failed or invalid token",
    403: "Access denied or insufficient permissions",
    404: "Resource not found",
    409: "Duplicate data or related data conflict",
    413: "Request body too large",
    429: "Too many requests",
    500: "Internal server error"
};

function operation({
    tag,
    summary,
    description,
    auth = false,
    body,
    params = [],
    data,
    direct,
    status = 200,
    errors = []
}) {
    const responses = {};

    responses[status] = response(
        status === 201
            ? "Resource created successfully"
            : "Request successful",

        direct
            ? ref(direct)
            : data
                ? successData(data)
                : ref("Success")
    );

    const errorCodes = new Set([
        ...errors,
        ...(auth ? [401, 403] : []),
        ...(body ? [400, 413] : []),
        500
    ]);

    for (const code of errorCodes) {
        responses[code] = response(
            errorDescriptions[code] || "Request failed",
            ref("Error")
        );
    }

    return {
        tags: [tag],
        summary,
        ...(description ? { description } : {}),
        security: auth ? [{ bearerAuth: [] }] : [],
        ...(params.length
            ? { parameters: params }
            : {}),
        ...(body
            ? { requestBody: requestBody(body) }
            : {}),
        responses
    };
}

// ============================================
// SYSTEM ENDPOINTS
// ============================================

const paths = {
    "/": {
        get: operation({
            tag: "System",
            summary: "API welcome information",
            direct: "Root"
        })
    },

    "/api/health": {
        get: {
            ...operation({
                tag: "System",
                summary: "API and database health check",
                direct: "Health"
            }),
            responses: {
                200: response(
                    "API and database connected",
                    ref("Health")
                ),
                503: response(
                    "Database unavailable",
                    ref("Unhealthy")
                )
            }
        }
    },

    // ========================================
    // AUTHENTICATION
    // ========================================

    "/api/auth/register": {
        post: operation({
            tag: "Authentication",
            summary: "Register new user",
            description: "New accounts always have USER role.",
            body: "RegisterRequest",
            data: ref("User"),
            status: 201,
            errors: [409, 429]
        })
    },

    "/api/auth/login": {
        post: operation({
            tag: "Authentication",
            summary: "Login as User or Admin",
            body: "LoginRequest",
            data: ref("TokenData"),
            errors: [401, 403, 429]
        })
    },

    "/api/auth/refresh": {
        post: operation({
            tag: "Authentication",
            summary: "Refresh access and refresh tokens",
            description: "Previous refresh token becomes invalid.",
            body: "RefreshRequest",
            data: ref("TokenData"),
            errors: [401, 429]
        })
    },

    "/api/auth/logout": {
        post: operation({
            tag: "Authentication",
            summary: "Logout current user",
            description: "Revokes the stored refresh token. Existing access tokens remain valid until expiration unless the account is inactive.",
            auth: true
        })
    },

    "/api/auth/me": {
        get: operation({
            tag: "Authentication",
            summary: "Get current user profile",
            auth: true,
            data: ref("User"),
            errors: [404]
        })
    }
};

// ============================================
// GENRE, STUDIO AND ANIME CRUDS
// ============================================

function addCatalogRoutes({
    base,
    tag,
    name,
    schema,
    request,
    params,
    listData
}) {
    paths[base] = {
        get: operation({
            tag,
            summary: `Get all ${name} and search`,
            params,
            data: listData || array(ref(schema)),
            errors: [400]
        }),

        post: operation({
            tag,
            summary: `Create ${name}`,
            description: "Requires ADMIN role.",
            auth: true,
            body: request,
            data: ref(schema),
            status: 201,
            errors: [404, 409]
        })
    };

    paths[`${base}/{id}`] = {
        get: operation({
            tag,
            summary: `Get ${name} by ID`,
            params: [pathId],
            data: ref(schema),
            errors: [400, 404]
        }),

        put: operation({
            tag,
            summary: `Update ${name}`,
            description: "Requires ADMIN role.",
            auth: true,
            params: [pathId],
            body: request,
            data: ref(schema),
            errors: [404, 409]
        }),

        delete: operation({
            tag,
            summary: `Delete ${name}`,
            description: "Requires ADMIN role.",
            auth: true,
            params: [pathId],
            errors: [400, 404, 409]
        })
    };
}

addCatalogRoutes({
    base: "/api/genres",
    tag: "Genres",
    name: "genre",
    schema: "Genre",
    request: "GenreRequest",
    params: [searchParam(80)]
});

addCatalogRoutes({
    base: "/api/studios",
    tag: "Studios",
    name: "studio",
    schema: "Studio",
    request: "StudioRequest",
    params: [searchParam(120)]
});

addCatalogRoutes({
    base: "/api/anime",
    tag: "Anime",
    name: "anime",
    schema: "Anime",
    request: "AnimeRequest",
    params: [
        searchParam(200),
        queryParam("genre_id", id, "Filter by genre"),
        queryParam("studio_id", id, "Filter by studio"),
        queryParam(
            "season_year",
            integer(2020),
            "Filter by release year"
        ),
        queryParam(
            "airing_status",
            string("FINISHED"),
            "Filter by airing status"
        ),
        queryParam(
            "page",
            integer(1, {
                minimum: 1,
                maximum: 100000,
                default: 1
            }),
            "Page number"
        ),
        queryParam(
            "limit",
            integer(20, {
                minimum: 1,
                maximum: 100,
                default: 20
            }),
            "Items per page"
        )
    ]
});

// Pagination metadata
paths["/api/anime"].get.responses[200] = response(
    "Anime retrieved successfully",
    object({
        success: boolean,
        message: string("Anime retrieved successfully"),
        data: array(ref("Anime")),
        pagination: {
            type: "object",
            additionalProperties: true,
            description: "Pagination metadata"
        }
    })
);

// ============================================
// REVIEW AND RATING
// ============================================

paths["/api/reviews"] = {
    get: operation({
        tag: "Reviews",
        summary: "Get active reviews and search",
        params: [
            searchParam(200),
            queryParam(
                "anime_id",
                id,
                "Filter by anime"
            )
        ],
        data: array(ref("Review")),
        errors: [400]
    }),

    post: operation({
        tag: "Reviews",
        summary: "Create anime review",
        description: "Requires USER role. One review per user per anime.",
        auth: true,
        body: "ReviewRequest",
        data: ref("Review"),
        status: 201,
        errors: [404, 409]
    })
};

paths["/api/reviews/me"] = {
    get: operation({
        tag: "Reviews",
        summary: "Get personal reviews",
        description: "Requires USER role.",
        auth: true,
        data: array(ref("Review"))
    })
};

paths["/api/reviews/rating/{id}"] = {
    get: operation({
        tag: "Reviews",
        summary: "Get anime average rating",
        params: [{
            ...pathId,
            description: "Anime ID"
        }],
        data: ref("Rating"),
        errors: [400, 404]
    })
};

paths["/api/reviews/{id}"] = {
    get: operation({
        tag: "Reviews",
        summary: "Get active review by ID",
        params: [pathId],
        data: ref("Review"),
        errors: [400, 404]
    }),

    put: operation({
        tag: "Reviews",
        summary: "Update personal review",
        description: "Requires USER role and review ownership.",
        auth: true,
        params: [pathId],
        body: "ReviewUpdateRequest",
        data: ref("Review"),
        errors: [404]
    }),

    delete: operation({
        tag: "Reviews",
        summary: "Delete personal review",
        description: "Requires USER role and review ownership.",
        auth: true,
        params: [pathId],
        errors: [400, 404]
    })
};

// ============================================
// WATCHLIST
// ============================================

paths["/api/watchlist"] = {
    get: operation({
        tag: "Watchlist",
        summary: "Get personal watchlist and search",
        description: "Requires USER role.",
        auth: true,
        params: [
            searchParam(200),
            queryParam(
                "watch_status",
                watchStatus,
                "Filter by watch status"
            )
        ],
        data: array(ref("Watchlist")),
        errors: [400]
    }),

    post: operation({
        tag: "Watchlist",
        summary: "Add anime to watchlist",
        description: "Requires USER role.",
        auth: true,
        body: "WatchlistRequest",
        data: ref("Watchlist"),
        status: 201,
        errors: [404, 409]
    })
};

paths["/api/watchlist/{id}"] = {
    get: operation({
        tag: "Watchlist",
        summary: "Get personal watchlist item",
        auth: true,
        params: [pathId],
        data: ref("Watchlist"),
        errors: [400, 404]
    }),

    put: operation({
        tag: "Watchlist",
        summary: "Update watchlist status",
        auth: true,
        params: [pathId],
        body: "WatchlistUpdateRequest",
        data: ref("Watchlist"),
        errors: [404]
    }),

    delete: operation({
        tag: "Watchlist",
        summary: "Remove anime from watchlist",
        auth: true,
        params: [pathId],
        errors: [400, 404]
    })
};

// ============================================
// ADMIN MANAGEMENT
// ============================================

paths["/api/admin/dashboard"] = {
    get: operation({
        tag: "Admin",
        summary: "Get dashboard statistics",
        description: "Requires ADMIN role.",
        auth: true,
        data: ref("Dashboard")
    })
};

paths["/api/admin/users"] = {
    get: operation({
        tag: "Admin",
        summary: "Get and search user accounts",
        description: "Requires ADMIN role.",
        auth: true,
        params: [searchParam(150)],
        data: array(ref("User")),
        errors: [400]
    })
};

paths["/api/admin/users/{id}/status"] = {
    patch: operation({
        tag: "Admin",
        summary: "Activate or deactivate user",
        description: "Requires ADMIN role.",
        auth: true,
        params: [pathId],
        body: "UserStatusRequest",
        data: ref("User"),
        errors: [404]
    })
};

paths["/api/admin/reviews"] = {
    get: operation({
        tag: "Admin",
        summary: "Get all reviews for moderation",
        description: "Requires ADMIN role.",
        auth: true,
        params: [
            queryParam(
                "status",
                reviewStatus,
                "Filter by review status"
            )
        ],
        data: array(ref("Review")),
        errors: [400]
    })
};

paths["/api/admin/reviews/{id}/status"] = {
    patch: operation({
        tag: "Admin",
        summary: "Moderate anime review",
        description: "Requires ADMIN role.",
        auth: true,
        params: [pathId],
        body: "ReviewStatusRequest",
        data: ref("Review"),
        errors: [404]
    })
};

// ============================================
// KURIAI CHATBOT
// ============================================

paths["/api/chatbot"] = {
    post: operation({
        tag: "KuriAI Chatbot",
        summary: "Get anime recommendations",
        description: "Keyword-based anime recommendations from the KuriReview database.",
        auth: true,
        body: "ChatbotRequest",
        direct: "Chatbot",
        errors: [429]
    })
};

// ============================================
// SWAGGER CONFIGURATION
// ============================================

const options = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "KuriReview REST API",
            version: "1.0.0",
            description: `
KuriReview is a REST API for anime catalogs,
ratings, reviews, personal watchlists,
administrator management, and anime recommendations.

Final Project Pengembangan Web Service (PWS).

Developer: Resya Glamoda Suhendri
NIM: 20240140091
            `
        },

        servers: [
            {
                url: "/",
                description: "Current API server"
            }
        ],

        tags: [
            { name: "System" },
            { name: "Authentication" },
            { name: "Genres" },
            { name: "Studios" },
            { name: "Anime" },
            { name: "Reviews" },
            { name: "Watchlist" },
            { name: "Admin" },
            { name: "KuriAI Chatbot" }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            },

            schemas
        },

        paths
    },

    apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;