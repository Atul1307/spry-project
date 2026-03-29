import React, { useState, useEffect } from 'react'
import Form from '../components/Form'
import { useSelector } from 'react-redux';
import TasksList from '../components/TasksList';
import TaskStatusSummary from '../components/TaskStatusSummary';

const AllTasks = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const tasks = useSelector((state) => state.tasks)

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    },[tasks])

    const handleClick = () => {
        setEditingTask(null)
        setModalOpen(true)
    }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-6'>
        <div className='max-w-7xl mx-auto'>
            <div className='mb-8'>
                <h1 className='text-4xl font-bold text-slate-900 mb-2'>Task Dashboard</h1>
                <p className='text-slate-600'>Manage and track all your tasks efficiently</p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8'>
                <TaskStatusSummary />
            </div>

            <div className='bg-white rounded-lg shadow-lg p-6'>
                <TasksList onEdit={(task) => {setEditingTask(task); setModalOpen(true)}}/>
            </div>

            <div className='mt-6'>
                <button onClick={handleClick} className='px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200'>
                    + Add New Task
                </button>
            </div>

            {modalOpen && <Form setModalOpen={setModalOpen} editingTask={editingTask} setEditingTask={setEditingTask}/>}
        </div>
    </div>
  )
}

export default AllTasks
