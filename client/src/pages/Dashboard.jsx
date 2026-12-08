import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import Card from "../components/card";
import "../styles/main.css";
import axios from "axios";

const Dashboard = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [selectedCard, setSelectedCard] = useState("ALL");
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
    }, []);

    const today = new Date();
    const soon = data.filter(c => {
        if (!c.expiryDate) return false;
        const expiry = new Date(c.expiryDate);
        const diff = (expiry - today) / (1000 * 60 * 60 * 24);
        return diff > 0 && diff < 15;
    }).length;

    const partyOptions = Array.from(new Set(data.map(c => c.party?.name).filter(Boolean)));
    const cylinderOptions = Array.from(new Set(data.map(c => c.cylinderId).filter(Boolean)));

    const getSelectedFilter = (cylinder) => {
        if (selectedCard === "FILLED") return cylinder.status === "FILLED";
        if (selectedCard === "EMPTY") return cylinder.status === "EMPTY";
        if (selectedCard === "EXPIRING") {
            if (!cylinder.expiryDate) return false;
            const expiry = new Date(cylinder.expiryDate);
            const diff = (expiry - today) / (1000 * 60 * 60 * 24);
            return diff > 0 && diff < 15;
        }
        return true;
    };

    const filteredCylinders = data.filter(c => {
        const matchSelected = getSelectedFilter(c);
        const matchType = !filters.type || [c.status, c.holder, c.item?.name].some(value =>
            value?.toString().toLowerCase().includes(filters.type.toLowerCase())
        );
        const matchParty = !filters.party || (c.party?.name || "").toLowerCase().includes(filters.party.toLowerCase());
        const matchCylinder = !filters.cylinder || c.cylinderId?.toLowerCase().includes(filters.cylinder.toLowerCase());

        let matchDate = true;
        if (filters.dateFrom || filters.dateTo) {
            const expiryDate = c.expiryDate ? new Date(c.expiryDate) : null;
            if (filters.dateFrom && expiryDate) {
                const fromDate = new Date(filters.dateFrom);
                matchDate = matchDate && expiryDate >= fromDate;
            }
            if (filters.dateTo && expiryDate) {
                const toDate = new Date(filters.dateTo);
                toDate.setHours(23, 59, 59, 999);
                matchDate = matchDate && expiryDate <= toDate;
            }
        }

        return matchSelected && matchType && matchParty && matchCylinder && matchDate;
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

                <div className="dashboard-actions" style={{ marginBottom: '20px' }}>
                    <button className="primary-button" onClick={() => navigate('/masters')}>
                        Add Party Master
                    </button>
                </div>

                <div className="cards">
                    <Card
                        title="Total Cylinders"
                        value={data.length}
                        onClick={() => setSelectedCard("ALL")}
                        active={selectedCard === "ALL"}
                    />
                    <Card
                        title="Filled"
                        value={data.filter(c => c.status === "FILLED").length}
                        onClick={() => setSelectedCard("FILLED")}
                        active={selectedCard === "FILLED"}
                    />
                    <Card
                        title="Empty"
                        value={data.filter(c => c.status === "EMPTY").length}
                        onClick={() => setSelectedCard("EMPTY")}
                        active={selectedCard === "EMPTY"}
                    />
                    <Card
                        title="Expiring Soon"
                        value={soon}
                        onClick={() => setSelectedCard("EXPIRING")}
                        active={selectedCard === "EXPIRING"}
                    />
                </div>

                <div className="table">
                    <div className="filters">
                        <div className="filter-controls">
                            <input
                                type="text"
                                name="type"
                                placeholder="Search by status/item..."
                                value={filters.type}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="text"
                                name="party"
                                placeholder="Search by Party..."
                                list="party-options"
                                value={filters.party}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                            <input
                                type="text"
                                name="cylinder"
                                placeholder="Search by Cylinder ID..."
                                list="cylinder-options"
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
                    <datalist id="party-options">
                        {partyOptions.map(name => (
                            <option key={name} value={name} />
                        ))}
                    </datalist>
                    <datalist id="cylinder-options">
                        {cylinderOptions.map(id => (
                            <option key={id} value={id} />
                        ))}
                    </datalist>
                    <table>
                        <thead>
                            <tr>
                                <th>Cylinder ID</th>
                                <th>Status</th>
                                <th>Party</th>
                                <th>Expiry Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCylinders.length > 0 ? (
                                filteredCylinders.map((c) => (
                                    <tr key={c._id}>
                                        <td>{c.cylinderId}</td>
                                        <td>{c.status}</td>
                                        <td>{c.party?.name || "N/A"}</td>
                                        <td>{c.expiryDate ? new Date(c.expiryDate).toLocaleDateString() : "-"}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                                        No cylinders found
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
