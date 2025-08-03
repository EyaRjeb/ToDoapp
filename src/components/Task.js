import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (newDescription.trim() === '') return;
    dispatch(editTask(task.id, newDescription));
    setIsEditing(false);
  };

  return (
    <li style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
      <input type="checkbox" checked={task.isDone} onChange={handleToggle} />

      {isEditing ? (
        <>
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button onClick={handleSave}>✅</button>
        </>
      ) : (
        <>
          <span style={{ marginLeft: '10px' }}>{task.description}</span>
          <button onClick={handleEdit} style={{ marginLeft: '10px' }}>✏️</button>
        </>
      )}
    </li>
  );
}

export default Task;
