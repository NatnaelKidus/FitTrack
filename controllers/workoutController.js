const Workout = require('../models/workout');

// Retrieve and display all workouts
exports.getWorkouts = async (req, res, next) => {
    try {
        const workouts = await Workout.find();

        res.render('workouts/index', {
            title: 'My Workouts',
            workouts: workouts
        });

    } catch (error) {
        next(error);
    }
};

// Display the add workout form
exports.getAddWorkout = (req, res) => {
    res.render('workouts/add', {
        title: 'Add Workout'
    });
};

// Create and save a new workout
exports.addWorkout = async (req, res, next) => {
    try {
        const workout = new Workout({
            exerciseName: req.body.exerciseName,
            muscleGroup: req.body.muscleGroup,
            sets: req.body.sets,
            reps: req.body.reps,
            weight: req.body.weight,
            workoutDate: req.body.workoutDate,
            notes: req.body.notes
        });

        await workout.save();

        res.redirect('/workouts');
    } catch (error) {
        next(error);
    }
};

// Retrieve a specific workout and display the edit form
exports.getEditWorkout = async (req, res, next) => {
    try {
        const workout = await Workout.findById(req.params.id);

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        res.render('workouts/edit', {
            title: 'Edit Workout',
            workout: workout
        });

    } catch (error) {
        next(error);
    }
};

// Update an existing workout in the database
exports.updateWorkout = async (req, res, next) => {
    try {
        const workout = await Workout.findByIdAndUpdate(
            req.params.id,
            {
                exerciseName: req.body.exerciseName,
                muscleGroup: req.body.muscleGroup,
                sets: req.body.sets,
                reps: req.body.reps,
                weight: req.body.weight,
                workoutDate: req.body.workoutDate,
                notes: req.body.notes
            },
            { runValidators: true }
        );

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        res.redirect('/workouts');

    } catch (error) {
        next(error);
    }
};

// Delete a workout from the database
exports.deleteWorkout = async (req, res, next) => {
    try {
        const workout = await Workout.findByIdAndDelete(req.params.id);

        if (!workout) {
            return res.status(404).send('Workout not found');
        }

        res.redirect('/workouts');

    } catch (error) {
        next(error);
    }
};