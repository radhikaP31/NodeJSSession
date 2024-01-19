const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const sequelize  = require('../database');
const { Op } = require('sequelize');
const University  = require('../models/universityModel');
const Course  = require('../models/courseModel');

router.get('/', async function(req, res, next) {
    let matchData = await University.aggregate([
        { $match : { country : 'Spain', city : 'Salamanca' } }
    ]);
    let projectData = await University.aggregate([
        { $project : { _id : 0, country : 1, city : 1, name : 1 } } // 0 for not select, 1 for select
    ]);
    let groupData = await University.aggregate([
        { $group : { _id : '$name', totaldocs : { $sum : 1 } } }
    ]);
    let groupCountData = await University.aggregate([
        { $group : { _id : '$name', totaldocs : { $sum : 1 } } },
        { $count: 'documentCount' }
    ]);
    /* let outData = await University.aggregate([
        { $group : { _id : '$name', totaldocs : { $sum : 1 } } },
        { $out : 'aggResults' }
    ]); */
    let unwindData = await University.aggregate([
        { $match : { name : 'USAL' } },
        { $unwind : '$students' }
    ]);
    let sortData = await University.aggregate([
        { $match : { name : 'USAL' } },
        { $unwind : '$students' },
        { $project : { _id : 0, 'students.year' : 1, 'students.number' : 1 } },
        { $sort : { 'students.number' : -1 } }
    ]);
    let limitData = await University.aggregate([
        { $match : { name : 'USAL' } },
        { $unwind : '$students' },
        { $project : { _id : 0, 'students.year' : 1, 'students.number' : 1 } },
        { $sort : { 'students.number' : -1 } },
        { $limit : 2 }
    ]);
    let addFieldData = await University.aggregate([
        { $match : { name : 'USAL' } },
        { $unwind : '$students' },
        { $project : { _id : 0, 'students.year' : 1, 'students.number' : 1 } },
        { $sort : { 'students.number' : -1 } },
        { $limit : 2 },
        { $addFields : { foundation_year : 1218 } }
    ]);
    let lookupData = await University.aggregate([
        { $match : { name : 'USAL' } },
        { $project : { _id : 0, 'name' : 1} },
        {
            $lookup : {
                from: 'courses',
                localField: 'name',
                foreignField: 'university',
                as: 'courses'
            }
        }
    ]);
    let sortByCountData = await Course.aggregate([
        { $sortByCount : '$level' }
    ]);
    let facetData = await University.aggregate([
        { $match: { name: 'USAL'} },
        {
            $lookup: {
                from: 'courses',
                localField: 'name',
                foreignField: 'university',
                as: 'courses'
            }
        },
        {
            $facet: {
                'countingLevels': [
                    { $unwind: '$courses'},
                    { $sortByCount: '$courses.level'},
                ],
                'yearWithLessStudent': [
                    { $unwind: '$students' },
                    { $project: { _id : 0, students: 1 } },
                    { $sort: { 'students.number' : 1 } },
                    { $limit: 1 }
                ]
            }
        }
    ]);
    //Get the total number of students that have ever belonged to each one of the universities
    let totalStudentData = await University.aggregate([
        { $unwind : '$students' },
        { $group : { _id: '$name', totalStudent: { $sum : '$students.number'}}},
        { $sort : { 'totalStudent' : -1 }}
    ]);
    res.render('session10',{ matchData, projectData, groupData, groupCountData, unwindData, sortData, limitData, addFieldData, lookupData, sortByCountData, facetData, totalStudentData});
});
module.exports = router;