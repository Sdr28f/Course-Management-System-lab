const router = require('express').Router();
const Instructor = require('../models/instructor')


//// READ PART 1 
router.get('/',async(req,res)=>{
    const allInstructors = await Instructor.find();
    res.render('all-instructors.ejs',{allInstructors:allInstructors});
})


//// CREATE
router.get('/new',(req,res)=>{
    res.render('create-instructor.ejs')
})

router.post('/',async(req,res)=>{
   
    try{
         const createdInstructor = await Instructor.create(req.body)
    res.redirect('/instructors')
    }
    
    catch(err){
        console.log(error)
    }
})

// READ PART 2 (ShOW DETAILS)
router.get('/:id',async(req,res)=>{
    const foundInstructor = await Instructor.findById(req.params.id);
    res.render('instructor-details.ejs',{foundInstructor: foundInstructor});
})

// DELETE
router.post('/delete/:id',async(req,res)=>{
    const deleteInstructor = await Instructor.findByIdAndDelete(req.params.id)
    res.redirect('/instructors');
})
// UPDATE
router.get('/:id/edit',async(req,res)=>{
    const editInstructor = await Instructor.findById(req.params.id);
    res.render('edit-instructor.ejs',{editInstructor:editInstructor});
})

router.post('/update/:id',async(req,res)=>{
    await Instructor.findByIdAndUpdate(req.params.id,req.body);
    res.redirect('/instructors/'+ req.params.id);
})

module.exports = router;