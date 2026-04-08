import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Layout from './Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Cart from './pages/Cart'
import TodoList from './pages/TodoList'

function App() {
  return (
  <>
  <Routes>
    <Route  path='/' element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path='about' element={<About/>}/>
    <Route path='todolist' element={<TodoList/>} />
    {/* <Route path='services' element={<Services/>}/> */}
    <Route path='contact' element={<Contact/>}/>
    <Route path="cart" element={<Cart/>} />
    </Route>
  </Routes>
  </>
  )
}
export default App
