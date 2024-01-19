const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
    country: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true
        },
    },
    students: {
        year: {
            type: Number,
            required: true
        },
        number: {
            type: Number, required: true
        },
    },
});

const University = mongoose.model('University',universitySchema);

module.exports = University;