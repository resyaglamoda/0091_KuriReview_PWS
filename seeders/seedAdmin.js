require("dotenv").config({ quiet: true });

const bcrypt = require("bcrypt");
const { sequelize, User } = require("../models");

async function seedAdmin() {
    try {
        await sequelize.authenticate();

        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const password = process.env.ADMIN_PASSWORD;

        if (
            !name ||
            !email ||
            !password ||
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            throw new Error("Invalid admin configuration");
        }

        const existing = await User.findOne({
            where: { email }
        });

        if (existing) {
            if (existing.role !== "ADMIN") {
                throw new Error("Email belongs to a non-admin user");
            }

            console.log("Admin account already exists");
            return;
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const admin = await User.create({
            name,
            email,
            password_hash: passwordHash,
            role: "ADMIN",
            is_active: true
        });

        console.log("================================");
        console.log("KuriReview Admin Seeder");
        console.log("Admin ID:", admin.user_id);
        console.log("Email:", admin.email);
        console.log("Role:", admin.role);
        console.log("ADMIN SEEDING SUCCESSFUL");
        console.log("================================");
    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

seedAdmin();