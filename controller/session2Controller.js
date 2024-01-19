const express = require('express');
const router = express.Router();
/* GET home page. */
router.get('/', async function(req, res, next) {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    const usersData = Array.isArray(data) ? data : [];

    const firstUser = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const firstUserData = await firstUser.json();
    const firstUserDetails = Array.isArray(firstUserData) ? firstUserData : [];

    res.render('session2', { users: usersData, firstUserDetails: firstUserDetails });
});
module.exports = router;