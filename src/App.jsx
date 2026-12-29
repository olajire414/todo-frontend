import {Routes,Route,Navigate} from 'react-router'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Tasks from './pages/Tasks'
import DashboardLayout from './components/DashboardLayout.jsx'
import Completed from './pages/Completed.jsx'
import Settings from './pages/Settings'
import Users from './pages/Users'

function App() {


  return (
      <Routes>
        <Route path="/" element={<Navigate to="/login"/> } />
        <Route path="/login" element={<Login/> } />
        <Route path="/signup" element={<Signup/> } />
          <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard /> } />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/completed" element ={<Completed />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/users" element={<Users />} />
          </Route>


      </Routes>


  )
}

export default App
