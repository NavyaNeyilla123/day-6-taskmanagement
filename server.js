require("dotenv").config();
const app = require("./src/app");
const db = require("./src/config/database");
const PORT = process.env.PORT || 5000;
db.query("SELECT 1")
    .then(() => {
        console.log("MySQL connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    });
