import {React,useState} from 'react';
import './App.css';
import Percentage from './Percentage';
import OrderTracking from './OrderTracking';
import MongoData from './MongoData';
import Register from './Register';
import Signup from './Signup'
import DataSharing from './DataSharing';
import AddProduct from './AddProduct';
import ShowProduct from './ShowProduct';


function App() {

const[page,setPage] = useState("")

  return (
   <>
  <div className='buttons'>
  <button onClick={() => setPage("data")}>Admin</button>
  <button onClick={() => setPage("show")}>Dashboard</button>
  </div>
  {page === "data" && <DataSharing/>}
  {page === "show" && <ShowProduct />}

   {/* <Percentage/> */}

   {/* <OrderTracking/> */}

   {/* <MongoData/> */}

   {/* <Register/> */}

   {/* <DataSharing/> */}

   {/* <Percentage/> */}


   {/* <AddProduct/> */}

   {/* <ShowProduct/> */}

   {/* <Signup/> */}
   
   </>
  );
}

export default App;
