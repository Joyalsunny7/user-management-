const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');

router.get('/login', userController.loadLogin);
router.post('/login', userController.loginUser)
router.get('/register', userController.loadregister);
router.post('/register', userController.registerUser);
router.get('/home',userController.loadHome );
router.post('/logout', userController.logoutUser);



module.exports = router;
