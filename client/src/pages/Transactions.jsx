import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Transactions = () => {
    const [parties, setParties] = useState([]);
    
    // Form States
    const [purchaseForm, setPurchaseForm] = useState({ party: "", cylinders: "", date: "", purchaseBillNo: "", purchaseBillDate: "", mfgDate: "" });
    const [issueForm, setIssueForm] = useState({ party: "", cylinders: "", date: "", salesInvoiceNo: "", salesInvoiceDate: "" });
    const [emptyForm, setEmptyForm] = useState({ party: "", cylinders: "", date: "" });
    const [returnForm, setReturnForm] = useState({ party: "", cylinders: "", date: "" });

    useEffect(() => {
        axios.get("/api/master/party").then(res => setParties(res.data));
    }, []);

    const suppliers = parties.filter(p => p.type === "SUPPLIER");
    const customers = parties.filter(p => p.type === "CUSTOMER");

    const handleTransaction = async (type, payload, setForm, emptyState) => {
        try {
            await axios.post(`/api/transaction/${type}`, payload);
            alert(`${type.toUpperCase()} successful`);
            setForm(emptyState);
        } catch (err) {
            console.error(err);
            alert(`Error processing ${type}`);
        }
    };

    const submitPurchase = (e) => {
        e.preventDefault();
        handleTransaction("purchase", {
            ...purchaseForm,
            cylinders: purchaseForm.cylinders.split(",").map(c => c.trim())
        }, setPurchaseForm, { party: "", cylinders: "", date: "", purchaseBillNo: "", purchaseBillDate: "", mfgDate: "" });
    };

    const submitIssue = (e) => {
        e.preventDefault();
        handleTransaction("issue", {
            ...issueForm,
            cylinders: issueForm.cylinders.split(",").map(c => c.trim())
        }, setIssueForm, { party: "", cylinders: "", date: "", salesInvoiceNo: "", salesInvoiceDate: "" });
    };

    const submitEmpty = (e) => {
        e.preventDefault();
        handleTransaction("empty", {
            ...emptyForm,
            cylinders: emptyForm.cylinders.split(",").map(c => c.trim())
        }, setEmptyForm, { party: "", cylinders: "", date: "" });
    };

    const submitReturn = (e) => {
        e.preventDefault();
        handleTransaction("return", {
            ...returnForm,
            cylinders: returnForm.cylinders.split(",").map(c => c.trim())
        }, setReturnForm, { party: "", cylinders: "", date: "" });
    };

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Transactions" />
                
                <div className="grid-2">
                    {/* Purchase Card */}
                    <div className="card">
                        <h3>Purchase (Supplier → Company)</h3>
                        <form onSubmit={submitPurchase} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <select required value={purchaseForm.party} onChange={e => setPurchaseForm({...purchaseForm, party: e.target.value})}>
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => <option key={s._id} value={s._id}>{s.name} ({s.GSTIN})</option>)}
                            </select>
                            <input required placeholder="Cylinder Numbers (comma separated)" value={purchaseForm.cylinders} onChange={e => setPurchaseForm({...purchaseForm, cylinders: e.target.value})} />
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

                    {/* Issue Card */}
                    <div className="card">
                        <h3>Issue (Company → Customer)</h3>
                        <form onSubmit={submitIssue} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <select required value={issueForm.party} onChange={e => setIssueForm({...issueForm, party: e.target.value})}>
                                <option value="">Select Customer</option>
                                {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.GSTIN})</option>)}
                            </select>
                            <input required placeholder="Cylinder Numbers (comma separated)" value={issueForm.cylinders} onChange={e => setIssueForm({...issueForm, cylinders: e.target.value})} />
                            <label>Issue Date:</label>
                            <input required type="date" value={issueForm.date} onChange={e => setIssueForm({...issueForm, date: e.target.value})} />
                            <label>Sales Invoice Date:</label>
                            <input type="date" value={issueForm.salesInvoiceDate} onChange={e => setIssueForm({...issueForm, salesInvoiceDate: e.target.value})} />
                            <input placeholder="Sales Invoice No" value={issueForm.salesInvoiceNo} onChange={e => setIssueForm({...issueForm, salesInvoiceNo: e.target.value})} />
                            <button type="submit">Issue Cylinders</button>
                        </form>
                    </div>

                    {/* Empty Receive Card */}
                    <div className="card">
                        <h3>Empty Receive (Customer → Company)</h3>
                        <form onSubmit={submitEmpty} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <select required value={emptyForm.party} onChange={e => setEmptyForm({...emptyForm, party: e.target.value})}>
                                <option value="">Select Customer</option>
                                {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.GSTIN})</option>)}
                            </select>
                            <input required placeholder="Cylinder Numbers (comma separated)" value={emptyForm.cylinders} onChange={e => setEmptyForm({...emptyForm, cylinders: e.target.value})} />
                            <label>Received Date:</label>
                            <input required type="date" value={emptyForm.date} onChange={e => setEmptyForm({...emptyForm, date: e.target.value})} />
                            <button type="submit">Receive Empty</button>
                        </form>
                    </div>

                    {/* Empty Return Card */}
                    <div className="card">
                        <h3>Empty Return (Company → Supplier)</h3>
                        <form onSubmit={submitReturn} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <select required value={returnForm.party} onChange={e => setReturnForm({...returnForm, party: e.target.value})}>
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => <option key={s._id} value={s._id}>{s.name} ({s.GSTIN})</option>)}
                            </select>
                            <input required placeholder="Cylinder Numbers (comma separated)" value={returnForm.cylinders} onChange={e => setReturnForm({...returnForm, cylinders: e.target.value})} />
                            <label>Return Date:</label>
                            <input required type="date" value={returnForm.date} onChange={e => setReturnForm({...returnForm, date: e.target.value})} />
                            <button type="submit">Return to Supplier</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Transactions;
