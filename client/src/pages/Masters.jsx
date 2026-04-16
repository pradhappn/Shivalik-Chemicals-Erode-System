import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Masters = () => {
    const [activeTab, setActiveTab] = useState("party");

    // Company Form State
    const [companyForm, setCompanyForm] = useState({
        name: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactNos: "", email: ""
    });
    const [companies, setCompanies] = useState([]);

    // Party Form State
    const [partyForm, setPartyForm] = useState({
        name: "", type: "CUSTOMER", nickName: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactPerson: "", contactNo: "", whatsappNo: "", contactNo2: "", email: ""
    });
    const [parties, setParties] = useState([]);

    // Item Form State
    const [itemForm, setItemForm] = useState({
        cylinderName: "", make: "", type: "", unit: "Kgs"
    });
    const [items, setItems] = useState([]);

    const fetchCompanies = async () => {
        const res = await axios.get("/api/master/company");
        setCompanies(res.data);
    };

    const fetchParties = async () => {
        const res = await axios.get("/api/master/party");
        setParties(res.data);
    };

    const fetchItems = async () => {
        const res = await axios.get("/api/master/item");
        setItems(res.data);
    };

    useEffect(() => {
        if (activeTab === "company") fetchCompanies();
        if (activeTab === "party") fetchParties();
        if (activeTab === "item") fetchItems();
    }, [activeTab]);

    const handleCompanySubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/master/company", companyForm);
            alert("Company added!");
            setCompanyForm({ name: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactNos: "", email: "" });
            fetchCompanies();
        } catch (err) {
            alert("Error adding company");
        }
    };

    const handlePartySubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/master/party", partyForm);
            alert("Party added!");
            setPartyForm({ name: "", type: "CUSTOMER", nickName: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactPerson: "", contactNo: "", whatsappNo: "", contactNo2: "", email: "" });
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
                    <button onClick={() => setActiveTab("company")} className={activeTab === "company" ? "active-tab" : ""}>Company Master</button>
                    <button onClick={() => setActiveTab("party")} className={activeTab === "party" ? "active-tab" : ""}>Party Master</button>
                    <button onClick={() => setActiveTab("item")} className={activeTab === "item" ? "active-tab" : ""}>Item Master</button>
                </div>

                {activeTab === "company" && (
                    <div className="card">
                        <h3>Company Master (Name & Address)</h3>
                        <form onSubmit={handleCompanySubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input placeholder="Company Name" required value={companyForm.name} onChange={e => setCompanyForm({...companyForm, name: e.target.value})} />
                            <input placeholder="GSTIN" value={companyForm.GSTIN} onChange={e => setCompanyForm({...companyForm, GSTIN: e.target.value})} />
                            <textarea placeholder="Address" style={{gridColumn: 'span 2'}} value={companyForm.address} onChange={e => setCompanyForm({...companyForm, address: e.target.value})} />
                            <input placeholder="Location" value={companyForm.location} onChange={e => setCompanyForm({...companyForm, location: e.target.value})} />
                            <input placeholder="City / District" value={companyForm.city_district} onChange={e => setCompanyForm({...companyForm, city_district: e.target.value})} />
                            <input placeholder="State" value={companyForm.state} onChange={e => setCompanyForm({...companyForm, state: e.target.value})} />
                            <input placeholder="Pincode" value={companyForm.pincode} onChange={e => setCompanyForm({...companyForm, pincode: e.target.value})} />
                            <input placeholder="Contact Nos" value={companyForm.contactNos} onChange={e => setCompanyForm({...companyForm, contactNos: e.target.value})} />
                            <input placeholder="Email" value={companyForm.email} onChange={e => setCompanyForm({...companyForm, email: e.target.value})} />
                            <button type="submit" style={{gridColumn: 'span 2', padding: '10px'}}>Save Company</button>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Saved Company Profiles</h4>
                        <ul>
                            {companies.map(c => <li key={c._id}>{c.name} - {c.city_district} ({c.GSTIN})</li>)}
                        </ul>
                    </div>
                )}

                {activeTab === "party" && (
                    <div className="card">
                        <h3>Party Master (Supplier & Customer Address Book)</h3>
                        <form onSubmit={handlePartySubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input placeholder="Party Name" required value={partyForm.name} onChange={e => setPartyForm({...partyForm, name: e.target.value})} />
                            <select value={partyForm.type} onChange={e => setPartyForm({...partyForm, type: e.target.value})}>
                                <option value="CUSTOMER">Customer</option>
                                <option value="SUPPLIER">Supplier</option>
                            </select>
                            <input placeholder="Nick Name (For Prefix)" value={partyForm.nickName} onChange={e => setPartyForm({...partyForm, nickName: e.target.value})} />
                            <input placeholder="GSTIN" value={partyForm.GSTIN} onChange={e => setPartyForm({...partyForm, GSTIN: e.target.value})} />
                            <textarea placeholder="Communication Address" style={{gridColumn: 'span 2'}} value={partyForm.address} onChange={e => setPartyForm({...partyForm, address: e.target.value})} />
                            <input placeholder="Location" value={partyForm.location} onChange={e => setPartyForm({...partyForm, location: e.target.value})} />
                            <input placeholder="City / District" value={partyForm.city_district} onChange={e => setPartyForm({...partyForm, city_district: e.target.value})} />
                            <input placeholder="State" value={partyForm.state} onChange={e => setPartyForm({...partyForm, state: e.target.value})} />
                            <input placeholder="Pincode" value={partyForm.pincode} onChange={e => setPartyForm({...partyForm, pincode: e.target.value})} />
                            <input placeholder="Contact Person" value={partyForm.contactPerson} onChange={e => setPartyForm({...partyForm, contactPerson: e.target.value})} />
                            <input placeholder="Email" value={partyForm.email} onChange={e => setPartyForm({...partyForm, email: e.target.value})} />
                            <input placeholder="Primary Contact No" value={partyForm.contactNo} onChange={e => setPartyForm({...partyForm, contactNo: e.target.value})} />
                            <input placeholder="WhatsApp No" value={partyForm.whatsappNo} onChange={e => setPartyForm({...partyForm, whatsappNo: e.target.value})} />
                            <input placeholder="Secondary Contact No 2" value={partyForm.contactNo2} onChange={e => setPartyForm({...partyForm, contactNo2: e.target.value})} />
                            <button type="submit" style={{gridColumn: 'span 2', padding: '10px'}}>Save Party</button>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Existing Parties</h4>
                        <ul className="party-list">
                            {parties.map(p => <li key={p._id}><strong>{p.name} ({p.type})</strong> - {p.city_district} - Ph: {p.contactNo}</li>)}
                        </ul>
                    </div>
                )}

                {activeTab === "item" && (
                    <div className="card">
                        <h3>Add New Item (Cylinder)</h3>
                        <form onSubmit={handleItemSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input placeholder="Cylinder Name" required value={itemForm.cylinderName} onChange={e => setItemForm({...itemForm, cylinderName: e.target.value})} />
                            <input placeholder="Make" value={itemForm.make} onChange={e => setItemForm({...itemForm, make: e.target.value})} />
                            <input placeholder="Type (e.g. Chlorine)" value={itemForm.type} onChange={e => setItemForm({...itemForm, type: e.target.value})} />
                            <input placeholder="Unit" value={itemForm.unit} onChange={e => setItemForm({...itemForm, unit: e.target.value})} />
                            <button type="submit" style={{gridColumn: 'span 2', padding: '10px'}}>Save Item</button>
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
