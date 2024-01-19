const express = require('express');
const router = express.Router();
const { query, validationResult, body } = require('express-validator');
/* GET home page. */
router.get('/', async function(req, res, next) {
    res.render('session5');
});
router.post('/submit', body('name').notEmpty().withMessage('Name is required.').escape(), (req, res) => {
    const result = validationResult(req);
    if (result.isEmpty()) {
        const name = req.body.name;
        const email = req.body.email;
        const message = req.body.message;

        let formData = 'Form submitted successfully!';
        formData += '<br>Name:'+name;
        formData += '<br>Email:'+email;
        formData += '<br>Message:'+message;
        res.send(formData);
    } else {
        // Extract the custom error message for the 'name' field
        const errors = result.array();
        console.log('errors',errors[0].msg);
        const errMsg = errors[0].msg;

        res.send({ errors: { name: errMsg } });
    }
});
module.exports = router;