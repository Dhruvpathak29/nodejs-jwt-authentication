var express = require('express');
var router = express.Router();
var {getstore , sedata , pudata , del,login }= require("../controller/userlog")
var auth = require('../middleware/token')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.post('/send',sedata);

router.post('/login', login);

router.get('/getdata', auth, getstore);

router.put('/update/:id', auth, pudata);

router.delete('/deldata/:id', auth, del);

module.exports = router;
