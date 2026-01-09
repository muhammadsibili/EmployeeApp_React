import { useState } from 'react'
import {Routes,Route} from 'react-router-dom'
import './App.css'
import {ToastContainer} from 'react-toastify'
import Header from './components/Header'
import Home from './components/Home'
import Footer from './components/Footer'
import AddEmployee from './components/AddEmployee'
import EditEmployee from './components/EditEmployee'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Routes>
      <Route path='header' element={<Header/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='add' element={<AddEmployee/>}/>
      <Route path='edit/:id' element={<EditEmployee/>}/>
      <Route path='footer' element={<Footer/>}/>
      
    </Routes>
    <Footer/>
    <ToastContainer/>

    </>
   
  )
}

export default App
