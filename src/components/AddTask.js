import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/actions';

const AddTask = () => {
  const [desc, setDesc] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!desc) return;
    dispatch(addTask({ id: Date.now(), description: desc, isDone: false }));
    setDesc('');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="New task" />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTask;
