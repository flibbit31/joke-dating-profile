var express = require('express');
var router = express.Router();

router.get('/', (req, res, next) => {
    res.status(200).json({ message: 'GET request test successful', profiles: [] });
});

router.post('/', (req, res, next) => {
    res.status(201).json({ message: 'POST request test successful', profile: req.body });
});

router.put('/:id', (req, res, next) => {
    res.status(204).json({
        message: 'PUT request test successful', profile: req.body 
    });
});

router.delete('/:id', (req, res, next) => {
    res.status(204).json({
        message: 'DELETE request test successful', profile: req.body
    });
});

module.exports = router;
