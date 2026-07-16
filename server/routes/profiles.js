var express = require('express');
var router = express.Router();

const Profile = require('../models/profile');

router.get('/', (req, res, next) => {
    //res.status(200).json({ message: 'GET request test successful', profiles: [] });
    Profile.find().then(profiles => {
        res.status(200).json({
            message: 'Retrieved profiles',
            profiles: profiles 
        });
    })
    .catch(error => {
        res.status(500).json({
            message: 'An error occurred',
            error: error
        });
    });
});

router.post('/', (req, res, next) => {
    //res.status(201).json({ message: 'POST request test successful', profile: req.body });
    const profile = new Profile(req.body);

    profile.save()
    .then(createdProfile => {
        res.status(201).json({
            message: 'Profile added successfully',
            profile: createdProfile
        });
    })
    .catch(error => {
        res.status(500).json({
            message: 'An error occurred',
            error: error
        });
    });
});

router.get('/:id', (req, res, next) => {
    Profile.findOne({ id: req.params.id })
    .then(profile => {
        res.status(200).json({
            message: 'Retrieved profile',
            profile: profile
        });
    })
    .catch(error => {
        res.status(500).json({
            message: 'An error occurred',
            error: error
        });
    });
});

router.put('/:id', (req, res, next) => {
    Profile.findOne({ id: req.params.id })
    .then(profile => {
        Profile.updateOne({ id: req.params.id }, req.body)
        .then(result => {
            res.status(204).json({
                message: 'Profile updated successfully'
            });
        })
        .catch(error => {
            res.status(500).json({
                message: 'An error occurred',
                error: error
            });
        });
    })
    .catch(error => {
        res.status(500).json({
            message: 'Profile not found.',
            error: error
        });
    });
});

router.delete('/:id', (req, res, next) => {
    Profile.findOne({ id: req.params.id })
    .then(profile => {
        Profile.deleteOne({ id: req.params.id })
        .then(result => {
            res.status(204).json({
                message: 'Profile deleted successfully'
            });
        })
        .catch(error => {
            res.status(500).json({
                message: 'An error occurred',
                error: error
            });
        });
    })
    .catch(error => {
        res.status(500).json({
            message: 'Profile not found',
            error: error
        });
    });
});

module.exports = router;
