const express = require('express');
const router = express.Router();
const session1Controller = require('../controller/session1Controller');
const session2Controller = require('../controller/session2Controller');
const session5Controller = require('../controller/session5Controller');
const session6Controller = require('../controller/session6Controller');
const session7Controller = require('../controller/session7Controller');
const session8Controller = require('../controller/session8Controller');
const session10Controller = require('../controller/session10Controller');
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('home');
});
router.use('/session1',session1Controller);
router.use('/session2',session2Controller);
router.use('/session5',session5Controller);
router.use('/session6',session6Controller);
router.use('/session7',session7Controller);
router.use('/session8',session8Controller);
router.use('/session10',session10Controller);

module.exports = router;