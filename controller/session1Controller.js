const express = require('express');
const router = express.Router();
/* GET home page. */
router.get('/', async function(req, res, next) {
    const students = [
        {
            "name": "Jack",
            "marks": {
                "chemistry": 75,
                "physics": 80,
                "maths": 89
            }
        },
        {
            "name": "Jems",
            "marks": {
                "chemistry": 70,
                "physics": 60,
                "maths": 50
            }
        },
        {
            "name": "Jill",
            "marks": {
                "chemistry": 50,
                "physics": 40,
                "maths": 40
            }
        },
        {
            "name": "Juli",
            "marks": {
                "chemistry": 90,
                "physics": 30,
                "maths": 70
            }
        },
    ];
    const finalResult = await getStudentResult(students);
    res.render('session1', { finalResult: finalResult });
});

function getStudentResult(students = []) {
    let finalResult = [];
    students.forEach(student => {
        let marks = student.marks;
        let totalMarks = 0;
        let result = 'Pass';
        Object.keys(marks).forEach(subject => {
            if (marks[subject] < 35) {
                result = 'Fail';
            }
            totalMarks += marks[subject];
        });

        let percentage, grade;
        if (result == 'Pass') {
            percentage = (totalMarks / 3).toFixed(2);
            if (percentage >= 70) {
                grade = 'Distinction';
            } else if (percentage >= 60 && percentage < 70) {
                grade = 'First';
            } else if (percentage >= 50 && percentage < 60) {
                grade = 'Second';
            } else if (percentage >= 35 && percentage < 50) {
                grade = 'Third';
            }
        } else {
            percentage = grade = 'NA';
        }

        finalResult.push({
            'name': student.name,
            'totalMarks': totalMarks,
            'percentage': percentage,
            'result': result,
            'grade': grade
        });
    });

    return finalResult;
}

module.exports = router;
