import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Transactions = () => {
    const location = useLocation();
    const section = location.pathname.split("/")[2] || "purchase";

    const [parties, setParties] = useState([]);
    const [availableCylinders, setAvailableCylinders] = useState([]);
    const [loadingCylinders, setLoadingCylinders] = useState(false);
    
    // Form States
    const [purchaseForm, setPurchaseForm] = useState({ party: "", cylinders: [], date: "", purchaseBillNo: "", purchaseBillDate: "", mfgDate: "" });
    const [issueForm, setIssueForm] = useState({ party: "", cylinders: [], date: "", salesInvoiceNo: "", salesInvoiceDate: "" });
    const [emptyForm, setEmptyForm] = useState({ party: "", cylinders: [], date: "" });
    const [returnForm, setReturnForm] = useState({ party: "", cylinders: [], date: "" });
    const [lastTransaction, setLastTransaction] = useState(null);
    const [transactionHistory, setTransactionHistory] = useState([]);
    const [filterStartDate, setFilterStartDate] = useState("");
    const [filterEndDate, setFilterEndDate] = useState("");
    const [filterParty, setFilterParty] = useState("");
    const [filterBillNo, setFilterBillNo] = useState("");
    const [filterCylinderNo, setFilterCylinderNo] = useState("");

    useEffect(() => {
        axios.get("/api/master/party").then(res => setParties(res.data));
        fetchTransactionHistory();
    }, []);

    useEffect(() => {
        const fetchAvailable = async () => {
            try {
                setLoadingCylinders(true);
                const res = await axios.get(`/api/cylinder/available?transaction=${section}`);
                setAvailableCylinders(res.data);
            } catch (err) {
                console.error(err);
                setAvailableCylinders([]);
            } finally {
                setLoadingCylinders(false);
            }
        };
        fetchAvailable();
    }, [section]);

    useEffect(() => {
        setLastTransaction(null);
    }, [section]);

    const suppliers = parties.filter(p => p.type === "SUPPLIER");
    const customers = parties.filter(p => p.type === "CUSTOMER");

    const fetchTransactionHistory = async () => {
        try {
            const res = await axios.get("/api/transaction");
            setTransactionHistory(res.data);
        } catch (err) {
            console.error(err);
            setTransactionHistory([]);
        }
    };

    const handleTransaction = async (type, payload, setForm, emptyState) => {
        try {
            const res = await axios.post(`/api/transaction/${type}`, payload);
            const partyDetails = parties.find(p => p._id === payload.party);
            setLastTransaction({
                ...res.data,
                partyName: partyDetails ? partyDetails.name : "Unknown Party",
                partyType: partyDetails ? partyDetails.type : ""
            });
            alert(`${type.toUpperCase()} successful`);
            setForm(emptyState);
            fetchTransactionHistory();
        } catch (err) {
            console.error(err);
            alert(`Error processing ${type}`);
        }
    };

    const toggleCylinderSelection = (form, setForm, cylinderId) => {
        const selected = new Set(form.cylinders);
        if (selected.has(cylinderId)) {
            selected.delete(cylinderId);
        } else {
            selected.add(cylinderId);
        }
        setForm({ ...form, cylinders: Array.from(selected) });
    };

    const toggleSelectAllCylinders = (form, setForm, items) => {
        if (form.cylinders.length === items.length) {
            setForm({ ...form, cylinders: [] });
        } else {
            setForm({ ...form, cylinders: items.map(item => item.cylinderId) });
        }
    };

    const renderCylinderSelector = (form, setForm, items, title) => {
        const allSelected = items.length > 0 && form.cylinders.length === items.length;
        return (
            <div className="cylinder-selector">
                <div className="cylinder-select-header">
                    <label>
                        <input
                            type="checkbox"
                            checked={allSelected}
                            onChange={() => toggleSelectAllCylinders(form, setForm, items)}
                        />
                        {title}
                    </label>
                    <span>{items.length} available</span>
                </div>
                <div className="cylinder-grid">
                    {items.map(cyl => {
                        const selected = form.cylinders.includes(cyl.cylinderId);
                        return (
                            <label key={cyl._id} className={`cylinder-row ${selected ? "selected" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={selected}
                                    onChange={() => toggleCylinderSelection(form, setForm, cyl.cylinderId)}
                                />
                                <div className="cylinder-details">
                                    <div className="cylinder-id">{cyl.cylinderId}</div>
                                    <div className="cylinder-meta">
                                        {cyl.mfgDate ? new Date(cyl.mfgDate).toLocaleDateString() : 'Mfg N/A'}
                                        {' • '}Exp: {cyl.expiryDate ? new Date(cyl.expiryDate).toLocaleDateString() : 'N/A'}
                                    </div>
                                </div>
                            </label>
                        );
                    })}
                </div>
            </div>
        );
    };

    const submitPurchase = (e) => {
        e.preventDefault();
        handleTransaction("purchase", {
            ...purchaseForm
        }, setPurchaseForm, { party: "", cylinders: [], date: "", purchaseBillNo: "", purchaseBillDate: "", mfgDate: "" });
    };

    const submitIssue = (e) => {
        e.preventDefault();
        handleTransaction("issue", {
            ...issueForm
        }, setIssueForm, { party: "", cylinders: [], date: "", salesInvoiceNo: "", salesInvoiceDate: "" });
    };

    const submitEmpty = (e) => {
        e.preventDefault();
        handleTransaction("empty", { ...emptyForm }, setEmptyForm, { party: "", cylinders: [], date: "" });
    };

    const submitReturn = (e) => {
        e.preventDefault();
        handleTransaction("return", { ...returnForm }, setReturnForm, { party: "", cylinders: [], date: "" });
    };

    const renderSectionForm = () => {
        switch (section) {
            case "issue":
                return (
                    <div className="card">
                        <h3>Issue (Company → Customer)</h3>
                        <form onSubmit={submitIssue} className="transaction-form">
                            <select required value={issueForm.party} onChange={e => setIssueForm({...issueForm, party: e.target.value})}>
                                <option value="">Select Customer</option>
                                {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.GSTIN})</option>)}
                            </select>

                            {renderCylinderSelector(issueForm, setIssueForm, availableCylinders, 'Select Cylinders to Issue')}

                            <label>Issue Date:</label>
                            <input required type="date" value={issueForm.date} onChange={e => setIssueForm({...issueForm, date: e.target.value})} />
                            <label>Sales Invoice Date:</label>
                            <input type="date" value={issueForm.salesInvoiceDate} onChange={e => setIssueForm({...issueForm, salesInvoiceDate: e.target.value})} />
                            <input placeholder="Sales Invoice No" value={issueForm.salesInvoiceNo} onChange={e => setIssueForm({...issueForm, salesInvoiceNo: e.target.value})} />
                            <button type="submit">Issue Cylinders</button>
                        </form>
                    </div>
                );
            case "empty-receive":
                return (
                    <div className="card">
                        <h3>Empty Receive (Customer → Company)</h3>
                        <form onSubmit={submitEmpty} className="transaction-form">
                            <select required value={emptyForm.party} onChange={e => setEmptyForm({...emptyForm, party: e.target.value})}>
                                <option value="">Select Customer</option>
                                {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.GSTIN})</option>)}
                            </select>

                            {renderCylinderSelector(emptyForm, setEmptyForm, availableCylinders, 'Select Empty Cylinders from Customer')}

                            <label>Received Date:</label>
                            <input required type="date" value={emptyForm.date} onChange={e => setEmptyForm({...emptyForm, date: e.target.value})} />
                            <button type="submit">Receive Empty</button>
                        </form>
                    </div>
                );
            case "empty-return":
                return (
                    <div className="card">
                        <h3>Empty Return (Company → Supplier)</h3>
                        <form onSubmit={submitReturn} className="transaction-form">
                            <select required value={returnForm.party} onChange={e => setReturnForm({...returnForm, party: e.target.value})}>
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => <option key={s._id} value={s._id}>{s.name} ({s.GSTIN})</option>)}
                            </select>

                            {renderCylinderSelector(returnForm, setReturnForm, availableCylinders, 'Select Empty Cylinders to Return')}

                            <label>Return Date:</label>
                            <input required type="date" value={returnForm.date} onChange={e => setReturnForm({...returnForm, date: e.target.value})} />
                            <button type="submit">Return to Supplier</button>
                        </form>
                    </div>
                );
            case "purchase":
            default:
                return (
                    <div className="card">
                        <h3>Purchase (Supplier → Company)</h3>
                        <form onSubmit={submitPurchase} className="transaction-form">
                            <select required value={purchaseForm.party} onChange={e => setPurchaseForm({...purchaseForm, party: e.target.value})}>
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => <option key={s._id} value={s._id}>{s.name} ({s.GSTIN})</option>)}
                            </select>

                            {renderCylinderSelector(purchaseForm, setPurchaseForm, availableCylinders, 'Select Cylinders to Purchase')}

                            <label>Receipt Date:</label>
                            <input required type="date" value={purchaseForm.date} onChange={e => setPurchaseForm({...purchaseForm, date: e.target.value})} />
                            <label>Purchase Bill Date:</label>
                            <input type="date" value={purchaseForm.purchaseBillDate} onChange={e => setPurchaseForm({...purchaseForm, purchaseBillDate: e.target.value})} />
                            <input placeholder="Purchase Bill No" value={purchaseForm.purchaseBillNo} onChange={e => setPurchaseForm({...purchaseForm, purchaseBillNo: e.target.value})} />
                            <label>Mfg / Fill Date (For Expiry):</label>
                            <input type="date" value={purchaseForm.mfgDate} onChange={e => setPurchaseForm({...purchaseForm, mfgDate: e.target.value})} />
                            <button type="submit">Complete Purchase</button>
                        </form>
                    </div>
                );
        }
    };

    const renderLastTransactionSummary = () => {
        if (!lastTransaction) return null;

        return (
            <div className="card transaction-summary">
                <h3>Last Transaction Details</h3>
                <div className="transaction-summary-row">
                    <strong>Type:</strong> {lastTransaction.type.split('_').join(' ')}
                </div>
                <div className="transaction-summary-row">
                    <strong>Party:</strong> {lastTransaction.partyName} {lastTransaction.partyType ? `(${lastTransaction.partyType})` : ''}
                </div>
                <div className="transaction-summary-row">
                    <strong>Date:</strong> {new Date(lastTransaction.date).toLocaleDateString()}
                </div>
                {lastTransaction.purchaseBillNo && (
                    <div className="transaction-summary-row">
                        <strong>Purchase Bill No:</strong> {lastTransaction.purchaseBillNo}
                    </div>
                )}
                {lastTransaction.purchaseBillDate && (
                    <div className="transaction-summary-row">
                        <strong>Bill Date:</strong> {new Date(lastTransaction.purchaseBillDate).toLocaleDateString()}
                    </div>
                )}
                {lastTransaction.salesInvoiceNo && (
                    <div className="transaction-summary-row">
                        <strong>Invoice No:</strong> {lastTransaction.salesInvoiceNo}
                    </div>
                )}
                {lastTransaction.salesInvoiceDate && (
                    <div className="transaction-summary-row">
                        <strong>Invoice Date:</strong> {new Date(lastTransaction.salesInvoiceDate).toLocaleDateString()}
                    </div>
                )}
                {lastTransaction.cylinders && lastTransaction.cylinders.length > 0 && (
                    <div className="transaction-summary-row">
                        <strong>Cylinders:</strong> {lastTransaction.cylinders.join(", ")}
                    </div>
                )}
            </div>
        );
    };

    const filteredTransactions = transactionHistory.filter(tx => {
        const matchesStartDate = !filterStartDate || new Date(tx.date) >= new Date(filterStartDate);
        const matchesEndDate = !filterEndDate || new Date(tx.date) <= new Date(filterEndDate);
        const matchesParty = !filterParty || (tx.party?.name || "").toLowerCase().includes(filterParty.toLowerCase());
        const billField = tx.purchaseBillNo || tx.salesInvoiceNo || "";
        const matchesBill = !filterBillNo || billField.toLowerCase().includes(filterBillNo.toLowerCase());
        const cylinderText = (tx.cylinders || []).join(" ").toLowerCase();
        const matchesCylinder = !filterCylinderNo || cylinderText.includes(filterCylinderNo.toLowerCase());
        return matchesStartDate && matchesEndDate && matchesParty && matchesBill && matchesCylinder;
    });

    const renderTransactionHistory = () => {
        if (!transactionHistory.length) {
            return (
                <div className="card">
                    <h3>Transaction History</h3>
                    <p>No transactions yet.</p>
                </div>
            );
        }

        return (
            <div className="card">
                <h3>Transaction History</h3>
                <div className="filters" style={{ paddingBottom: '16px' }}>
                    <div className="filter-controls">
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>Starting Date</label>
                            <input type="date" value={filterStartDate} onChange={e => setFilterStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>Ending Date</label>
                            <input type="date" value={filterEndDate} onChange={e => setFilterEndDate(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>Party Name</label>
                            <input type="text" value={filterParty} onChange={e => setFilterParty(e.target.value)} placeholder="Search party" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>Bill / Invoice No</label>
                            <input type="text" value={filterBillNo} onChange={e => setFilterBillNo(e.target.value)} placeholder="Enter bill/invoice" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>Cylinder No</label>
                            <input type="text" value={filterCylinderNo} onChange={e => setFilterCylinderNo(e.target.value)} placeholder="Enter cylinder" />
                        </div>
                        <button type="button" onClick={() => {
                            setFilterStartDate("");
                            setFilterEndDate("");
                            setFilterParty("");
                            setFilterBillNo("");
                            setFilterCylinderNo("");
                        }}>Clear</button>
                    </div>
                </div>
                <div className="table">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Party</th>
                                <th>Cylinders</th>
                                <th>Bill / Invoice</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.length > 0 ? filteredTransactions.map(tx => (
                                <tr key={tx._id}>
                                    <td>{new Date(tx.date).toLocaleDateString()}</td>
                                    <td>{tx.type.split('_').join(' ')}</td>
                                    <td>{tx.party?.name || 'N/A'}</td>
                                    <td>{tx.cylinders?.join(', ')}</td>
                                    <td>
                                        {tx.type === 'PURCHASE' && tx.purchaseBillNo ? `${tx.purchaseBillNo} (${tx.purchaseBillDate ? new Date(tx.purchaseBillDate).toLocaleDateString() : 'No date'})` : ''}
                                        {tx.type === 'ISSUE' && tx.salesInvoiceNo ? `${tx.salesInvoiceNo} (${tx.salesInvoiceDate ? new Date(tx.salesInvoiceDate).toLocaleDateString() : 'No date'})` : ''}
                                        {(tx.type === 'EMPTY_RECEIVE' || tx.type === 'EMPTY_RETURN') ? '-' : ''}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                                        No transactions match the filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Transactions" />
                
                <div className="transaction-nav">
                    <NavLink to="/transactions/purchase" className={({ isActive }) => (isActive || location.pathname === "/transactions") ? "transaction-tab active" : "transaction-tab"}>Purchase</NavLink>
                    <NavLink to="/transactions/issue" className={({ isActive }) => isActive ? "transaction-tab active" : "transaction-tab"}>Issue</NavLink>
                    <NavLink to="/transactions/empty-receive" className={({ isActive }) => isActive ? "transaction-tab active" : "transaction-tab"}>Empty Receive</NavLink>
                    <NavLink to="/transactions/empty-return" className={({ isActive }) => isActive ? "transaction-tab active" : "transaction-tab"}>Empty Return</NavLink>
                </div>

                <div className="grid-2">
                    {renderSectionForm()}
                    {lastTransaction && renderLastTransactionSummary()}
                </div>
                {renderTransactionHistory()}
            </div>
        </div>
    );
};

export default Transactions;
