import React, { useState } from 'react';
import './App.css';
import Percentage from './Percentage';
import OrderTracking from './OrderTracking';
import MongoData from './MongoData';
import Register from './Register';
import Signup from './Signup';
import DataSharing from './DataSharing';
import AddProduct from './AddProduct';
import ShowProduct from './ShowProduct';
import ExpenseTracker from './ExpenseTracker';
import ShowExpense from './ShowExpense';

function App() {
  const [page, setPage] = useState("");

  return (
    <>
      <div className='buttons'>
        <button onClick={() => setPage("data")}>Add</button>
        <button onClick={() => setPage("show")}>Show List</button>
      </div>
      {page === "data" && <ExpenseTracker/>}
      {page === "show" && <ShowExpense/>}

 

 

    </>
  );
}

export default App;
