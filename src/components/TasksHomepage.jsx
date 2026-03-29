import React, { useEffect, useState } from 'react'
import Form from './Form'
import { useSelector } from 'react-redux';
import TasksList from './TasksList';
import TaskStatusSummary from './TaskStatusSummary';

const TasksHomepage = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(false);

    const handleClick = () => {
        setModalOpen(true)
    }
    const tasks = useSelector((state) => state.tasks)

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    },[tasks])

  return (
    <div>
        <h1>Tasks homepage</h1>
        <TaskStatusSummary />
        <TasksList onEdit={(task) => {setEditingTask(task); setModalOpen(true)}}/>
        <button onClick={() => handleClick()} className='border p-1 rounded-lg'>Add a new task</button>
        {modalOpen && <Form setModalOpen={setModalOpen} editingTask={editingTask} setEditingTask={setEditingTask}/>}
    </div>
  )
}

export default TasksHomepage