const mongoose = require('mongoose');

async function connectDB() {

    try {
        await mongoose.connect(process.env.Mongo_uri);
        console.log('Connected to your database....');     
    } 
    catch (error) {
        console.log('Error happening in connecting the database...',error);
    }
}

module.exports = connectDB;