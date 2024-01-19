const mongoose = require('mongoose');

const studentSchema = mongoose.Schema(
    {
        //name, email, mobile, cityId, birthDate, profilePic
        name:{
            type: String,
            required : [true, "Please enter an user name"],
        },
        email: {
            type: String,
        },
        mobile: {
            type: Number,
        },
        city: {
            type: String,
        },
        birthDate: {
            type: Date,
        },
        profilePic: {
            type: String,
        }
    },{
        timestamps : true
    }
);

const Student = mongoose.model('Student',studentSchema);

module.exports = Student;