import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import './ShowExpense.css'

const ShowExpense=()=>{

    const[show,setShow] = useState([])

    const[id,setid] = useState("")

    useEffect(()=>{
    axios.get("http://localhost:5000/expense")
    .then((res)=> setShow(res.data))
    },[])

    const Delete=()=>{
        axios.delete(`http://localhost:5000/expense/${id}`,id)
    }

    return(
        <>

        <h1>Expense List</h1>

        <div className='input'> 
                ID: <input onChange={(e)=>setid(e.target.value)} type='number'/>

                 <button onClick={Delete}>DELETE</button><br/>
                </div>

        {show.map((i)=>{

            return(
                <>

              <div className='box'>
                 ID: {i.ID}<br/>
                 Category: {i.Category}<br/>
                 Name: {i.Name}<br/>
                 Price: Rs. {i.Price}/-<br/>
               </div>  
                </>
            )
        })}


        
        </>
    )
}

export default ShowExpense