
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const data = new Schema({
    Name: String,
    Email: String,
    password: String
});

module.exports = mongoose.model("user", data);