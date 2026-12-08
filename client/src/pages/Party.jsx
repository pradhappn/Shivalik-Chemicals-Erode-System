import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";
import { useState, useEffect } from "react";
import axios from "axios";


const Party = () => {
    const [form, setForm] = useState({ name: "", type: "SUPPLIER", contactNo: "", city_district: "", state: "", address: "", GSTIN: "" });
    const [parties, setParties] = useState([]);
    const [filters, setFilters] = useState({ name: "", contact: "", city: "", state: "" });
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchParties();
    }, []);

    const fetchParties = async () => {
        try {
            const res = await axios.get("/api/master/party");
            setParties(res.data);
        } catch (error) {
            console.error("Error fetching parties:", error);
        }
    };

    const saveParty = async () => {
        try {
            if (editingId) {
                await axios.put(`/api/master/party/${editingId}`, form);
                alert("Updated");
            } else {
                await axios.post("/api/master/party", form);
                alert("Saved");
            }
            setForm({ name: "", type: "SUPPLIER", contactNo: "", city_district: "", state: "", address: "", GSTIN: "" });
            setEditingId(null);
            setShowForm(false);
            fetchParties();
        } catch (error) {
            console.error("Error saving party:", error);
            alert("Error saving party");
        }
    };

    const editParty = (p) => {
        setForm({
            name: p.name || "",
            type: p.type || "SUPPLIER",
            contactNo: p.contactNo || "",
            city_district: p.city_district || "",
            state: p.state || "",
            address: p.address || "",
            GSTIN: p.GSTIN || ""
        });
        setEditingId(p._id);
        setShowForm(true);
    };

    const toggleActive = async (p) => {
        try {
            await axios.put(`/api/master/party/${p._id}`, { active: !p.active });
            fetchParties();
        } catch (err) {
            console.error(err);
            alert("Error updating status");
        }
    };

    const filtered = parties.filter(p => {
        if (filters.name && !p.name?.toLowerCase().includes(filters.name.toLowerCase())) return false;
        if (filters.contact && !p.contactNo?.toLowerCase().includes(filters.contact.toLowerCase())) return false;
        if (filters.city && !p.city_district?.toLowerCase().includes(filters.city.toLowerCase())) return false;
        if (filters.state && !p.state?.toLowerCase().includes(filters.state.toLowerCase())) return false;
        return true;
    });

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Party Master" />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input placeholder="Filter: Name" value={filters.name} onChange={e => setFilters({...filters, name: e.target.value})} />
                        <input placeholder="Filter: Contact No" value={filters.contact} onChange={e => setFilters({...filters, contact: e.target.value})} />
                        <input placeholder="Filter: City / Town" value={filters.city} onChange={e => setFilters({...filters, city: e.target.value})} />
                        <input placeholder="Filter: State" value={filters.state} onChange={e => setFilters({...filters, state: e.target.value})} />
                    </div>
                    <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", type: "SUPPLIER", contactNo: "", city_district: "", state: "", address: "", GSTIN: "" }); }}>Add Party</button>
                </div>

                {showForm && (
                    <div className="card" style={{ marginBottom: '16px' }}>
                        <h3>{editingId ? 'Edit Party' : 'Add Party'}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input placeholder="Party Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                                <option value="SUPPLIER">Supplier</option>
                                <option value="CUSTOMER">Customer</option>
                            </select>
                            <input placeholder="Contact No" value={form.contactNo} onChange={e => setForm({...form, contactNo: e.target.value})} />
                            <input placeholder="GSTIN" value={form.GSTIN} onChange={e => setForm({...form, GSTIN: e.target.value})} />
                            <input placeholder="City / Town" value={form.city_district} onChange={e => setForm({...form, city_district: e.target.value})} />
                            <input placeholder="State" value={form.state} onChange={e => setForm({...form, state: e.target.value})} />
                            <input placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                        </div>
                        <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                            <button onClick={saveParty}>{editingId ? 'Update' : 'Save'}</button>
                            <button onClick={() => { setShowForm(false); setEditingId(null); setForm({ name: "", type: "SUPPLIER", contactNo: "", city_district: "", state: "", address: "", GSTIN: "" }); }}>Cancel</button>
                        </div>
                    </div>
                )}

                <div className="table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Contact No</th>
                                <th>City/Town</th>
                                <th>State</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((p) => (
                                <tr key={p._id} style={{ opacity: p.active === false ? 0.5 : 1 }}>
                                    <td>{p.name}</td>
                                    <td>{p.contactNo}</td>
                                    <td>{p.city_district}</td>
                                    <td>{p.state}</td>
                                    <td>{p.type}</td>
                                    <td>
                                        <span className={p.active === false ? 'status-badge inactive' : 'status-badge active'}>
                                            {p.active === false ? 'Inactive' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="action-cell">
                                        <button className="icon-button edit" onClick={() => editParty(p)} title="Edit party">
                                            ✎
                                        </button>
                                        <button className="icon-button toggle" onClick={() => toggleActive(p)} title={p.active === false ? 'Activate party' : 'Deactivate party'}>
                                            {p.active === false ? '✔' : '⛔'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Party;
