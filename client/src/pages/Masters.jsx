import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { getAllStates, getDistricts, getAllStatesWithDistricts } from "india-state-district";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Masters = () => {
    const [activeTab, setActiveTab] = useState("party");
    const allStates = useMemo(() => getAllStates(), []);
    const allStateNames = useMemo(() => allStates.map(s => s.name).sort(), [allStates]);
    const allDistricts = useMemo(
        () => getAllStatesWithDistricts().flatMap(s => s.districts).sort(),
        []
    );

    const getStateCodeByName = (stateName) => {
        const match = allStates.find(s => s.name.toLowerCase() === stateName.toLowerCase());
        return match ? match.code : "";
    };

    const getDistrictOptions = (stateName) => {
        const code = getStateCodeByName(stateName);
        return code ? getDistricts(code) : allDistricts;
    };


    // Company Form State
    const [companyForm, setCompanyForm] = useState({
        name: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactNos: "", email: ""
    });
    const [companies, setCompanies] = useState([]);
    const [editingCompanyId, setEditingCompanyId] = useState(null);

    // Party Form State
    const [partyForm, setPartyForm] = useState({
        name: "", type: "CUSTOMER", nickName: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactPerson: "", contactNo: "", whatsappNo: "", contactNo2: "", email: ""
    });
    const [parties, setParties] = useState([]);
    const [editingPartyId, setEditingPartyId] = useState(null);
    const [showPartyModal, setShowPartyModal] = useState(false);

    // Item Form State
    const [itemForm, setItemForm] = useState({
        cylinderName: "", make: "", type: "", unit: "Kgs"
    });
    const [items, setItems] = useState([]);
    const [editingItemId, setEditingItemId] = useState(null);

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

    const resetCompanyForm = () => {
        setCompanyForm({ name: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactNos: "", email: "" });
        setEditingCompanyId(null);
    };

    const resetPartyForm = () => {
        setPartyForm({ name: "", type: "CUSTOMER", nickName: "", address: "", location: "", city_district: "", state: "", pincode: "", GSTIN: "", contactPerson: "", contactNo: "", whatsappNo: "", contactNo2: "", email: "" });
        setEditingPartyId(null);
    };

    const resetItemForm = () => {
        setItemForm({ cylinderName: "", make: "", type: "", unit: "Kgs" });
        setEditingItemId(null);
    };

    const handleCompanySubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCompanyId) {
                await axios.put(`/api/master/company/${editingCompanyId}`, companyForm);
                alert("Company updated!");
            } else {
                await axios.post("/api/master/company", companyForm);
                alert("Company added!");
            }
            resetCompanyForm();
            fetchCompanies();
        } catch (err) {
            alert("Error saving company");
        }
    };

    const handlePartySubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingPartyId) {
                await axios.put(`/api/master/party/${editingPartyId}`, partyForm);
                alert("Party updated!");
            } else {
                await axios.post("/api/master/party", partyForm);
                alert("Party added!");
            }
            resetPartyForm();
            fetchParties();
        } catch (err) {
            alert("Error saving party");
        } finally {
            setShowPartyModal(false);
        }
    };

    const handleItemSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItemId) {
                await axios.put(`/api/master/item/${editingItemId}`, itemForm);
                alert("Item updated!");
            } else {
                await axios.post("/api/master/item", itemForm);
                alert("Item added!");
            }
            resetItemForm();
            fetchItems();
        } catch (err) {
            alert("Error saving item");
        }
    };

    const handleCompanyEdit = (company) => {
        setCompanyForm({
            name: company.name || "",
            address: company.address || "",
            location: company.location || "",
            city_district: company.city_district || "",
            state: company.state || "",
            pincode: company.pincode || "",
            GSTIN: company.GSTIN || "",
            contactNos: company.contactNos || "",
            email: company.email || ""
        });
        setEditingCompanyId(company._id);
    };

    const handlePartyEdit = (party) => {
        setPartyForm({
            name: party.name || "",
            type: party.type || "CUSTOMER",
            nickName: party.nickName || "",
            address: party.address || "",
            location: party.location || "",
            city_district: party.city_district || "",
            state: party.state || "",
            pincode: party.pincode || "",
            GSTIN: party.GSTIN || "",
            contactPerson: party.contactPerson || "",
            contactNo: party.contactNo || "",
            whatsappNo: party.whatsappNo || "",
            contactNo2: party.contactNo2 || "",
            email: party.email || ""
        });
        setEditingPartyId(party._id);
        setShowPartyModal(true);
    };

    const closePartyModal = () => {
        setShowPartyModal(false);
        setEditingPartyId(null);
        resetPartyForm();
    };

    useEffect(() => {
        const body = document.body;
        const html = document.documentElement;

        if (showPartyModal) {
            body.style.overflow = "hidden";
            html.style.overflow = "hidden";
        } else {
            body.style.overflow = "auto";
            html.style.overflow = "auto";
        }

        return () => {
            body.style.overflow = "auto";
            html.style.overflow = "auto";
        };
    }, [showPartyModal]);

    const handlePartyToggleActive = async (party) => {
        try {
            await axios.put(`/api/master/party/${party._id}`, { active: party.active === false ? true : false });
            fetchParties();
        } catch (err) {
            alert("Error updating party status");
        }
    };

    const handleItemEdit = (item) => {
        setItemForm({
            cylinderName: item.cylinderName || "",
            make: item.make || "",
            type: item.type || "",
            unit: item.unit || "Kgs"
        });
        setEditingItemId(item._id);
    };

    return (
        <div className="container">
            <Sidebar />
            <div className={showPartyModal ? "main modal-open" : "main"}>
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
                            <input list="location-options" placeholder="Location" value={companyForm.location} onChange={e => setCompanyForm({...companyForm, location: e.target.value})} />
                            <input list="company-district-options" placeholder="City / District" value={companyForm.city_district} onChange={e => setCompanyForm({...companyForm, city_district: e.target.value})} />
                            <input list="state-options" placeholder="State" value={companyForm.state} onChange={e => setCompanyForm({...companyForm, state: e.target.value})} />
                            <input placeholder="Pincode" value={companyForm.pincode} onChange={e => setCompanyForm({...companyForm, pincode: e.target.value})} />
                            <input placeholder="Contact Nos" value={companyForm.contactNos} onChange={e => setCompanyForm({...companyForm, contactNos: e.target.value})} />
                            <input placeholder="Email" value={companyForm.email} onChange={e => setCompanyForm({...companyForm, email: e.target.value})} />
                            <div style={{gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end'}}>
                                <button type="submit" className="primary-button small-button">{editingCompanyId ? "Update Company" : "Save Company"}</button>
                                {editingCompanyId && (
                                    <button type="button" className="secondary-button small-button" onClick={resetCompanyForm}>Cancel</button>
                                )}
                            </div>
                            <datalist id="state-options">
                                {allStateNames.map(stateName => (
                                    <option key={stateName} value={stateName} />
                                ))}
                            </datalist>
                            <datalist id="company-district-options">
                                {getDistrictOptions(companyForm.state).map(dist => (
                                    <option key={dist} value={dist} />
                                ))}
                            </datalist>
                            <datalist id="location-options">
                                {allDistricts.map(location => (
                                    <option key={location} value={location} />
                                ))}
                            </datalist>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Saved Company Profiles</h4>
                        <ul className="entity-list">
                            {companies.map(c => (
                                <li key={c._id}>
                                    <div>
                                        <strong>{c.name}</strong> - {c.city_district} ({c.GSTIN})
                                    </div>
                                    <button type="button" className="secondary-button small-button" onClick={() => handleCompanyEdit(c)}>Edit</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {activeTab === "party" && (
                    <div className="card">
                        <h3>Party Master (Supplier & Customer Address Book)</h3>
                        <div className="section-divider" />
                        <form onSubmit={handlePartySubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <input placeholder="Party Name" required value={partyForm.name} onChange={e => setPartyForm({...partyForm, name: e.target.value})} />
                            <select value={partyForm.type} onChange={e => setPartyForm({...partyForm, type: e.target.value})}>
                                <option value="CUSTOMER">Customer</option>
                                <option value="SUPPLIER">Supplier</option>
                            </select>
                            <input placeholder="Nick Name (For Prefix)" value={partyForm.nickName} onChange={e => setPartyForm({...partyForm, nickName: e.target.value})} />
                            <input placeholder="GSTIN" value={partyForm.GSTIN} onChange={e => setPartyForm({...partyForm, GSTIN: e.target.value})} />
                            <textarea placeholder="Communication Address" style={{gridColumn: 'span 2'}} value={partyForm.address} onChange={e => setPartyForm({...partyForm, address: e.target.value})} />
                            <input list="location-options" placeholder="Location" value={partyForm.location} onChange={e => setPartyForm({...partyForm, location: e.target.value})} />
                            <input list="party-district-options" placeholder="City / District" value={partyForm.city_district} onChange={e => setPartyForm({...partyForm, city_district: e.target.value})} />
                            <input list="state-options" placeholder="State" value={partyForm.state} onChange={e => setPartyForm({...partyForm, state: e.target.value})} />
                            <input placeholder="Pincode" value={partyForm.pincode} onChange={e => setPartyForm({...partyForm, pincode: e.target.value})} />
                            <input placeholder="Contact Person" value={partyForm.contactPerson} onChange={e => setPartyForm({...partyForm, contactPerson: e.target.value})} />
                            <input placeholder="Email" value={partyForm.email} onChange={e => setPartyForm({...partyForm, email: e.target.value})} />
                            <input placeholder="Primary Contact No" value={partyForm.contactNo} onChange={e => setPartyForm({...partyForm, contactNo: e.target.value})} />
                            <input placeholder="WhatsApp No" value={partyForm.whatsappNo} onChange={e => setPartyForm({...partyForm, whatsappNo: e.target.value})} />
                            <input placeholder="Secondary Contact No 2" value={partyForm.contactNo2} onChange={e => setPartyForm({...partyForm, contactNo2: e.target.value})} />
                            <div style={{gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end'}}>
                                <button type="submit" className="primary-button small-button save-party-button">{editingPartyId ? "Update Party" : "Save Party"}</button>
                                {editingPartyId && (
                                    <button type="button" className="secondary-button small-button" onClick={resetPartyForm}>Cancel</button>
                                )}
                            </div>
                            <datalist id="state-options">
                                {allStateNames.map(stateName => (
                                    <option key={stateName} value={stateName} />
                                ))}
                            </datalist>
                            <datalist id="party-district-options">
                                {getDistrictOptions(partyForm.state).map(dist => (
                                    <option key={dist} value={dist} />
                                ))}
                            </datalist>
                            <datalist id="location-options">
                                {allDistricts.map(location => (
                                    <option key={location} value={location} />
                                ))}
                            </datalist>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Existing Parties</h4>
                        <ul className="entity-list">
                            {parties.map(p => (
                                <li key={p._id} className={`party-item ${p.type.toLowerCase()} ${p.active === false ? 'inactive-party' : ''}`}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                            <strong>{p.name}</strong>
                                            <span className={`party-badge ${p.type.toLowerCase()}`}>{p.type}</span>
                                            <span className={`party-status ${p.active === false ? 'inactive' : 'active'}`}>
                                                {p.active === false ? 'Inactive' : 'Active'}
                                            </span>
                                            {p.active === false && (
                                                <span className="party-inactive-icon" title="Inactive party">⛔</span>
                                            )}
                                        </div>
                                        <div>{p.city_district || "No city/district"} - Ph: {p.contactNo || "N/A"}</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <button
                                            type="button"
                                            className="secondary-button small-button icon-button-sm"
                                            onClick={(e) => { e.stopPropagation(); handlePartyEdit(p); }}
                                            title="Edit party"
                                        >
                                            ✎
                                        </button>
                                        <button
                                            type="button"
                                            className="secondary-button small-button icon-button-sm"
                                            onClick={(e) => { e.stopPropagation(); handlePartyToggleActive(p); }}
                                            title={p.active === false ? 'Activate party' : 'Deactivate party'}
                                        >
                                            🗑
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {showPartyModal && (
                            <div className="modal-backdrop" onClick={closePartyModal}>
                                <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                                    <h3>Edit Party</h3>
                                    <form onSubmit={handlePartySubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                        <input placeholder="Party Name" required value={partyForm.name} onChange={e => setPartyForm({...partyForm, name: e.target.value})} />
                                        <select value={partyForm.type} onChange={e => setPartyForm({...partyForm, type: e.target.value})}>
                                            <option value="CUSTOMER">Customer</option>
                                            <option value="SUPPLIER">Supplier</option>
                                        </select>
                                        <input placeholder="Nick Name (For Prefix)" value={partyForm.nickName} onChange={e => setPartyForm({...partyForm, nickName: e.target.value})} />
                                        <input placeholder="GSTIN" value={partyForm.GSTIN} onChange={e => setPartyForm({...partyForm, GSTIN: e.target.value})} />
                                        <textarea placeholder="Communication Address" style={{gridColumn: 'span 2'}} value={partyForm.address} onChange={e => setPartyForm({...partyForm, address: e.target.value})} />
                                        <input list="location-options" placeholder="Location" value={partyForm.location} onChange={e => setPartyForm({...partyForm, location: e.target.value})} />
                                        <input list="party-district-options" placeholder="City / District" value={partyForm.city_district} onChange={e => setPartyForm({...partyForm, city_district: e.target.value})} />
                                        <input list="state-options" placeholder="State" value={partyForm.state} onChange={e => setPartyForm({...partyForm, state: e.target.value})} />
                                        <input placeholder="Pincode" value={partyForm.pincode} onChange={e => setPartyForm({...partyForm, pincode: e.target.value})} />
                                        <input placeholder="Contact Person" value={partyForm.contactPerson} onChange={e => setPartyForm({...partyForm, contactPerson: e.target.value})} />
                                        <input placeholder="Email" value={partyForm.email} onChange={e => setPartyForm({...partyForm, email: e.target.value})} />
                                        <input placeholder="Primary Contact No" value={partyForm.contactNo} onChange={e => setPartyForm({...partyForm, contactNo: e.target.value})} />
                                        <input placeholder="WhatsApp No" value={partyForm.whatsappNo} onChange={e => setPartyForm({...partyForm, whatsappNo: e.target.value})} />
                                        <input placeholder="Secondary Contact No 2" value={partyForm.contactNo2} onChange={e => setPartyForm({...partyForm, contactNo2: e.target.value})} />
                                        <div style={{gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end'}}>
                                            <button type="submit" className="primary-button small-button save-party-button">Save</button>
                                            <button type="button" className="secondary-button small-button" onClick={closePartyModal}>Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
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
                            <div style={{gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end'}}>
                                <button type="submit" className="primary-button small-button">{editingItemId ? "Update Item" : "Save Item"}</button>
                                {editingItemId && (
                                    <button type="button" className="secondary-button small-button" onClick={resetItemForm}>Cancel</button>
                                )}
                            </div>
                        </form>
                        
                        <h4 style={{marginTop: '20px'}}>Existing Items</h4>
                        <ul className="entity-list">
                            {items.map(i => (
                                <li key={i._id}>
                                    <div>
                                        {i.cylinderName} - {i.make}
                                    </div>
                                    <button type="button" className="secondary-button small-button" onClick={() => handleItemEdit(i)}>Edit</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Masters;
