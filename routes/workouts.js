const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');

// Display all workout records
router.get('/', workoutController.getWorkouts);
// Display the add workout form
router.get('/add', workoutController.getAddWorkout);

// Process the submitted workout form
router.post('/add', workoutController.addWorkout);
// Display the edit workout form
router.get('/edit/:id', workoutController.getEditWorkout);

// Process the updated workout information
router.post('/edit/:id', workoutController.updateWorkout);
// Delete a selected workout
router.post('/delete/:id', workoutController.deleteWorkout);

module.exports = router;

