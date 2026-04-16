import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const CylinderHistory = () => {
    const [searchId, setSearchId] = useState("");
    const [cylinder, setCylinder] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchId.trim()) return;

        setLoading(true);
        setError("");
        setCylinder(null);
        setTransactions([]);

        try {
            const res = await axios.get(`/api/cylinder/history/${searchId.trim()}`);
            if (!res.data.cylinder) {
                setError("Cylinder not found.");
            } else {
                setCylinder(res.data.cylinder);
                setTransactions(res.data.transactions);
            }
        } catch (err) {
            setError("Error retrieving cylinder history.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Detailed Cylinder Timeline" />

                <div className="card" style={{ marginBottom: "20px" }}>
                    <h3>Search Cylinder History</h3>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px' }}>
                        <input 
                            type="text" 
                            placeholder="Enter Unique Cylinder ID (e.g. RELIANCE-123)" 
                            value={searchId} 
                            onChange={(e) => setSearchId(e.target.value)} 
                            style={{ flex: 1, padding: '10px' }}
                            required
                        />
                        <button type="submit" disabled={loading} style={{ padding: '10px 20px' }}>
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </form>
                    {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
                </div>

                {cylinder && (
                    <div className="grid-2">
                        <div className="card" style={{ borderLeft: "5px solid #2e4cdd", height: "fit-content" }}>
                            <h3>Current Cylinder Status</h3>
                            <p><strong>Cylinder ID:</strong> {cylinder.cylinderId}</p>
                            <p><strong>Status:</strong> {cylinder.status}</p>
                            <p><strong>Current Holder:</strong> {cylinder.holder}</p>
                            <p><strong>Current Source/Customer:</strong> {cylinder.party?.name || "N/A"}</p>
                            <p>
                                <strong>Expiry Date:</strong>{" "}
                                {cylinder.expiryDate ? new Date(cylinder.expiryDate).toLocaleDateString() : "N/A"}
                            </p>
                        </div>

                        <div className="card">
                            <h3>Transaction Timeline</h3>
                            {transactions.length === 0 ? (
                                <p>No transaction history found.</p>
                            ) : (
                                <div style={{ position: "relative", marginLeft: "10px", borderLeft: "2px solid #ccc", paddingLeft: "15px" }}>
                                    {transactions.map((tx) => (
                                        <div key={tx._id} style={{ marginBottom: "20px", position: "relative", backgroundColor:"#f9f9f9", padding:"10px", borderRadius:"6px" }}>
                                            {/* Timeline dot */}
                                            <span style={{ 
                                                position: "absolute", 
                                                left: "-21px", 
                                                top: "15px",
                                                width: "10px", 
                                                height: "10px", 
                                                borderRadius: "50%", 
                                                background: "#2e4cdd" 
                                            }}></span>
                                            
                                            <h4 style={{ margin: "0 0 5px 0" }}>{new Date(tx.date).toLocaleDateString()} - {tx.type.replace("_", " ")}</h4>
                                            <p style={{ margin: "2px 0", fontSize: "14px", color: "#555" }}>
                                                <strong>Party:</strong> {tx.party?.name || "N/A"}
                                            </p>
                                            {tx.type === "PURCHASE" && tx.purchaseBillNo && (
                                                <p style={{ margin: "2px 0", fontSize: "14px", color: "#888" }}>
                                                    Purchase Ref: {tx.purchaseBillNo}
                                                </p>
                                            )}
                                            {tx.type === "ISSUE" && tx.salesInvoiceNo && (
                                                <p style={{ margin: "2px 0", fontSize: "14px", color: "#888" }}>
                                                    Invoice Ref: {tx.salesInvoiceNo}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CylinderHistory;
