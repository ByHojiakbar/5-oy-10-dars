
const { default: mongoose } = require("mongoose");
const { globalError } = require("shokhijakhon-error-handler");

async function dbConnection() {
try {
    mongoose.connect("mongodb://127.0.0.1/lesson-10")
    console.log("Db connected");
    
} catch (err) {
    return globalError(err, res)
}
}
module.exports = dbConnection
