// const express = require('express');
// const { getUserPendigForApproval, approveUser, rejectUser } = require('../controllers/adminController');
// const adminMiddleware = require('../middlewares/adminMiddleware');
// const router = express.Router();

// //get all the pending for approval requests
// //this is middle ware in pending
// //this is approve user adminMiddleware
// //this is reject user adminMiddleware
// router.get('/pending-for-approval',  getUserPendigForApproval);
// router.post('/approve-user',  approveUser);
// router.post('/reject-user',  rejectUser);
// module.exports = router;
const express = require('express');
const { getUserPendigForApproval, approveUser, rejectUser } = require('../controllers/adminController');
const router = express.Router();

// get all pending approval requests
router.get('/pending-for-approval', getUserPendigForApproval);

// approve user
router.post('/approve-user', approveUser);

// reject user
router.post('/reject-user', rejectUser);

module.exports = router;

