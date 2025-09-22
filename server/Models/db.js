import mongoose from "mongoose";

const mongo_url = process.env.MONGO_URL

if (!mongo_url) {
    console.error('❌ MONGO_CONN environment variable is not defined.');
    process.exit(1);
}

// Connecting with MongoDB
mongoose.connect(mongo_url)
    .then(() => {
        console.log('✅ MongoDB Connected....');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Error: ', err);
        process.exit(1); // Exit if DB connection fails
    })