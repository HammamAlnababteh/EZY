import pool from "./db.js";

const seedPlans = async () => {
    try {
        await pool.connect();

        const plans = [
            { name: "College Program", price: 20000, quota: 5, description: "For Colleges & Universities" },
            { name: "Employee Program", price: 50000, quota: 10, description: "1-1 Individuals, Choose Timings" },
            { name: "Complete Transformation", price: 75000, quota: 999, description: "Flexible Timings, All Access" }
        ];

        for (const plan of plans) {
            // Check if exists
            const res = await pool.query("SELECT id FROM plans WHERE name = $1", [plan.name]);
            if (res.rows.length === 0) {
                await pool.query(
                    "INSERT INTO plans (name, price, course_quota, description) VALUES ($1, $2, $3, $4)",
                    [plan.name, plan.price, plan.quota, plan.description]
                );
                console.log(`✅ Plan ${plan.name} created.`);
            } else {
                console.log(`ℹ️ Plan ${plan.name} already exists.`);
            }
        }
        process.exit();
    } catch (err) {
        console.error("❌ Seeding failed:", err);
        process.exit(1);
    }
};

seedPlans();
