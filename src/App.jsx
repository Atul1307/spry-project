import './App.css'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import AllTasks from './views/AllTasks'
import CompletedTasks from './views/CompletedTasks'

function App() {
  return (
    <Router>
      <div className='min-h-screen'>
        <nav className='bg-white shadow-md sticky top-0 z-50'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='w-8 h-8 bg-blue-600 rounded-lg'></div>
              <h1 className='text-2xl font-bold text-slate-900'>TaskHub</h1>
            </div>
            <div className='flex gap-1'>
              <NavLink 
                to="/" 
                className={({isActive}) => isActive ? 'px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-600 transition-colors duration-200' : 'px-4 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-100 transition-colors duration-200'}
              >
                All Tasks
              </NavLink>
              <NavLink 
                to="/completed" 
                className={({isActive}) => isActive ? 'px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-600 transition-colors duration-200' : 'px-4 py-2 rounded-md font-medium text-slate-700 hover:bg-slate-100 transition-colors duration-200'}
              >
                Completed
              </NavLink>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<AllTasks />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
