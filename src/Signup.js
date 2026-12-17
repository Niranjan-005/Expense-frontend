import {React,useState} from 'react'
import axios from 'axios' 
// import './Signup.css'

const Signup=()=>{

    const[value,setValue] = useState({name:'', email:'',phone:'',password:'', cpassword:''})

    const Change=(e)=>{
        setValue({...value,[e.target.name]:e.target.value})
    }
    
    const Signup =()=>{
    axios.post('http://localhost:5000/sign',value)
    console.log(value)
    }
    

    return(
        <>
        <div className='box'>
        <div className='container' >
        <span>    
        <h2>Sign Up</h2>
        </span>

        <span>
        <p style={{color:'grey'}}>Enter your personal Information</p>
        </span>

        <span>
        <label>Username</label><br/>
        <input onChange={Change} type='name' placeholder='Enter your name' name='name'/><br/>
        </span>

        <span>
        <label>Email</label><br/>
        <input onChange={Change} type='email' placeholder='Enter your email' name='email'/><br/>
        </span>

        <span>
        <label>Phone number</label><br/>
        <input onChange={Change} type='phone number' placeholder='Enter your phone number' name='phone'/><br/>
        </span>

        <span>
        <label>Password</label><br/>
        <input onChange={Change} type='password' placeholder='Enter password' name='password'/><br/>
        </span>

        <span>
        <label>Confirm Password</label><br/>
        <input onChange={Change} type='password' placeholder='Enter password' name='cpassword'/><br/>
        </span>

        <span>
        <button onClick={Signup}>Sign up</button>
        </span>

        </div>
        </div>


        </>
    )
}

export default Signup;