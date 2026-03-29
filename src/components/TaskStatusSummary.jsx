import React from 'react'
import { useSelector } from 'react-redux'

const TaskStatusSummary = () => {
  
    const tasks = useSelector((state) => state.tasks);
    const completedCount = tasks.filter((task) => task.status === 'completed').length;
    const inProgressCount = tasks.filter((task) => task.status === 'in-progress').length;
    const pendingCount = tasks.filter((task) => task.status === 'pending').length;
    const totalCount = tasks.length;

    const cards = [
        {
            label: 'Total Tasks',
            count: totalCount,
            bgColor: 'bg-slate-100',
            iconBg: 'bg-slate-600',
            textColor: 'text-slate-900'
        },
        {
            label: 'Pending',
            count: pendingCount,
            bgColor: 'bg-yellow-50',
            iconBg: 'bg-yellow-500',
            textColor: 'text-yellow-900'
        },
        {
            label: 'In Progress',
            count: inProgressCount,
            bgColor: 'bg-blue-50',
            iconBg: 'bg-blue-500',
            textColor: 'text-blue-900'
        },
        {
            label: 'Completed',
            count: completedCount,
            bgColor: 'bg-green-50',
            iconBg: 'bg-green-500',
            textColor: 'text-green-900'
        }
    ];

    return (
        <>
            {cards.map((card, index) => (
                <div key={index} className={`${card.bgColor} rounded-lg shadow-md p-6 border-l-4 ${card.iconBg}`}>
                    <p className='text-slate-600 text-sm font-medium'>{card.label}</p>
                    <p className={`text-3xl font-bold ${card.textColor} mt-2`}>{card.count}</p>
                </div>
            ))}
        </>
    )
}

export default TaskStatusSummary