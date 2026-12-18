import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import './ExpenseTracker.css'

const ExpenseTracker =()=>{

const[name,setName] = useState({ID:'', Category:'', Name:'', Price:''})

const Post=()=>{
   axios.post("http://localhost:5000/expense", name)
   .then((res)=> console.log(res.data))
}

const Update=()=>{
    axios.put(`http://localhost:5000/expense/${name.ID}`,name)
    .then((res)=> console.log(res.data))
}

useEffect(()=>{
    axios.get("http://localhost:5000/expense")
    .then((res)=> setName(res.data))
},[])

const change=(e)=>{
   setName({...name,[e.target.name]: e.target.value})
}

    return(
        <>

        <h1>Expense Tracker</h1>
        <div className='box'>
        ID: <input onChange={change} type='number' name='ID'/><br/>
        Category: <input onChange={change} type='text' name='Category'/><br/>
        Name: <input onChange={change} type='text' name='Name'/><br/>
        Price: <input onChange={change} type='number' name='Price'/><br/>

        <button onClick={Post}>POST</button>
        <button onClick={Update}>UPDATE</button>

        </div>
        
        </>
    )
}

export default ExpenseTracker