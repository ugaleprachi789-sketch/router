import React from 'react'
import About from './About'
import Home from './Home'
import Course from './Course'
import {Route,Routes,Link} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/course' element={<Course></Course>}></Route>
      </Routes>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/course'>Course</Link>
      
    </div>
  )
}

export default App
