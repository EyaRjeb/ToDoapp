import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/actions';

function TaskList() {
  const tasks = useSelector(state => state.tasks);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'DONE') return task.isDone;
    if (filter === 'NOT_DONE') return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="filter-buttons">
  <button
    className={filter === 'ALL' ? 'active' : ''}
    onClick={() => dispatch(setFilter('ALL'))}
  >
    Tous
  </button>
  <button
    className={filter === 'DONE' ? 'active done' : ''}
    onClick={() => dispatch(setFilter('DONE'))}
  >
    Effectués
  </button>
  <button
    className={filter === 'NOT_DONE' ? 'active' : ''}
    onClick={() => dispatch(setFilter('NOT_DONE'))}
  >
    Non effectués
  </button>
</div>


      <ul>
        {filteredTasks.map(task => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
