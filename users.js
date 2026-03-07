const express = require('express');
const router = express.Router();



application.get('/', (req, res) =>{
    res.send('User List');
});

application.get('/new', (req, res) =>{
    res.send('User New Form');
});

module.exports = router;