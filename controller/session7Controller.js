const express = require('express');
const router = express.Router();
const Student  = require('../models/studentModel');
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

router.get('/', async function(req, res, next) {
    res.render('session7');
});
// listing all the students
router.get('/list', async (req,res) =>{
    try{
        const students = await Student.find({});
        res.status(200).json({success: true, result : students});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});
// add student
router.post('/add', upload.single('profilePic'),async (req,res) =>{
    try{
        const addStudent = {
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            city: req.body.city,
            birthDate: req.body.birthDate,
            profilePic: req.file.filename
        };
        const students = await Student.create(addStudent);
        res.status(200).json({success: true, message:'Student added Successfully.', result: students});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// Edit student
router.put('/update/:id', upload.single('profilePic'),async (req,res) =>{
    try{
        const {id} = req.params;
        const editStudent = {
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            city: req.body.city,
            birthDate: req.body.birthDate,
            profilePic: req.file.filename
        };
        const student =  await Student.findById(id);
        if(!student){
            res.status(404).json({message: 'Student not found'});
        }
        await Student.findByIdAndUpdate(id,editStudent);
        const updatedStudent =  await Student.findById(id);

        res.status(200).json({success: true, message:'Student updated Successfully.', result: updatedStudent});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// get single student detail
router.get('/getSingleStudent/:id', async (req,res) =>{
    try{
        const {id} = req.params;
        const student =  await Student.findById(id);
        res.status(200).json({success: true, result : student});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// delete the student
router.delete('/delete/:id', async(req, res) => {
    try{
        const {id} = req.params;
        const student  = await Student.findByIdAndDelete(id);
        if(student){
            res.status(200).json({success: true, message: 'Student deleted successfully.'});
        }
        res.status(200).json({message :'Student not found'});
    }catch(error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;