import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Reports = () => {
    const [activeTab, setActiveTab] = useState("transactions");
    
    // Transactions 
    const [transactions, setTransactions] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [typeFilter, setTypeFilter] = useState("");

    // Ledger
    const [ledger, setLedger] = useState({ overall: [], byParty: [] });

    const fetchTransactions = async () => {
        try {
            let url = `/api/report/transactions?`;
            if (startDate) url += `startDate=${startDate}&`;
            if (endDate) url += `endDate=${endDate}&`;
            if (typeFilter) url += `type=${typeFilter}`;
            
            const res = await axios.get(url);
            setTransactions(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchLedger = async () => {
        try {
            const res = await axios.get("/api/report/ledger");
            setLedger(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (activeTab === "transactions") fetchTransactions();
        if (activeTab === "ledger") fetchLedger();
    }, [activeTab]);

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Reports" />
                
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <button onClick={() => setActiveTab("transactions")} className={activeTab === "transactions" ? "active-tab" : ""}>Transaction Register</button>
                    <button onClick={() => setActiveTab("ledger")} className={activeTab === "ledger" ? "active-tab" : ""}>Stock Ledger</button>
                </div>

                {activeTab === "transactions" && (
                    <div className="card">
                        <h3>Transaction History</h3>
                        
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px' }}>Start Date</label>
                                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px' }}>End Date</label>
                                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px' }}>Type</label>
                                <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                                    <option value="">All</option>
                                    <option value="PURCHASE">Purchase</option>
                                    <option value="ISSUE">Issue</option>
                                    <option value="EMPTY_RECEIVE">Empty Receive</option>
                                    <option value="EMPTY_RETURN">Empty Return</option>
                                </select>
                            </div>
                            <button onClick={fetchTransactions}>Filter</button>
                        </div>

                        <div className="table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Type</th>
                                        <th>Party</th>
                                        <th>Cylinders</th>
                                        <th>Invoice/Bill Ref</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.map((t) => (
                                        <tr key={t._id}>
                                            <td>{new Date(t.date).toLocaleDateString()}</td>
                                            <td>{t.type}</td>
                                            <td>{t.party?.name || "N/A"}</td>
                                            <td>{t.cylinders?.join(", ")}</td>
                                            <td>{t.type === 'PURCHASE' ? t.purchaseBillNo : t.type === 'ISSUE' ? t.salesInvoiceNo : '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === "ledger" && (
                    <div className="card">
                        <h3>Stock Ledger (Current Cylinder Distribution)</h3>
                        
                        <div className="grid-2">
                            <div>
                                <h4>Overall Summary</h4>
                                <table style={{ width: '100%', marginTop: '10px' }}>
                                    <thead>
                                        <tr>
                                            <th>Location / Holder</th>
                                            <th>Status</th>
                                            <th>Count</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ledger.overall.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item._id.holder}</td>
                                                <td>{item._id.status}</td>
                                                <td>{item.count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div>
                                <h4>Pending with External Parties</h4>
                                <table style={{ width: '100%', marginTop: '10px' }}>
                                    <thead>
                                        <tr>
                                            <th>Party</th>
                                            <th>Role</th>
                                            <th>Pending Count (To be returned)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ledger.byParty.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item.partyDetails.name}</td>
                                                <td>{item._id.holder}</td>
                                                <td>{item.count} ({item._id.status})</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p style={{ fontSize: '12px', color: 'gray', marginTop: '10px' }}>
                                    * Note: "CUSTOMER" holds EMPTY cylinders meant to be received (or FILLED they are yet to use). "SUPPLIER" holds EMPTY returned meant for refill.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Reports;
