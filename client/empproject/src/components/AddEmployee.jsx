import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addEmployee } from '../api/fetchApi';
import {toast} from 'react-toastify'
import {useNavigate} from 'react-router-dom'


function AddEmployee() {

  const [employee,setEmployee]=useState({
    name:"",salary:"",designation:"",email:""

  })
  const navigate=useNavigate()
  console.log(employee);

  
  const formSubmit=()=>{
    const {name,salary,designation,email}=employee
    if(!name||!salary||!designation||!email){
      toast("invalid input")
    }
    else{
    addEmployee(employee).then((res)=>{
      console.log (res.data);
      toast("employee added")
      navigate('/')
    })

    }
  }
  return (
    <div>
      <div className='d-flex w-100 justify-content-center align-items-center'>
        <div className='w-50 p-4 border shadow g-5'>
    <FloatingLabel controlId="name" label="Name">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setEmployee({...employee,name:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="salary" label="Salary">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setEmployee({...employee,salary:e.target.value})}}/>
      </FloatingLabel>
      <FloatingLabel controlId="designation" label="Designation">
         <Form.Control type="text" placeholder="..." onChange={(e)=>{setEmployee({...employee,designation:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="email" label="email">
         <Form.Control type="email" placeholder="..." onChange={(e)=>{setEmployee({...employee,email:e.target.value})}}/>
      </FloatingLabel>
      <div className='d-flex justify-content-center p-3 align-items-center'>
        <button className='btn btn-success' type='submit' onClick={formSubmit}>Add Employee</button>
      </div>
  
      </div>
      </div>
    </div>
  )
}

export default AddEmployee