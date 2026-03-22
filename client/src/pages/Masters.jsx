import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Masters = () => {
    const [activeTab, setActiveTab] = useState("party");

    // Party Form State
    const [partyForm, setPartyForm] = useState({
        name: "", type: "CUSTOMER", GSTIN: "", email: "", contactNo: ""
    });
    const [parties, setParties] = useState([]);

    // Item Form State
    const [itemForm, setItemForm] = useState({
        cylinderName: "", make: "", type: "", unit: "Kgs"
    });
    const [items, setItems] = useState([]);

    const fetchParties = async () => {
        const res = await axios.get("/api/master/party");
        setParties(res.data);
    };

    const fetchItems = async () => {
        const res = await axios.get("/api/master/item");
        setItems(res.data);
    };

    useEffect(() => {
        if (activeTab === "party") fetchParties();
        if (activeTab === "item") fetchItems();
    }, [activeTab]);

    const handlePartySubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/master/party", partyForm);
            alert("Party added!");
            setPartyForm({ name: "", type: "CUSTOMER", GSTIN: "", email: "", contactNo: "" });
            fetchParties();
        } catch (err) {
            alert("Error adding party");
        }
    };

    const handleItemSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/master/item", itemForm);
            alert("Item added!");
            setItemForm({ cylinderName: "", make: "", type: "", unit: "Kgs" });
            fetchItems();
        } catch (err) {
            alert("Error adding item");
        }
    };

    return (
        <div className="container">
            <Sidebar />
            <div className="main">
                <Header title="Masters" />
                
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <button onClick={() => setActiveTab("party")} className={activeTab === "party" ? "active-tab" : ""}>Party Master</button>
                    <button onClick={() => setActiveTab("item")} className={activeTab === "item" ? "active-tab" : ""}>Item Master</button>
                </div>

                {activeTab === "party" && (
                    <div className="card">
                        <h3>Add New Party</h3>
                        <form onSubmit={handlePartySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
                            <input placeholder="Name" required value={partyForm.name} onChange={e => setPartyForm({...partyForm, name: e.target.value})} />
                            <select value={partyForm.type} onChange={e => setPartyForm({...partyForm, type: e.target.value})}>
                                <option value="CUSTOMER">Customer</option>
                                <option value="SUPPLIER">Supplier</option>
                            </select>
                            <input placeholder="GSTIN" value={partyForm.GSTIN} onChange={e => setPartyForm({...partyForm, GSTIN: e.target.value})} />
                            <input placeholder="Email" value={partyForm.email} onChange={e => setPartyForm({...partyForm, email: e.target.value})} />
                            <input placeholder="Contact No" value={partyForm.contactNo} onChange={e => setPartyForm({...partyForm, contactNo: e.target.value})} />
                            <button type="submit">Save Party</button>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Existing Parties</h4>
                        <ul>
                            {parties.map(p => <li key={p._id}>{p.name} ({p.type})</li>)}
                        </ul>
                    </div>
                )}

                {activeTab === "item" && (
                    <div className="card">
                        <h3>Add New Item (Cylinder)</h3>
                        <form onSubmit={handleItemSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
                            <input placeholder="Cylinder Name" required value={itemForm.cylinderName} onChange={e => setItemForm({...itemForm, cylinderName: e.target.value})} />
                            <input placeholder="Make" value={itemForm.make} onChange={e => setItemForm({...itemForm, make: e.target.value})} />
                            <input placeholder="Type (e.g. Chlorine)" value={itemForm.type} onChange={e => setItemForm({...itemForm, type: e.target.value})} />
                            <input placeholder="Unit" value={itemForm.unit} onChange={e => setItemForm({...itemForm, unit: e.target.value})} />
                            <button type="submit">Save Item</button>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Existing Items</h4>
                        <ul>
                            {items.map(i => <li key={i._id}>{i.cylinderName} - {i.make}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Masters;
