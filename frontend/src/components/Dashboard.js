import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LogOut, Plus, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import '../styles/Dashboard.css';
import Calendar from './Calendar';
import AISuggestions from './AISuggestions';

const Dashboard = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    deadline: '',
    estimatedHours: 1,
    subject: ''
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    const savedTasks = localStorage.getItem('tasks-' + localStorage.getItem('userId'));
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks([]);
    }
    setLoading(false);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.deadline) {
      alert('Please fill in title and deadline');
      return;
    }
    const userId = localStorage.getItem('userId');
    const task = {
      _id: 'task-' + Date.now(),
      userId,
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      deadline: newTask.deadline,
      estimatedHours: newTask.estimatedHours,
      subject: newTask.subject,
      status: 'Pending',
      createdAt: new Date()
    };
    const savedTasks = localStorage.getItem('tasks-' + userId);
    let allTasks = savedTasks ? JSON.parse(savedTasks) : [];
    allTasks.push(task);
    localStorage.setItem('tasks-' + userId, JSON.stringify(allTasks));
    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      deadline: '',
      estimatedHours: 1,
      subject: ''
    });
    setShowAddTask(false);
    fetchTasks();
  };

  const handleDeleteTask = (taskId) => {
    const userId = localStorage.getItem('userId');
    const savedTasks = localStorage.getItem('tasks-' + userId);
    let allTasks = savedTasks ? JSON.parse(savedTasks) : [];
    allTasks = allTasks.filter(t => t._id !== taskId);
    localStorage.setItem('tasks-' + userId, JSON.stringify(allTasks));
    fetchTasks();
  };

  const handleEditTask = (task) => {
    setEditingTaskId(task._id);
    setEditTask({ ...task });
  };

  const handleSaveEditTask = (e) => {
    e.preventDefault();
    if (!editTask.title || !editTask.deadline) {
      alert('Please fill in title and deadline');
      return;
    }
    const userId = localStorage.getItem('userId');
    const savedTasks = localStorage.getItem('tasks-' + userId);
    let allTasks = savedTasks ? JSON.parse(savedTasks) : [];
    const taskIndex = allTasks.findIndex(t => t._id === editingTaskId);
    if (taskIndex !== -1) {
      allTasks[taskIndex] = editTask;
    }
    localStorage.setItem('tasks-' + userId, JSON.stringify(allTasks));
    setEditingTaskId(null);
    setEditTask(null);
    fetchTasks();
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditTask(null);
  };

  const handleMarkComplete = (taskId) => {
    const userId = localStorage.getItem('userId');
    const savedTasks = localStorage.getItem('tasks-' + userId);
    let allTasks = savedTasks ? JSON.parse(savedTasks) : [];
    const taskIndex = allTasks.findIndex(t => t._id === taskId);
    if (taskIndex !== -1) {
      allTasks[taskIndex].status = allTasks[taskIndex].status === 'Completed' ? 'Pending' : 'Completed';
    }
    localStorage.setItem('tasks-' + userId, JSON.stringify(allTasks));
    fetchTasks();
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'High':
        return <AlertCircle size={18} style={{ color: '#ff6b6b' }} />;
      case 'Medium':
        return <Clock size={18} style={{ color: '#ffa500' }} />;
      case 'Low':
        return <CheckCircle size={18} style={{ color: '#51cf66' }} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>📚 Study Planner AI</h1>
          <p>Welcome, {user.name}</p>
        </div>
        <button className="logout-button" onClick={onLogout}>
          <LogOut size={20} />
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="tasks-section">
          <div className="section-header">
            <h2>Your Tasks</h2>
            <button 
              className="add-task-button"
              onClick={() => setShowAddTask(!showAddTask)}
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>

          {showAddTask && (
            <form onSubmit={handleAddTask} className="add-task-form">
              <div className="form-row">
                <input type="text" placeholder="Task Title" value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
                <select value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value})}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="form-row">
                <input type="text" placeholder="Subject/Course" value={newTask.subject} onChange={(e) => setNewTask({...newTask, subject: e.target.value})} />
                <input type="number" placeholder="Hours" value={newTask.estimatedHours} onChange={(e) => setNewTask({...newTask, estimatedHours: parseInt(e.target.value)})} min="1" />
              </div>
              <textarea placeholder="Description" value={newTask.description} onChange={(e) => setNewTask({...newTask, description: e.target.value})} rows="3" />
              <div className="form-row">
                <input type="date" value={newTask.deadline} onChange={(e) => setNewTask({...newTask, deadline: e.target.value})} required />
                <button type="submit" className="submit-button">Create Task</button>
              </div>
            </form>
          )}

          {loading ? (
            <p className="loading">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="empty-state">No tasks yet. Create your first task!</p>
          ) : (
            <div className="tasks-list">
              {tasks.map((task) => (
                <div key={task._id} className={`task-card priority-${task.priority} ${task.status === 'Completed' ? 'completed' : ''}`}>
                  <div className="task-header">
                    <div className="task-title-section">
                      {getPriorityIcon(task.priority)}
                      <h3>{task.title}</h3>
                    </div>
                    <div className="task-buttons">
                      <button className="complete-button" onClick={() => handleMarkComplete(task._id)} title={task.status === 'Completed' ? 'Mark as pending' : 'Mark as complete'}>
                        {task.status === 'Completed' ? '✅' : '⭕'}
                      </button>
                      <button className="edit-button" onClick={() => handleEditTask(task)}>✏️</button>
                      <button className="delete-button" onClick={() => handleDeleteTask(task._id)}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  {task.subject && <p className="task-subject">📖 {task.subject}</p>}
                  {task.description && <p className="task-description">{task.description}</p>}
                  <div className="task-footer">
                    <span className="task-deadline">📅 {new Date(task.deadline).toLocaleDateString()}</span>
                    <span className="task-hours">⏱️ {task.estimatedHours}h</span>
                    {task.status === 'Completed' && <span className="task-status">✅ Completed</span>}
                  </div>
                </div>
              ))}
              {editingTaskId && (
                <div className="edit-task-overlay">
                  <form onSubmit={handleSaveEditTask} className="edit-task-form">
                    <h3>Edit Task</h3>
                    <div className="form-row">
                      <input type="text" placeholder="Task Title" value={editTask.title} onChange={(e) => setEditTask({...editTask, title: e.target.value})} required />
                      <select value={editTask.priority} onChange={(e) => setEditTask({...editTask, priority: e.target.value})}>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                    <div className="form-row">
                      <input type="text" placeholder="Subject/Course" value={editTask.subject} onChange={(e) => setEditTask({...editTask, subject: e.target.value})} />
                      <input type="number" placeholder="Hours" value={editTask.estimatedHours} onChange={(e) => setEditTask({...editTask, estimatedHours: parseInt(e.target.value)})} min="1" />
                    </div>
                    <textarea placeholder="Description" value={editTask.description} onChange={(e) => setEditTask({...editTask, description: e.target.value})} rows="3" />
                    <div className="form-row">
                      <input type="date" value={editTask.deadline} onChange={(e) => setEditTask({...editTask, deadline: e.target.value})} required />
                    </div>
                    <div className="form-buttons">
                      <button type="submit" className="submit-button">Save Changes</button>
                      <button type="button" className="cancel-button" onClick={handleCancelEdit}>Cancel</button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>

        <Calendar tasks={tasks} />
        <AISuggestions tasks={tasks} />
      </div>
    </div>
  );
};

export default Dashboard;