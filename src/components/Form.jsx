import React, { useEffect } from 'react'
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { addTask, updateTask } from '../store/taskSlice';

const Form = ({setModalOpen, editingTask, setEditingTask}) => {
    const {register, handleSubmit, formState:{errors}, reset} = useForm();
    
    const dispatch = useDispatch()
    const onSubmit = (data) => {
        if(editingTask){
            dispatch(updateTask({id: editingTask.id, ...data}))
        }else{
            dispatch(addTask(data))
        }
        setModalOpen(false)
        setEditingTask(null)
    }

    useEffect(() => {
        if(editingTask){
            reset(editingTask)
        }
    },[editingTask, reset])

  return (
    <div className='fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4'>
        <form onSubmit={handleSubmit(onSubmit)} className='bg-white rounded-lg shadow-2xl p-6 md:p-8 flex flex-col gap-6 w-full max-w-md relative'>
            <button 
              type="button" 
              className='absolute top-4 right-4 text-slate-500 hover:text-slate-700 text-2xl font-light w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors' 
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>

            <div>
              <h2 className='text-2xl font-bold text-slate-900'>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
              <p className='text-slate-600 text-sm mt-1'>Fill in the details to {editingTask ? 'update' : 'create'} your task</p>
            </div>

            <div className='flex flex-col gap-2'>
                <label className='font-semibold text-slate-800'>Title *</label>
                <input 
                  type='text' 
                  className='border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                  placeholder='Enter task title'
                  {...register("title", {required: "Title is required"})} 
                />
                {errors.title && <span className='text-red-500 text-sm flex items-center gap-1'>⚠ {errors.title.message}</span>}
            </div>

            <div className='flex flex-col gap-2'>
                <label className='font-semibold text-slate-800'>Description</label>
                <textarea 
                  className='border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24' 
                  placeholder='Enter task description (optional)'
                  {...register("description")} 
                />
            </div>

            <div className='flex flex-col gap-2'>
                <label className='font-semibold text-slate-800'>Status</label>
                <select 
                  {...register("status")} 
                  className='border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white'
                >
                    <option value="">Select a status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <div className='flex flex-col gap-2'>
                <label className='font-semibold text-slate-800'>Due Date *</label>
                <input 
                  type='date' 
                  className='border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                  {...register("dueDate", {required: "Due date is required"})} 
                />
                {errors.dueDate && <span className='text-red-500 text-sm flex items-center gap-1'>⚠ {errors.dueDate.message}</span>}
            </div>

            <div className='flex gap-3 pt-2'>
                <button 
                  type='submit' 
                  className='flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200'
                >
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
                <button 
                  type='button' 
                  className='flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 rounded-lg transition-colors duration-200'
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
            </div>
        </form>
    </div>
  )
}

export default Form