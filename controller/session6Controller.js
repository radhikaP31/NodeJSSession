const express = require('express');
const router = express.Router();
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' });
const fs = require('fs');
const { v4: uuidv4 } = require("uuid");

router.get('/', async function(req, res, next) {
    res.render('session6');
});
// listing all the students
router.get('/list', async (req,res) =>{
    try{
        try {
            const rawData = fs.readFileSync('studentData.json');
            const students = JSON.parse(rawData);
            res.status(200).json({success: true, result : students});
        } catch (error) {
            res.status(500).json({success: false, message : 'Error reading JSON file:', error});
        }
    }catch(error){
        res.status(500).json({success: false, message : error.message});
    }
});
// add student
router.post('/add', upload.single('profilePic'),async (req,res) =>{
    try{
        const addStudent = {
            id: uuidv4(),
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            city: req.body.city,
            birthDate: req.body.birthDate,
            profilePic: req.file.filename
        };
        // Read existing data from the JSON file
        let jsonData = [];
        try {
            const rawData = fs.readFileSync('studentData.json');
            jsonData = JSON.parse(rawData);
        } catch (error) {
            res.status(500).json({success: false, message : 'Error reading JSON file:', error});
        }
        jsonData.push(addStudent);
        fs.writeFileSync('studentData.json', JSON.stringify(jsonData, null, 2));

        res.status(200).json({success: true, message:'Student added Successfully.', result: addStudent});
    }catch(error){
        res.status(500).json({success: false, message : error.message});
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
        // Read existing data from the JSON file
        let jsonData = [];
        try {
            const rawData = fs.readFileSync('studentData.json');
            jsonData = JSON.parse(rawData);
        } catch (error) {
            res.status(500).json({message : 'Error reading JSON file:', error});
        }
        const updatedJsonData = jsonData.map(record => {
            if (record.id === id) {
                return { ...record, ...editStudent };
            }
            return record;
        });
        if(updatedJsonData) {
            fs.writeFileSync('studentData.json', JSON.stringify(updatedJsonData, null, 2));
            res.status(200).json({success: true, message:'Student updated Successfully.', result: editStudent});
        }
        res.status(200).json({success: false, message :'Student not found'});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// get single student detail
router.get('/getSingleStudent/:id', async (req,res) =>{
    try{
        const {id} = req.params;
        const rawData = fs.readFileSync('studentData.json');
        const student = JSON.parse(rawData);
        const studentData = student.find(student => student.id === id);
        if(studentData) {
            res.status(200).json({success: true, result : studentData});
        }
        res.status(200).json({success: false, message :'Student not found'});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// delete the student
router.delete('/delete/:id', async(req, res) => {
    try{
        const {id} = req.params;
        const rawData = fs.readFileSync('studentData.json');
        const student = JSON.parse(rawData);
        const studentIndex = student.findIndex(student => student.id === id);
        console.log('studentIndex',studentIndex);
        if(studentIndex !== -1) {
            student.splice(studentIndex, 1);
            fs.writeFileSync('studentData.json', JSON.stringify(student, null, 2));
            res.status(200).json({success: true, message: 'Student deleted successfully.'});
        }
        res.status(200).json({success: false, message :'Student not found'});
    }catch(error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;