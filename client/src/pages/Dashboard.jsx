import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import Card from "../components/card";
import "../styles/main.css";
import axios from "axios";

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [transactions, setTransactions] = useState([]);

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
                            {transactions.map((t) => (
                                <tr key={t._id}>
                                    <td>{t.type}</td>
                                    <td>{t.party?.name || t.party || "N/A"}</td>
                                    <td>{t.cylinders?.join(", ")}</td>
                                    <td>{new Date(t.date).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
