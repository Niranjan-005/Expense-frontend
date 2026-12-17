import {React,useEffect,useState}  from 'react'
import axios from 'axios'

const ShowProduct =()=>{

    const[product,setProduct] = useState([])
    const[search,setSearch] = useState("")

    useEffect(()=>{
         axios.get("http://localhost:5000/product")
         .then((res)=> setProduct(res.data))     
    },[])

  //  const filtered = product.filter((item)=>{return item.id.toString().includes(search)} )
const filtered = product.filter((item) =>
  item.id?.toString().includes(search)
);



    return(
        <>

        <input style={{marginTop:'30px'}} placeholder="Search by Order ID" onChange={(e)=>setSearch(e.target.value)}/>

        {search && filtered.map((i)=>{
            return(
                <>

                Order ID: {i.id}<br/>
                Product Name: {i.name}<br/>
                Price: {i.price}<br/>
                Rating: {i.ratting}<br/>

                </>
            )
        })}
       
       </>
    )
}

export default ShowProduct