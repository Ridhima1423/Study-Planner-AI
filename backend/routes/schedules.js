const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');

// Get all schedules for a user
router.get('/:userId', async (req, res) => {
  try {
    const schedules = await Schedule.find({ userId: req.params.userId })
      .populate('taskId')
      .sort({ scheduledDate: 1 });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create a new schedule
router.post('/', async (req, res) => {
  try {
    const { userId, taskId, scheduledDate, startTime, endTime, aiSuggested, notes } = req.body;

    const schedule = new Schedule({
      userId,
      taskId,
      scheduledDate,
      startTime,
      endTime,
      aiSuggested,
      notes
    });

    await schedule.save();
    res.status(201).json({ message: 'Schedule created', schedule });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update a schedule
router.put('/:scheduleId', async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndUpdate(req.params.scheduleId, req.body, { new: true });
    res.json({ message: 'Schedule updated', schedule });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete a schedule
router.delete('/:scheduleId', async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.scheduleId);
    res.json({ message: 'Schedule deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;