const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGODB_URL)
        .then(() => {
            console.log("DB connected");
        })
        .catch((err) => {
            console.error("DB connection error:", err);
        });
}

module.exports = connectDB;
