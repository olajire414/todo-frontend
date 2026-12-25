import {useState} from 'react'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'

function App() {
  const [showLogin,setShowLogin] = useState(true)

  return (
    <>
        {showLogin ? (
            <Login onSwitch={() => setShowLogin(false)} />
        ) : (
            <Signup onSwitch={() => setShowLogin(true)} />
        )}
    </>






  )
}

export default App
