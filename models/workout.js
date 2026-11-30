const mongoose = require('mongoose');

// Define the structure of a workout document
const workoutSchema = new mongoose.Schema({
    exerciseName: {
        type: String,
        required: true
    },
    muscleGroup: {
        type: String,
        required: true
    },
    sets: {
        type: Number,
        required: true,
        min: 1
    },
    reps: {
        type: Number,
        required: true,
        min: 1
    },
    weight: {
        type: Number,
        required: true,
        min: 0
    },
    workoutDate: {
        type: Date,
        required: true
    },
    notes: {
        type: String
    }
});

// Export the workout model
module.exports = mongoose.model('Workout', workoutSchema);