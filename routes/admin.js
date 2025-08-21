const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const adminAuth = require('../middleware/adminAuth');

router.get('/login', adminAuth.isLogin, adminController.loadLogin);
router.post('/login', adminAuth.isLogin, adminController.login);
router.get('/logout', adminAuth.checkSession, adminController.logout);

router.get('/dashboard', adminAuth.checkSession, adminController.loadDashboard);

// Update these routes to match your frontend URLs:
router.post('/add-user', adminAuth.checkSession, adminController.addUser);
router.post('/edit-user', adminAuth.checkSession, adminController.editUser);
router.get('/delete-user/:id', adminAuth.checkSession, adminController.deleteUser);

module.exports = router;