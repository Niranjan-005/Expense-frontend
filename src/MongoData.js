import {React,useState} from 'react'
import axios from 'axios'

const MongoData =()=>{
       
    const[name,setName] = useState({name:'', email:'', pass:''});

    const handleChane =(e)=>{
        setName({...name, [e.target.name]:e.target.value})
    }
    


    const addItem =()=>{
       axios.post("http://localhost:5000/name",name);
       console.log(name)
    }

    return(

        <>

        <input onChange={handleChane}name='name'/><br/>
        <input onChange={handleChane}name='email'/><br/>
        <input onChange={handleChane}name='pass'/><br/>

        


        <button onClick={addItem}>POST</button>
        
        </>
    )
}

export default MongoData;
