const mongoose = require('mongoose');


//  Schema

const courseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    Instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Instructor'
    },
        })

    // MODEL
    
    const Course = mongoose.model('Course',courseSchema);

    module.exports = Course;
