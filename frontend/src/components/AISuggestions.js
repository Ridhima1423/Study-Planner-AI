import React, { useState, useEffect } from 'react';
import { Zap, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import '../styles/AISuggestions.css';

const AISuggestions = ({ tasks }) => {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    generateSuggestions();
  }, [tasks]);

  const generateSuggestions = () => {
    if (tasks.length === 0) {
      setSuggestions([]);
      return;
    }

    // Sort tasks by priority and deadline
    const sortedTasks = [...tasks].sort((a, b) => {
      const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return new Date(a.deadline) - new Date(b.deadline);
    });

    // Generate AI suggestions
    const newSuggestions = [];

    // Suggestion 1: Focus on high priority tasks
    const highPriorityTasks = sortedTasks.filter(t => t.priority === 'High');
    if (highPriorityTasks.length > 0) {
      newSuggestions.push({
        id: 1,
        type: 'priority',
        title: 'Focus on High Priority Tasks',
        description: `You have ${highPriorityTasks.length} high priority task(s). Consider dedicating 2-3 hours today to complete: ${highPriorityTasks.slice(0, 2).map(t => t.title).join(', ')}`,
        icon: AlertCircle,
        color: '#ff6b6b'
      });
    }

    // Suggestion 2: Upcoming deadlines
    const urgentTasks = sortedTasks.filter(t => {
      const daysUntilDeadline = Math.ceil((new Date(t.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      return daysUntilDeadline <= 3 && daysUntilDeadline > 0;
    });
    if (urgentTasks.length > 0) {
      newSuggestions.push({
        id: 2,
        type: 'deadline',
        title: 'Urgent Deadlines Coming Up',
        description: `${urgentTasks.length} task(s) due within 3 days. Start working on "${urgentTasks[0].title}" immediately!`,
        icon: Clock,
        color: '#ffa500'
      });
    }

    // Suggestion 3: Study time estimation
    const totalHours = sortedTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
    if (totalHours > 0) {
      newSuggestions.push({
        id: 3,
        type: 'time',
        title: 'Total Study Time Needed',
        description: `You need approximately ${totalHours} hours to complete all tasks. Spread it over ${Math.ceil(totalHours / 2)} days for 2 hours per day.`,
        icon: TrendingUp,
        color: '#667eea'
      });
    }

    // Suggestion 4: Optimal study schedule
    if (sortedTasks.length > 0) {
      newSuggestions.push({
        id: 4,
        type: 'schedule',
        title: 'Recommended Daily Schedule',
        description: 'Start your day with high-priority tasks (2-3 hours), take a 15-min break, then work on medium-priority tasks. Save low-priority items for evening.',
        icon: Zap,
        color: '#51cf66'
      });
    }

    setSuggestions(newSuggestions);
  };

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className="suggestions-container">
      <div className="suggestions-header">
        <Zap size={24} />
        <h2>AI Study Recommendations</h2>
      </div>

      <div className="suggestions-grid">
        {suggestions.map((suggestion) => {
          const IconComponent = suggestion.icon;
          return (
            <div key={suggestion.id} className="suggestion-card">
              <div className="suggestion-icon" style={{ color: suggestion.color }}>
                <IconComponent size={24} />
              </div>
              <h3>{suggestion.title}</h3>
              <p>{suggestion.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AISuggestions;