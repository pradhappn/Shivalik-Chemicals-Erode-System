import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import Card from "../components/card";
import "../styles/main.css";
import axios from "axios";

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [filters, setFilters] = useState({
        type: "",
        party: "",
        cylinder: "",
        dateFrom: "",
        dateTo: ""
    });

    useEffect(() => {
        axios.get("/api/cylinder")
            .then(res => setData(res.data));

        axios.get("/api/transaction")
            .then(res => setTransactions(res.data));
    }, []);

    const today = new Date();
    const soon = data.filter(c => {
        const expiry = new Date(c.expiryDate);
        const diff = (expiry - today) / (1000 * 60 * 60 * 24);
        return diff > 0 && diff < 15;
    }).length;

    // Filter transactions based on filter criteria
    const filteredTransactions = transactions.filter(t => {
        const matchType = !filters.type || t.type?.toLowerCase().includes(filters.type.toLowerCase());
        const matchParty = !filters.party || (t.party?.name || t.party || "").toLowerCase().includes(filters.party.toLowerCase());
        
        const cylinderStr = t.cylinders?.join(", ") || "";
        const matchCylinder = !filters.cylinder || cylinderStr.toLowerCase().includes(filters.cylinder.toLowerCase());
        
        let matchDate = true;
        if (filters.dateFrom || filters.dateTo) {
            const txDate = new Date(t.date);
            if (filters.dateFrom) {
                const fromDate = new Date(filters.dateFrom);
                matchDate = matchDate && txDate >= fromDate;
            }
            if (filters.dateTo) {
                const toDate = new Date(filters.dateTo);
                toDate.setHours(23, 59, 59, 999);
                matchDate = matchDate && txDate <= toDate;
            }
        }

        return matchType && matchParty && matchCylinder && matchDate;
    });

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleResetFilters = () => {
        setFilters({
            type: "",
            party: "",
            cylinder: "",
            dateFrom: "",
            dateTo: ""
        });
    };
    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Dashboard" />

                <div className="cards">
                    <Card title="Total Cylinders" value={data.length} />
                    <Card 
                        title="Filled" 
                        value={data.filter(c => c.status === "FILLED").length} 
                    />
                    <Card 
                        title="Empty" 
                        value={data.filter(c => c.status === "EMPTY").length} 
                    />
                    <Card title="Expiring Soon" value={soon} />
                </div>

                <div className="table">
                    <div className="filters">
                        <div className="filter-controls">
                            <input
                                type="text"
                                name="type"
                                placeholder="Search by Type..."
                                value={filters.type}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="text"
                                name="party"
                                placeholder="Search by Party..."
                                value={filters.party}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="text"
                                name="cylinder"
                                placeholder="Search by Cylinder..."
                                value={filters.cylinder}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="date"
                                name="dateFrom"
                                value={filters.dateFrom}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="date"
                                name="dateTo"
                                value={filters.dateTo}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <button onClick={handleResetFilters} className="reset-button">
                                Reset Filters
                            </button>
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Party</th>
                                <th>Cylinders</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.length > 0 ? (
                                filteredTransactions.map((t) => (
                                    <tr key={t._id}>
                                        <td>{t.type}</td>
                                        <td>{t.party?.name || t.party || "N/A"}</td>
                                        <td>{t.cylinders?.join(", ")}</td>
                                        <td>{new Date(t.date).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                                        No transactions found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
