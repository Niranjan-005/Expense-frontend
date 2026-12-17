import {React,useEffect,useState} from "react";
// import './Percentage.css'
import Chip from '@mui/material/Chip';
import axios from 'axios';


const Percentage=()=>{

    const[val, setVal] = useState([])

     const[search, setSearch] = useState("")

    function track(e){
       setSearch(e.target.value);
    }

    useEffect(()=>{
      axios.get("http://localhost:5000/")
      .then((res)=> setVal(res.data))
    },[])

    const movies=()=>{
      axios.post("http://localhost:8000/movies",
        {
          name:"leo",
          date:2024
        }
      )
    }

    return(
      
        <div className="header">
        <div className="container">

        <div>OrderID: <input placeholder="Search order by ID" onChange={track}/> </div>

        {search.length > 4 ?
          val.filter((item) => item.orderID.toString().includes(search))
        .map((p)=>{
        return(
            <>
          <div className="color"> 
          <div>Order ID: {p.orderID}</div>  <br/>

            <div>Name: {p.name}<br/>
            Contact: {p.contact}<br/>
            Location: {p.orderLoc}<br/></div> <br/>

           <div> Payment: {p.orderPay}<br/>
            Price: {p.price}<br/></div>
            </div>
        <div className="status">
         <Chip style={p.orderStatus =="confirmed" || p.orderStatus =="in transit" || p.orderStatus =="out of delivery" || p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}}variant="outlined"/> Confirmed.  <br/>
         <Chip style={p.orderStatus =="delivered" ||p.orderStatus =="in transit" ||p.orderStatus =="out of delivery" ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> In Transit. <br/> 
         <Chip style={p.orderStatus =="out of delivery" ||p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> Out for Delivery. <br/>
         <Chip style={ p.orderStatus =="delivered"  ? {width:"20px",background:"#00ff00"}:{width:"20px",background:"white"}} variant="outlined" /> Delivered.
         </div>
          
            </>)
            
        }):"No order found"
      }

         
        

        </div>
        <button onClick={movies}>adduser</button>

        </div>

       
        
    
    )
}

export default Percentage;