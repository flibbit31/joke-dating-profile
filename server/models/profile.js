const mongoose = require('mongoose');

const profileSchema = mongoose.Schema({
    id: { type: String, required: true },
    firstName: { type: String, required: true },
    middleName: { type: String },
    lastName: { type: String },
    nickName: { type: String, required: true },
    hobby: { type: String, required: true },
    color: { type: String },
    food: { type: String, required: true },
    chickenJoke: { type: String, required: true },
    greenFlag: { type: String, required: true },
    redFlag: { type: String, required: true },
    mathProblem: { type: String, required: true }
});

module.exports = mongoose.model('Profile', profileSchema);