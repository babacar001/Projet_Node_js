const mongoose = require('mongoose');
const { Schema } = mongoose;

const userShema = new Schema({
   email: {type: String, unique: true },
   firstname: {type: String, require: true},
   lastname: String,
   age: {type: Number, min: 0}
});

module.exports = mongoose.model("User", userShema);
