const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const sequelize  = require('../database');
const { Op } = require('sequelize');
const User  = require('../models/userModel');
const jwt = require("jsonwebtoken");
const authenticateToken = require("../middleware/authentication");

router.get('/', async function(req, res, next) {
    res.render('session8');
});

// listing all the users
router.get('/list', authenticateToken, async (req,res) =>{
    try{
        const users = await User.findAll();
        res.status(200).json({ success: true, result: users });
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// add user
router.post('/add', authenticateToken, async function(req, res) {
    try {
        const password = await bcrypt.hash(req.body.password, 10);

        const user = await User.findOne({
            where: {
              email: req.body.email,
            },
        });
        if(user) {
            res.status(200).json({success: false, message :'User is already register with this email.'});
        }

        const addUser = {
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            password: password,
            status: req.body.status
        };

        const newUser = await User.create(addUser);
        res.status(200).json({ success: true, message: 'User added successfully.', result: newUser
        });
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).json({ message: error.message, success: false });
    }
});

// Edit user
router.put('/update/:id', authenticateToken, async (req,res) =>{
    try{
        const {id} = req.params;
        const password = await bcrypt.hash(req.body.password, 10);
        const userData = await User.findOne({
            where: {
              [Op.and]: [
                sequelize.literal(`email = '${req.body.email}'`),
                sequelize.literal(`id != ${id}`)
              ]
            }
        });
        if(userData) {
            res.status(200).json({success: false, message :'User is already register with this email.'});
        }

        const editUser = {
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            password: password,
            status: req.body.status
        };
        const user = await User.findByPk(id);
        if(!user) {
            res.status(200).json({success: false, message :'User not found'});
        }
        await User.update(editUser,{
            where: {
              id: id,
            },
        });
        const updatedData = await User.findByPk(id);
        res.status(200).json({success: true, message:'User updated Successfully.', result: updatedData});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// get single user detail
router.get('/getSingleUser/:id', authenticateToken, async (req,res) =>{
    try{
        const {id} = req.params;
        const user = await User.findByPk(id);
        if(user) {
            res.status(200).json({success: true, result : user});
        }
        res.status(200).json({success: false, message :'User not found'});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

// delete the user
router.delete('/delete/:id', authenticateToken, async(req, res) => {
    try{
        const {id} = req.params;
        const deletedUser = await User.destroy({
            where: {
                id: id,
            },
        });
        if(deletedUser){
            res.status(200).json({success: true, message: 'User deleted successfully.'});
        }
        res.status(200).json({success: false, message :'User not found'});
    }catch(error) {
        res.status(500).json({message: error.message});
    }
});

router.post('/auth', async(req, res) => {
    try{
        const { username, password } = req.body;
        const user = await User.findOne({
            where: {
              email: username,
            },
        });
        if(!user) {
            res.status(200).json({success: false, message :'User not found.'});
        }

        const match = bcrypt.compare(password, user.password);
        let payload = { id: user.id || 0 };
        const token = jwt.sign(payload,process.env.TOKEN_SECRET);
        if (match) {
            res.status(200).json({success: true, message: 'Login successful.', token: token});
        } else {
            res.status(200).json({success: false, message: 'Incorrect password.' });
        }
    }catch(error){
        res.status(500).json({success: false, message : error.message});
    }
});

// Change user status
router.put('/change-status/:id', authenticateToken, async (req,res) =>{
    try{
        const {id} = req.params;
        const editUser = {
            status: req.body.status
        };
        const user = await User.findByPk(id);
        if(!user) {
            res.status(200).json({success: false, message :'User not found'});
        }
        await User.update(editUser,{
            where: {
              id: id,
            },
        });
        const updatedData = await User.findByPk(id);
        res.status(200).json({success: true, message:'User status updated Successfully.', result: updatedData});
    }catch(error){
        res.status(500).json({message : error.message});
    }
});

module.exports = router;