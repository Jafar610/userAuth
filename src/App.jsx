import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import SignUp from './Pages/SignUp'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'

function App() {


  return (
    <>
    <Router>
      <Routes>
        <Route path='/login' element = {<Login/>} />
        <Route path='/signup' element = {<SignUp/>}/>
        <Route path='/dashboard' element = {<Dashboard/>} />
  
      </Routes>
    </Router>
     
    </>
  )
}

export default App
