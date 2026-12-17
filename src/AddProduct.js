import {React,useState,useEffect} from 'react'
import axios from 'axios'
import ShowProduct from'./ShowProduct'

const AddProduct=()=>{
    
    const[prod,setProd] = useState({id:'', img:'',name:'',price:''})
    

    const post =()=>{
        axios.post("http://localhost:5000/product",prod)
    }

    

    const Change=(e)=>{
       setProd({...prod,[e.target.name]:e.target.value})
    }
    
    return(
        <>

        Product ID: <input onChange={Change} type='id' placeholder='enter product ID' name='id' /><br/>
        Product Img: <input onChange={Change} type='id' placeholder='product Img' name='img' /><br/>
        Product Name: <input onChange={Change} type='id' placeholder='enter product name' name='name'/><br/>
        Product Price: <input onChange={Change} type='id' placeholder='enter product price' name='price' /><br/>

        <button onClick={post}>Post</button>
        
        </>
    )
}

export default AddProduct