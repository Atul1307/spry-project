import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteTask } from '../store/taskSlice'

const TasksList = ({onEdit, filteredTasks}) => {

    const tasks = useSelector((state) => state.tasks)
    const [statusFilter, setStatusFilter] = useState("")
    const [sortOrder, setSortOrder] = useState("")
    let displayTasks = filteredTasks ? [...filteredTasks] : [...tasks];

    if (statusFilter) {
        displayTasks = displayTasks.filter(
            (task) => task.status === statusFilter
        );
    }

    const dispatch = useDispatch()
    const handleDelete = (id) => {
        dispatch(deleteTask(id))
    }

    const handleChange = (e) => {
        setStatusFilter(e.target.value)
    }

    const handleSort = () => {
        setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    };

    if (sortOrder === "asc") {
        displayTasks.sort(
            (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
        );
        } else if (sortOrder === "desc") {
        displayTasks.sort(
            (a, b) => new Date(b.dueDate) - new Date(a.dueDate)
        );
    }

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border border-yellow-300';
            case 'in-progress':
                return 'bg-blue-100 text-blue-800 border border-blue-300';
            case 'completed':
                return 'bg-green-100 text-green-800 border border-green-300';
            default:
                return 'bg-slate-100 text-slate-800';
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    }

  return (
    <div className='mt-6'>
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6'>
            <h2 className='text-2xl font-bold text-slate-900'>Tasks List</h2>
            <div className='flex gap-3 w-full md:w-auto'>
                <select className='border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white flex-1 md:flex-none' onChange={handleChange}>
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
                <button onClick={handleSort} className='bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200 whitespace-nowrap'>
                    Sort {sortOrder && `(${sortOrder === 'asc' ? '↑' : '↓'})`}
                </button>
            </div>
        </div>

        {displayTasks.length === 0 ? (
            <div className='text-center py-12 bg-slate-50 rounded-lg'>
                <p className='text-slate-500 text-lg'>No tasks available</p>
            </div>
        ) : (
            <div className='overflow-x-auto'>
                <table className='w-full'>
                    <thead>
                        <tr className='border-b-2 border-slate-300 bg-slate-50'>
                            <th className='text-left p-4 font-semibold text-slate-700'>Title</th>
                            <th className='text-left p-4 font-semibold text-slate-700'>Description</th>
                            <th className='text-left p-4 font-semibold text-slate-700'>Status</th>
                            <th className='text-left p-4 font-semibold text-slate-700'>Due Date</th>
                            <th className='text-center p-4 font-semibold text-slate-700'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayTasks.map((task) => (
                            <tr key={task.id} className='border-b border-slate-200 hover:bg-slate-50 transition-colors duration-150'>
                                <td className='p-4 font-medium text-slate-900'>{task.title}</td>
                                <td className='p-4 text-slate-600'>{task.description || '—'}</td>
                                <td className='p-4'>
                                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                                        {task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                    </span>
                                </td>
                                <td className='p-4 text-slate-600'>{formatDate(task.dueDate)}</td>
                                <td className='p-4'>
                                    <div className='flex justify-center gap-2'>
                                        <button 
                                            className='bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-sm' 
                                            onClick={() => onEdit(task)}
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            className='bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-sm' 
                                            onClick={() => handleDelete(task.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
    </div>
  )
}

export default TasksList