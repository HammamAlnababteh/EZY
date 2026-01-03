import pool from "../src/config/db.js";

const courses = [
    {
        title: "Angular JS",
        description: "A JavaScript-based open-source front-end web framework for developing single-page applications.",
        image_url: "/assets/Courses/image6.png",
        status: "Opened",
        popularity: 95,
    },
    {
        title: "AWS",
        description: "AWS Coaching and Certification helps you build and validate your skills so you can get more out of the cloud.",
        image_url: "/assets/Courses/group.png",
        status: "Opened",
        popularity: 98,
    },
    {
        title: "Vue JS",
        description: "An open-source model–view–viewmodel front end JavaScript framework for building user interfaces.",
        image_url: "/assets/Courses/image8.png",
        status: "Coming Soon",
        popularity: 80,
    },
    {
        title: "Power BI",
        description: "An interactive data visualization software developed by Microsoft.An interactive software developed by Microsoft.",
        image_url: "/assets/Courses/image11.png",
        status: "Opened",
        popularity: 90,
    },
    {
        title: "Python",
        description: "Python is an interpreted high-level general-purpose programming language.",
        image_url: "/assets/Courses/image12.png",
        status: "Opened",
        popularity: 99,
    },
    {
        title: "React JS",
        description: "React is a free and open-source front-end JavaScript library for building user interfaces.",
        image_url: "/assets/Courses/image10.png",
        status: "Opened",
        popularity: 100,
    },
    {
        title: "Software Testing",
        description: "The process of evaluating and verifying that a software product does what it is supposed to do.",
        image_url: "/assets/Courses/image13.png",
        status: "Archived",
        popularity: 60,
    },
    {
        title: "Core UI",
        description: "Learn the fastest way to build a modern dashboard for any platforms and browsers.",
        image_url: "/assets/Courses/Group 2145logos.png",
        status: "Coming Soon",
        popularity: 75,
    },
];

const seedCourses = async () => {
    try {
        console.log("Seeding courses...");

        // 1. Drop existing check constraint if it conflicts (assuming name 'courses_status_check')
        try {
            await pool.query("ALTER TABLE courses DROP CONSTRAINT IF EXISTS courses_status_check");
            // Add new flexible constraint or just leave it open. Let's add the new values.
            await pool.query("ALTER TABLE courses ADD CONSTRAINT courses_status_check CHECK (status IN ('draft', 'published', 'archived', 'Opened', 'Coming Soon', 'Archived'))");
            console.log("Updated status constraint.");
        } catch (e) {
            console.log("Constraint update notice:", e.message);
        }

        // 2. Add columns if missing
        await pool.query("ALTER TABLE courses ADD COLUMN IF NOT EXISTS popularity INTEGER DEFAULT 0");
        await pool.query("ALTER TABLE courses ADD COLUMN IF NOT EXISTS image_url VARCHAR(255)");


        for (const course of courses) {
            // Check if course exists
            const existing = await pool.query("SELECT id FROM courses WHERE title = $1", [course.title]);

            if (existing.rows.length === 0) {
                await pool.query(
                    "INSERT INTO courses (title, description, image_url, status, popularity) VALUES ($1, $2, $3, $4, $5)",
                    [course.title, course.description, course.image_url, course.status, course.popularity]
                );
                console.log(`Inserted: ${course.title}`);
            } else {
                await pool.query(
                    "UPDATE courses SET description = $1, image_url = $2, status = $3, popularity = $4 WHERE title = $5",
                    [course.description, course.image_url, course.status, course.popularity, course.title]
                );
                console.log(`Updated: ${course.title}`);
            }
        }

        console.log("Courses seeded successfully.");
        process.exit();
    } catch (err) {
        console.error("Error seeding courses:", err);
        process.exit(1);
    }
};

seedCourses();
