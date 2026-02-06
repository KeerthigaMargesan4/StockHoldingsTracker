import React, { useEffect, useState } from "react";
import axios from "axios";
import './login.css';

export default function Portfolio() {
  const [stocks, setStocks] = useState([]);

  // edit state
  const [editingId, setEditingId] = useState(null);
  const [editShares, setEditShares] = useState("");
  const [editBuyPrice, setEditBuyPrice] = useState("");

  const [totalValue, setTotalValue] = useState(0);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStocks();
  }, []);

  /* ---------------- FETCH ---------------- */
  const fetchStocks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/portfolio/live", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const list = res.data?.stocks || res.data || [];
      setStocks(list);

      const total = list.reduce(
        (sum, s) => sum + Number(s.shares || 0) * Number(s.buy_price || 0),
        0
      );
	  console.log("total is "+total);
      setTotalValue(total);
    } catch (err) {
      console.error("Fetch failed:", err);
      setStocks([]);
      setTotalValue(0);
    }
  };

  

  /* ---------------- DELETE ---------------- */
  const deleteStock = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/portfolio/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchStocks();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  /* ---------------- EDIT ---------------- */
  const startEdit = (stock) => {
    setEditingId(stock.id);
    setEditShares(stock.shares);
    setEditBuyPrice(stock.buy_price);
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditShares("");
    setEditBuyPrice("");
  };
  
  const updateStock = async (id) => {
    if (!editShares || !editBuyPrice) {
      return alert("All fields required");
    }

    try {
      await axios.put(
        `http://localhost:5000/portfolio/${id}`,
        {
          shares: Number(editShares),
          price: Number(editBuyPrice),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      cancelEdit();
      fetchStocks();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  const logout = async () => {
    localStorage.removeItem("token");
	window.location.href = "/";
  };
  
  const addStocks = async () => {
    window.location.href = "/Add";
  };


  return (
    <div className="card">
		<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
		  <h2>📊Portfolio</h2>
		  <button className="danger" onClick={logout}>Logout</button>
		</div>
      {/* TABLE */}
      {stocks.length === 0 ? (
        <p>No stocks added yet.</p>
      ) : (
        <>
          <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Shares</th>
                <th>Buy Price (₹)</th>
                <th>Buy Value (₹)</th>
				<th>Current Price (₹)</th>
                <th>Current Value (₹)</th>
				<th>P/L (₹)</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {stocks.map((stock) => {
                const isEditing = editingId === stock.id;
                const sharesVal = Number(stock.shares || 0);
                const priceVal = Number(stock.buy_price || 0);

                return (
                  <tr key={stock.id}>
                    <td>{stock.symbol}</td>

                    <td>
                      {isEditing ? (
                        <input type="number" value={editShares} onChange={(e) => setEditShares(e.target.value)} 
						style={{ width: "70px" }}/>
                      ) : ( sharesVal )}
                    </td>

                    <td>
                      {isEditing ? (
                        <input type="number" value={editBuyPrice} onChange={(e) => setEditBuyPrice(e.target.value)}
                          style={{ width: "70px" }}/>
                      ) : ( priceVal )}
                    </td>

                    <td>₹{(sharesVal * priceVal).toFixed(2)}</td>
					<td>₹{(stock.current_price).toFixed(2)}</td>
					<td>₹{(stock.current_price * sharesVal).toFixed(2)}</td>
					<td>₹{((stock.current_price - priceVal) * sharesVal).toFixed(2)}</td>
                    <td>
                      {isEditing ? (
                        <>
                          <button className="icon" onClick={() => updateStock(stock.id)}>💾</button>
                          <button className="icon" onClick={cancelEdit} style={{ marginLeft: "5px" }}>❌</button>
                        </>
                      ) : (
                        <>
                          <button className="icon" onClick={() => startEdit(stock)}>✏️</button>
                          <button className="icon" onClick={() => deleteStock(stock.id)}>🗑</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

		  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>		
			<h3 style={{ marginTop: "15px" }}>Total Portfolio Value: ₹{totalValue.toFixed(2)}</h3>
			<button className="primary" onClick={addStocks}>Add Stocks</button>
		  </div>
        </>
      )}
    </div>
  );
}
