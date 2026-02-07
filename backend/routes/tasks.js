const express = require('express');
const router = express.Router();

// Mock database for tasks
let mockTasks = {};

// Get all tasks for a user
router.get('/:userId', (req, res) => {
  try {
    const userId = req.params.userId;
    const tasks = mockTasks[userId] || [];
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create a new task
router.post('/', (req, res) => {
  try {
    const { userId, title, description, priority, deadline, estimatedHours, subject } = req.body;

    if (!mockTasks[userId]) {
      mockTasks[userId] = [];
    }

    const task = {
      _id: 'task-' + Date.now(),
      userId,
      title,
      description,
      priority,
      deadline,
      estimatedHours,
      subject,
      status: 'Pending',
      createdAt: new Date()
    };

    mockTasks[userId].push(task);
    res.status(201).json({ message: 'Task created', task });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update a task
router.put('/:taskId', (req, res) => {
  try {
    const taskId = req.params.taskId;
    const userId = req.body.userId;

    if (!mockTasks[userId]) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const taskIndex = mockTasks[userId].findIndex(t => t._id === taskId);
    if (taskIndex === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }

    mockTasks[userId][taskIndex] = { ...mockTasks[userId][taskIndex], ...req.body };
    res.json({ message: 'Task updated', task: mockTasks[userId][taskIndex] });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete a task
router.delete('/:taskId', (req, res) => {
  try {
    const taskId = req.params.taskId;
    const userId = req.body.userId;

    if (!mockTasks[userId]) {
      return res.status(404).json({ message: 'Task not found' });
    }

    mockTasks[userId] = mockTasks[userId].filter(t => t._id !== taskId);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;