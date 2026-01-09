import React, { use, useState,useEffect} from 'react'
import { ListEmployees,deleteEmployee } from '../api/fetchApi';
import {Link} from 'react-router-dom'
import { toast } from 'react-toastify'
function Home() {

  const [employee,setEmployees]=useState([])

  useEffect(()=>{ 
        ListEmployees().then((res)=>{
            console.log(res.data);
            setEmployees(res.data)
            
        })
    },[])
    const deleteData=(id)=>{
        deleteEmployee(id).then((res)=>{
            console.log(res.data);
            toast("Employee Data Deleted")
            
        })
    }

  return (
    <div className='d-flex flex-colunm justify-content-center align-items-center w-100 mt-5'>
      <div className='w-75 p-5 border shadow'>
        <h4 className='text-center'>Employee List</h4>
        <table className='table table-bordered table-hover table-striped'>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>SALARY</th>
              <th>DESIGNATION</th>
              <th>email</th>
            </tr>
          </thead>

          <tbody>
                  {

                    employee.length >0?
                     employee.map((emp)=>(
                          <tr>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.salary}</td>
                        <td>{emp.designation}</td>
                        <td>{emp.email}</td>
                        <td>
                        <Link to={`edit/${emp.id}`}>
                          <i class="fa-solid fa-pen-to-square" style={{color: "#74C0FC;"}}></i>
                        </Link>
                        <i onClick={()=>{deleteData(emp.id)}} className="fa-solid fa-trash" style={{color: "#ff0000;"}}></i>
                        </td>
                    </tr>
                     ))

                    :<h4>No Employees</h4>
                  }
                </tbody>




        </table>



      </div>
    </div>
  )
}

export default Home

