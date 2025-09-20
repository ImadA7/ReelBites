const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect("mongodb://127.0.0.1:27017/zomato")
        .then(() => {
            console.log("DB connected");
        })
        .catch((err) => {
            console.error("DB connection error:", err);
        });
}

module.exports = connectDB;
