import {React,useEffect,useState} from 'react'
import axios from 'axios'
// import './OrderTracking.css'

const OrderTracking=()=>{

    const[order,setOrder] = useState([]);

    const[search,setSearch] = useState("");

    useEffect(()=>{
    axios.get("http://localhost:5000/")
    .then((res)=> setOrder(res.data))
    },[])

    const post =()=>{
        axios.post("http://localhost:5000/contact",
            {
                "name":"niru",
                "dept":"IT"
            }
        )
    }

    const filtered = order.filter((item)=> item.orderID.toString().includes(search))

    return(
        <>

        <div className='Header'><h1>TrackMyOrder</h1></div>
        <div className='Container'>
        <input placeholder="Search by Order ID" onChange={(e)=>setSearch(e.target.value)}/>
        

        
        { search.length > 4 ?
            filtered.map((i)=>{
                return(
                    <>

                    <div className='Product'>
            <div style={{display:'flex'}}>
                    <span> <img src={i.productImg} alt={i.productName} /></span>

                     <span style={{padding: '0px 30px'}}><h2>{i.productName}</h2>

                     <div className='OrderID'>
                        <span>Order ID:</span> <span style={{fontWeight: 'bold'}}>{i.orderID}</span>
                     </div> <br/>
                     
                    <div className='Price'>
                    <h2>Rs.{i.price}/-</h2>
                    <span style={{fontSize:'25px',color:'dark grey'}}>|</span>
                     <span>Payment Method: <span style={{fontWeight: 'bold'}}>{i.orderPay}</span></span>
                    </div></span>
                    </div>

                    <div>
                        <p>✓</p>
                    </div>

                     
                    </div>
                    
                    <div className='Status'>
                    <div className='OrderDetails'>
                        <h2>Order Details</h2>
                        <span >Order ID:</span> <span style={{fontWeight: 'bold'}}>{i.orderID}</span><br/>
                        <span >Customer Name:</span> <span style={{fontWeight: 'bold'}}>{i.name}</span><br/>
                        <span >Contact:</span> <span style={{fontWeight: 'bold'}}>{i.contact}</span><br/>
                        <span >Order Date:</span> <span style={{fontWeight: 'bold'}}>{i.orderDate}</span><br/>
                        <span >Order Time:</span> <span style={{fontWeight: 'bold'}}>{i.orderTime}</span><br/>
                        <span >Order Location:</span> <span style={{fontWeight: 'bold'}}>{i.orderLoc}</span><br/>
                        <span >Product Name:</span> <span style={{fontWeight: 'bold'}}>{i.productName}</span><br/>
                    </div>

                    <div className='ShipmentInfo'>
                        <h2>Shipment Information</h2>
                        <span >Shipped Date:</span> <span style={{fontWeight: 'bold'}}>{i.shippedDate}</span><br/>
                        <span >Shipped Time:</span> <span style={{fontWeight: 'bold'}}>{i.shippedTime}</span><br/>
                        <span >Shipment Location:</span> <span style={{fontWeight: 'bold'}}>{i.shipmentLoc}</span><br/>
                        <span >Transit Date:</span> <span style={{fontWeight: 'bold'}}>{i.transitDate}</span><br/>
                        <span >Transit Time:</span> <span style={{fontWeight: 'bold'}}>{i.transitTime}</span><br/>
                        <span >Transit Location:</span> <span style={{fontWeight: 'bold'}}>{i.transitLoc}</span><br/>
                        <span >Delivered Date:</span> <span style={{fontWeight: 'bold'}}>{i.deliveredDate}</span><br/>
                        <span >Delivered Time:</span> <span style={{fontWeight: 'bold'}}>{i.deliveredTime}</span><br/>
                    </div>
                    
                    </div>


                    </>
                )
            }) :"No Results Found"
        }

        </div>

        {/* <button onClick={post}>click</button> */}
        
        </>
    )
}

export default OrderTracking;