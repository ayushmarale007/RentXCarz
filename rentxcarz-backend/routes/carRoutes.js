const express = require('express');
const router = express.Router();
const Car = require('../Models/car');

// @desc    Get all cars
// @route   GET /api/cars
router.get('/', async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// @desc    Add a new car
// @route   POST /api/cars
router.post('/', async (req, res) => {
  try {
    const newCar = new Car(req.body);
    await newCar.save();
    res.status(201).json(newCar);
  } catch (err) {
    res.status(400).json({ error: 'Failed to add car' });
  }
});

module.exports = router;
