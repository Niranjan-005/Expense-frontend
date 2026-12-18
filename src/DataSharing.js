import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import './DataSharing.css'

const DataSharing = () => {
    const [storage, setstorage] = useState({
        id: sessionStorage.getItem("id") || "",
        name: sessionStorage.getItem("name") || "",
        price: sessionStorage.getItem("price") || "",
        ratting: sessionStorage.getItem("ratting") || ""
    });
    const [product, setproduct] = useState([]);

    const handle_name = (e) => {
        setstorage({ ...storage, [e.target.name]: e.target.value });
        sessionStorage.setItem(e.target.name, e.target.value);
    };

    const fetchProducts = () => {
        axios.get("http://localhost:5000/product")
            .then((res) => setproduct(res.data))
            .catch((err) => console.error("GET Error:", err));
    };

    const post_data = (e) => {
        e.preventDefault();
        axios.post("http://localhost:5000/product", storage)
        .then((res)=>console.log(res.data))  
    };

    const put_data = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:5000/product/${storage.id}`, storage)
        .then((res)=>console.log(res.data))  
    };

    const delete_data = (e) => {
        e.preventDefault();
        // Removed 'storage' from the second argument
        axios.delete(`http://localhost:5000/product/${storage.id}`)
           .catch((err) => console.error("DELETE Error:", err));
    };

    // Removed (req, res) from useEffect
    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div style={{paddingTop:'30px'}}>
            <form>
                ID : <input name='id' onChange={handle_name} value={storage.id} /><br />
                Name : <input name='name' onChange={handle_name} value={storage.name} /><br />
                Price : <input name='price' onChange={handle_name} value={storage.price} /><br />
                Ratting : <input name='ratting' onChange={handle_name} value={storage.ratting} /><br />

                <button onClick={post_data}>Post</button><br />
                <button onClick={put_data}>Update</button><br />
                <button onClick={delete_data}>Delete</button>
            </form>

        </div>
    );
};

export default DataSharing;
