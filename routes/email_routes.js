const express = require('express');
const { submitContactForm, submitDemoRequest } = require('../controllers/contactController');

const router = express.Router();

router.post('/contact', submitContactForm);
router.post('/request-demo', submitDemoRequest);

module.exports = router;