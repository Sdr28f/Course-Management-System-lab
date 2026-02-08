
const router = require('express').Router();
const Course = require('../models/course');
const Instructor = require('../models/instructor');


// READ:

router.get('/',async(req,res)=>{

    const allCourses = await Course.find().populate('Instructor')
    res.render('all-courses.ejs',{allCourses:allCourses});
})



// Create:
router.get('/new',async(req,res)=>{
    const allInstructors = await Instructor.find();
    res.render('create-course.ejs',{allInstructors: allInstructors});
})
router.post('/',async(req,res)=>{
    try{
        const createdCourse = await Course.create(req.body)
        res.redirect('/course/new')
    }
    catch(err){
        console.log('error')
    }
})

// READ:
router.get('/:id',async(req,res)=>{
    const foundCourse = await Course.findById(req.params.id).populate('Instructor');
    res.render('course-details.ejs',{foundCourse:foundCourse})
})

//  DELETE:
router.post('/delete/:id',async(req,res)=>{
    const deletecourse = await Course.findByIdAndDelete(req.params.id);
    res.redirect('/course')
})

// Update:
router.get('/:id/edit',async(req,res)=>{
    const editCourse = await Course.findById(req.params.id)
    res.render('edit-course.ejs',{editCourse: editCourse})
})
router.post('/update/:id',async(req,res)=>{
    await Course.findByIdAndUpdate(req.params.id,req.body)
    res.redirect('/course/' + req.params.id)
})

module.exports = router;