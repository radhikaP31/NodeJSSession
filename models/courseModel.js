const mongoose = require('mongoose');

const courseSchema = mongoose.Schema(
    {
        university: {
            type: String,
        },
        name: {
            type: String,
        },
        level: {
            type: String,
        }
    }
);

const Course = mongoose.model('Course',courseSchema);

module.exports = Course;