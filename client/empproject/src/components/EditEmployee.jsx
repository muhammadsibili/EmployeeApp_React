import React,{ useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getEmployee,updateEmployee } from '../api/fetchApi';
import { useEffect } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


function EditEmployee() {

  const [employee ,setEmployee]=useState({
    name:"",salary:"",designation:"",email:""
  })
  
  const {id}=useParams()
  console.log(id);

  const navigate=useNavigate()
  
  useEffect(()=>{
    getEmployee(id,header).then((res)=>{
      console.log(res.data);
      setEmployee(res.data)
      
    })
      
    },[])

    const formSubmit=()=>{
      updateEmployee(id,employee).then((res)=>{

        console.log(res.data);
        toast("Employee data updated")
        navigate('/')
        
      })

    }

  

    return (
    <div>
      <div className='d-flex w-100 justify-content-center align-items-center'>
        <div className='w-50 p-4 border shadow g-5'>
    <FloatingLabel controlId="name" label="Name">
         <Form.Control type="text" placeholder="..." value={employee.name} onChange={(e)=>{setEmployee({...employee,name:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="salary" label="Salary">
         <Form.Control type="text" placeholder="..." value={employee.salary}onChange={(e)=>{setEmployee({...employee,salary:e.target.value})}} />
      </FloatingLabel>
      <FloatingLabel controlId="designation" label="Designation">
         <Form.Control type="Designation" placeholder="..." value={employee.designation} onChange={(e)=>{setEmployee({...employee,designation:e.target.value})}}/>
      </FloatingLabel>
      <FloatingLabel controlId="email" label="Email">
         <Form.Control type="email" placeholder="..." value={employee.email} onChange={(e)=>{setEmployee({...employee,email:e.target.value})}}/>
      </FloatingLabel>
      <div className='d-flex justify-content-center p-3 align-items-center'>
        <button className='btn btn-success' onClick={formSubmit}>Edit Data</button>
      </div>
  
      </div>
      </div>
    </div>
  )
}

export default EditEmployee