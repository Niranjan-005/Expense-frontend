import {React,useState,useEffect} from 'react';
import axios from 'axios';
import TextField from '@mui/material/TextField';
// import './Register.css';

const Register=()=>{

    const[reg,setreg] = useState({stud_id:'', name:'',fathername:'', dob:'', gender:'', email:'', phone:'', address:'', course:'', percent:''});
    const[val,setVal] = useState([])
    // const[regi,setregi] = useState({ quota:''});
    // const[all,setall] = useState({...reg,...regi});

    const handleChane =(e)=>{
        setreg({...reg, [e.target.name]: e.target.name === 'email' ? e.target.value.toLowerCase() : e.target.value})
    
        // setregi({...regi, [e.target.name]:e.target.value})
        // setall({...regi})

    }

    const addItem =()=>{
       axios.post("http://localhost:5000/reg",reg);
    //    axios.post("http://localhost:5000/regi",regi);
    //    axios.post("http://localhost:5000/all",all);
       console.log(reg)
    }
    
    useEffect(()=>{
          axios.get("http://localhost:5000/reg")
          .then((res)=> setVal(res.data))
          .catch((err)=> console.log(err.message))
        },[])
        
        sessionStorage.setItem("name","niru")
        console.log(sessionStorage.getItem)

        console.log(val[0])

        const check =()=>{
            if(val[0].phone == 9790007624) 
                console.log("succes");
            else
                console.log("error");
        }

    return(
        <>
        <h1 style={{ color:'white',padding:'20px',backgroundColor:'#099cf8',marginTop:'0px'}}> Online Admission Form</h1>
        <div className='register-container'>
            <h2>Admission Form</h2>
        <div className='register'>
        
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>ID:</label>
            <TextField onChange={handleChane} name='stud_id' id="outlined-basic" label="ID" variant="outlined" /><br/>   
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Name:</label>
            <TextField onChange={handleChane} name='name' id="outlined-basic" label="Name" variant="outlined" /><br/>   
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Father's Name:</label>
            <TextField onChange={handleChane} name='fathername' id="outlined-basic" label="Father's Name" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>DOB:</label>
            <TextField onChange={handleChane} name='dob' id="outlined-basic" label="DOB" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Gender:</label>
            <TextField onChange={handleChane} name='gender' id="outlined-basic" label="Gender" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Email:</label>
            <TextField onChange={handleChane} name='email' id="outlined-basic" label="Email" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Phone.No:</label>
            <TextField onChange={handleChane} name='phone' id="outlined-basic" label="Phone.No" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Address:</label>
            <TextField onChange={handleChane} name='address' id="outlined-basic" label="Address" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>Course:</label>
            <TextField onChange={handleChane} name='course' id="outlined-basic" label="Course" variant="outlined" /><br/>
        </span>
        <span style={{display:'flex', flexDirection:'column',gap:'10px'}}>
            <label>12th percentage:</label>
            <TextField onChange={handleChane} name='percent' id="outlined-basic" label="12th Percentage" variant="outlined" /><br/>
        </span>
         
        </div>
        <button  onClick={check}>Register</button>
        </div>
        </>
    )

}

export default Register;