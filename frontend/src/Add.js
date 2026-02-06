import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from 'react-router-dom';

export default function Add() {
  const [stocks, setStocks] = useState([]);

  // add form
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  const [totalValue, setTotalValue] = useState(0);

  const token = localStorage.getItem("token");
  
  const navigate = useNavigate();

  /* ---------------- ADD ---------------- */
  const addStock = async () => {
    if (!symbol || !shares || !buyPrice) {
      return alert('All fields are required');
    }

    try {
	  await axios.post('http://localhost:5000/portfolio', {
		symbol: symbol.toUpperCase(),
		quantity: Number(shares),
		price: Number(buyPrice)
	  },{
		headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
	});

	  // clear form
	  setSymbol('');
	  setShares('');
	  setBuyPrice('');
	  setTotalValue('');

    } catch (err) {
      console.error(err);
      alert('Error adding stock');
    }
  };

  const logout = async () => {
    localStorage.removeItem("token");
	window.location.href = "/";
  };
  
  const portfolio = async () => {
	navigate('/dashboard');
  };
  
  const clearForm = () => {
	setSymbol('');
    setShares('');
    setBuyPrice('');
    setTotalValue('');  
  };

  return (
    <div className="card">
		<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
		  <h2>📊Add Stock</h2>
		  <button className="danger" onClick={logout}>Logout</button>
		</div>
      <div className="row">
		<input id="date" type="date"/>
        <input placeholder="Symbol (e.g. ITC)" value={symbol} onChange={(e) => setSymbol(e.target.value)}/>

        <input type="number" placeholder="Shares" value={shares} onChange={(e) => setShares(e.target.value)}
          style={{ marginLeft: "10px" }}/>

        <input type="number" placeholder="Buy Price" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)}
          style={{ marginLeft: "10px" }}/>		
      </div>
	  <br/>
	  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",width: "50%", margin: "0 auto"}}>
		<button className="primary" onClick={addStock} id="saveBtn">Save</button>		
		<button className="secondary" onClick={clearForm}>Refresh</button>			
		<button className="primary" onClick={portfolio}>View Expense Report</button>
	  </div>
    </div>
  );
}
